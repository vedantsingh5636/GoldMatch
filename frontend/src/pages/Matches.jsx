import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, MapPin, MessageCircle, Eye, X } from 'lucide-react';
import { fetchMatches } from '../services/api';
import './Matches.css';

const Matches = () => {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedProfile, setSelectedProfile] = useState(null);

  useEffect(() => {
    const loadMatches = async () => {
      try {
        setLoading(true);
        const { data } = await fetchMatches();
        setMatches(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load mutual matches.');
      } finally {
        setLoading(false);
      }
    };

    loadMatches();
  }, []);

  return (
    <div className="matches-page section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Mutual Connections</span>
          <h1 className="section-title">Your Matches</h1>
          <p className="section-subtitle">
            People who liked you back. View their profile or start a conversation.
          </p>
        </div>

        {error && (
          <div className="status-banner error" role="alert">
            <span>{error}</span>
          </div>
        )}

        {loading ? (
          <div className="loading-state">
            <div className="spinner" />
            <p>Loading your mutual matches...</p>
          </div>
        ) : matches.length === 0 ? (
          <div className="empty-state">
            <Heart size={40} className="empty-state-icon" />
            <h3>No Mutual Matches Yet</h3>
            <p>
              Keep exploring profiles in Discover. When someone likes you back, they will appear here.
            </p>
            <Link to="/discover" className="btn btn-gold">
              Discover People
            </Link>
          </div>
        ) : (
          <div className="matches-grid">
            {matches.map((match) => {
              const user = match.otherUser;
              if (!user) return null;

              return (
                <article key={match._id} className="match-card">
                  <div className="match-card-img-wrap">
                    <img src={user.profileImage} alt={user.name} className="match-card-img" />
                  </div>
                  <div className="match-card-body">
                    <h2>
                      {user.name}, <span>{user.age}</span>
                    </h2>
                    <p className="match-location">
                      <MapPin size={15} />
                      {user.location}
                    </p>
                    <div className="match-card-actions">
                      <button
                        type="button"
                        className="btn btn-outline"
                        onClick={() => setSelectedProfile(user)}
                      >
                        <Eye size={16} />
                        View Profile
                      </button>
                      <Link to={`/chat/${match._id}`} className="btn btn-gold">
                        <MessageCircle size={16} />
                        Message
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* View Profile Modal */}
        {selectedProfile && (
          <div
            className="modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedProfile.name} profile details`}
            onClick={() => setSelectedProfile(null)}
          >
            <div className="modal-card" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setSelectedProfile(null)}
                aria-label="Close profile modal"
              >
                <X size={20} />
              </button>

              <img
                src={selectedProfile.profileImage}
                alt={selectedProfile.name}
                className="modal-profile-img"
              />
              <div className="modal-profile-content">
                <h2>
                  {selectedProfile.name}, <span>{selectedProfile.age}</span>
                </h2>
                <p className="match-location">
                  <MapPin size={15} />
                  {selectedProfile.location} • {selectedProfile.gender}
                </p>
                <p className="modal-bio">{selectedProfile.bio}</p>

                {selectedProfile.interests?.length > 0 && (
                  <div className="profile-interests">
                    {selectedProfile.interests.map((interest) => (
                      <span key={interest} className="interest-chip">
                        {interest}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Matches;
