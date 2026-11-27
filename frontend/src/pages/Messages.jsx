import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, MessageCircle, Send, MapPin } from 'lucide-react';
import { DEMO_USER_ID, fetchMatches, fetchMessages, sendMessage } from '../services/api';
import './Messages.css';

const formatTime = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

const Messages = () => {
  const { matchId } = useParams();
  const navigate = useNavigate();

  const [matches, setMatches] = useState([]);
  const [loadingMatches, setLoadingMatches] = useState(true);
  const [activeMatchUser, setActiveMatchUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [newMessage, setNewMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  const messagesEndRef = useRef(null);

  useEffect(() => {
    const loadMatches = async () => {
      try {
        setLoadingMatches(true);
        const { data } = await fetchMatches();
        setMatches(data);

        // On tablet/desktop, auto-open the first match when visiting /messages directly
        const isTabletOrDesktop = window.matchMedia('(min-width: 768px)').matches;
        if (!matchId && data.length > 0 && isTabletOrDesktop) {
          navigate(`/chat/${data[0]._id}`, { replace: true });
        }
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load conversations.');
      } finally {
        setLoadingMatches(false);
      }
    };

    loadMatches();
  }, [matchId, navigate]);

  useEffect(() => {
    if (!matchId) return;

    const loadConversation = async () => {
      try {
        setLoadingMessages(true);
        setError('');
        const { data } = await fetchMessages(matchId);
        setActiveMatchUser(data.otherUser);
        setMessages(data.messages);
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load conversation.');
      } finally {
        setLoadingMessages(false);
      }
    };

    loadConversation();
  }, [matchId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !matchId) return;

    try {
      setSending(true);
      setError('');
      const { data } = await sendMessage(matchId, newMessage.trim());
      setMessages((prev) => [...prev, data]);
      setMatches((prev) =>
        prev.map((m) => (m._id === matchId ? { ...m, lastMessage: data } : m))
      );
      setNewMessage('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send message.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className={`messages-page section ${matchId ? 'has-active-chat' : 'has-chat-list'}`}>
      <div className="container">
        <div className="section-header messages-header">
          <span className="section-eyebrow">Conversations</span>
          <h1 className="section-title">Messages</h1>
        </div>

        {error && (
          <div className="status-banner error" role="alert">
            <span>{error}</span>
          </div>
        )}

        {loadingMatches ? (
          <div className="loading-state">
            <div className="spinner" />
            <p>Loading your conversations...</p>
          </div>
        ) : matches.length === 0 ? (
          <div className="empty-state">
            <MessageCircle size={40} className="empty-state-icon" />
            <h3>No Conversations Yet</h3>
            <p>
              You can message people once you have a mutual match. Explore profiles to find your match!
            </p>
            <Link to="/discover" className="btn btn-gold">
              Explore People
            </Link>
          </div>
        ) : (
          <div className="chat-layout">
            {/* Sidebar */}
            <aside className="chat-sidebar" aria-label="Matched conversations">
              <div className="chat-sidebar-header">
                <h2>Matched Users ({matches.length})</h2>
              </div>
              <div className="chat-list">
                {matches.map((match) => {
                  const user = match.otherUser;
                  if (!user) return null;
                  const isActive = match._id === matchId;

                  return (
                    <button
                      key={match._id}
                      type="button"
                      className={`chat-list-item ${isActive ? 'active' : ''}`}
                      onClick={() => navigate(`/chat/${match._id}`)}
                    >
                      <img src={user.profileImage} alt={user.name} className="chat-list-avatar" />
                      <div className="chat-list-meta">
                        <span className="chat-list-name">{user.name}</span>
                        <span className="chat-list-preview">
                          {match.lastMessage?.text || 'Say hello to your new match!'}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Chat Panel */}
            <section className="chat-panel">
              {!matchId ? (
                <div className="chat-placeholder">
                  <MessageCircle size={36} className="empty-state-icon" />
                  <p>Select a match to view your conversation.</p>
                </div>
              ) : (
                <>
                  {activeMatchUser && (
                    <header className="chat-panel-header">
                      <button
                        type="button"
                        className="chat-back-btn"
                        onClick={() => navigate('/messages')}
                        aria-label="Back to conversations"
                      >
                        <ArrowLeft size={20} />
                      </button>
                      <div className="chat-header-avatar-wrap">
                        <img
                          src={activeMatchUser.profileImage}
                          alt={activeMatchUser.name}
                          className="chat-header-avatar"
                        />
                        <span className="chat-online-dot" aria-hidden="true" />
                      </div>
                      <div className="chat-header-info">
                        <h3>
                          {activeMatchUser.name}, {activeMatchUser.age}
                        </h3>
                        <p className="chat-header-status">
                          <span className="status-online-text">Online</span>
                          <span aria-hidden="true">•</span>
                          <MapPin size={12} />
                          <span>{activeMatchUser.location}</span>
                        </p>
                      </div>
                    </header>
                  )}

                  <div className="chat-messages-box">
                    {loadingMessages ? (
                      <div className="chat-loading">
                        <div className="spinner" />
                      </div>
                    ) : messages.length === 0 ? (
                      <div className="chat-empty-thread">
                        <p>No messages yet. Break the ice and say hello!</p>
                      </div>
                    ) : (
                      messages.map((msg) => {
                        const isMine = msg.sender === DEMO_USER_ID;
                        return (
                          <div
                            key={msg._id}
                            className={`message-row ${isMine ? 'mine' : 'theirs'}`}
                          >
                            <div className="message-bubble">
                              <p>{msg.text}</p>
                              <span className="message-time">{formatTime(msg.createdAt)}</span>
                            </div>
                          </div>
                        );
                      })
                    )}
                    <div ref={messagesEndRef} />
                  </div>

                  <form className="chat-input-form" onSubmit={handleSend}>
                    <input
                      type="text"
                      placeholder="Write a message..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      disabled={sending}
                      aria-label="Message input"
                    />
                    <button
                      type="submit"
                      className="btn btn-gold"
                      disabled={sending || !newMessage.trim()}
                    >
                      <Send size={17} />
                      Send
                    </button>
                  </form>
                </>
              )}
            </section>
          </div>
        )}
      </div>
    </div>
  );
};

export default Messages;
