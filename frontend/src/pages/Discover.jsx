import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, X, MapPin, Sparkles, SlidersHorizontal, RotateCcw } from 'lucide-react';
import { fetchDiscoverUsers, likeProfile, passProfile } from '../services/api';
import './Discover.css';

const GENDER_OPTIONS = ['All', 'Female', 'Male', 'Non-binary'];
const INTEREST_OPTIONS = [
  'All',
  'Photography',
  'Coffee',
  'Travel',
  'Art',
  'Music',
  'Cooking',
  'Design',
  'Fitness',
  'Cinema',
  'Reading',
  'Tech'
];

const Discover = () => {
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [genderFilter, setGenderFilter] = useState('All');
  const [interestFilter, setInterestFilter] = useState('All');
  const [actionLoadingId, setActionLoadingId] = useState(null);
  const [matchAlert, setMatchAlert] = useState(null);

  const loadProfiles = async (gender = genderFilter, interest = interestFilter) => {
    try {
      setLoading(true);
      setError('');
      const params = {};
      if (gender !== 'All') params.gender = gender;
      if (interest !== 'All') params.interest = interest;

      const { data } = await fetchDiscoverUsers(params);
      setProfiles(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load profiles. Please check backend connection.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfiles(genderFilter, interestFilter);
  }, [genderFilter, interestFilter]);

  const handleLike = async (profile) => {
    try {
      setActionLoadingId(profile._id);
      setError('');
      const { data } = await likeProfile(profile._id);

      setProfiles((prev) => prev.filter((item) => item._id !== profile._id));

      if (data.matched && data.match) {
        setMatchAlert({
          matchId: data.match._id,
          user: profile
        });
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Could not like this profile.');
    } finally {
      setActionLoadingId(null);
    }
  };

  const handlePass = async (profile) => {
    try {
      setActionLoadingId(profile._id);
      setError('');
      await passProfile(profile._id);
      setProfiles((prev) => prev.filter((item) => item._id !== profile._id));
    } catch (err) {
      setError(err.response?.data?.message || 'Could not pass this profile.');
    } finally {
      setActionLoadingId(null);
    }
  };

  const resetFilters = () => {
    setGenderFilter('All');
    setInterestFilter('All');
  };

  return (
    <div className="discover-page section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Explore Profiles</span>
          <h1 className="section-title">Discover People</h1>
          <p className="section-subtitle">
            Browse curated profiles, filter by your preferences, and spark new connections.
          </p>
        </div>

        {/* Filters */}
        <div className="discover-filters">
          <div className="filter-group">
            <label htmlFor="gender-filter">
              <SlidersHorizontal size={16} />
              Gender Preference
            </label>
            <select
              id="gender-filter"
              value={genderFilter}
              onChange={(e) => setGenderFilter(e.target.value)}
            >
              {GENDER_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option === 'All' ? 'Everyone' : option}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="interest-filter">
              <Sparkles size={16} />
              Interest
            </label>
            <select
              id="interest-filter"
              value={interestFilter}
              onChange={(e) => setInterestFilter(e.target.value)}
            >
              {INTEREST_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option === 'All' ? 'All Interests' : option}
                </option>
              ))}
            </select>
          </div>

          {(genderFilter !== 'All' || interestFilter !== 'All') && (
            <button type="button" className="btn btn-ghost filter-reset-btn" onClick={resetFilters}>
              <RotateCcw size={16} />
              Reset
            </button>
          )}
        </div>

        {error && (
          <div className="status-banner error" role="alert">
            <span>{error}</span>
          </div>
        )}

        {/* Mutual Match Celebration Banner */}
        {matchAlert && (
          <div className="match-celebration" role="status">
            <div className="match-celebration-info">
              <img
                src={matchAlert.user.profileImage}
                alt={matchAlert.user.name}
                className="match-celebration-avatar"
              />
              <div>
                <span className="match-celebration-badge">It&apos;s a GoldMatch!</span>
                <h3>You and {matchAlert.user.name} liked each other</h3>
              </div>
            </div>
            <div className="match-celebration-actions">
              <Link to={`/chat/${matchAlert.matchId}`} className="btn btn-gold">
                Send a Message
              </Link>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => setMatchAlert(null)}
              >
                Keep Browsing
              </button>
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading ? (
          <div className="loading-state">
            <div className="spinner" />
            <p>Finding profiles for you...</p>
          </div>
        ) : profiles.length === 0 ? (
          <div className="empty-state">
            <Sparkles size={40} className="empty-state-icon" />
            <h3>No More Profiles Available</h3>
            <p>
              {genderFilter !== 'All' || interestFilter !== 'All'
                ? 'No profiles match your current filters. Try adjusting or resetting them.'
                : 'You have explored all available profiles for now. Check your mutual matches!'}
            </p>
            <div className="empty-state-actions">
              {(genderFilter !== 'All' || interestFilter !== 'All') && (
                <button type="button" className="btn btn-outline" onClick={resetFilters}>
                  Reset Filters
                </button>
              )}
              <Link to="/matches" className="btn btn-gold">
                View My Matches
              </Link>
            </div>
          </div>
        ) : (
          <div className="discover-grid">
            {profiles.map((profile) => {
              const isBusy = actionLoadingId === profile._id;
              return (
                <article key={profile._id} className="profile-card">
                  <div className="profile-image-wrap">
                    <img
                      src={profile.profileImage}
                      alt={profile.name}
                      className="profile-card-img"
                    />
                    <span className="profile-gender-pill">{profile.gender}</span>
                  </div>

                  <div className="profile-card-body">
                    <div className="profile-card-header">
                      <h2>
                        {profile.name}, <span>{profile.age}</span>
                      </h2>
                      <p className="profile-location">
                        <MapPin size={15} />
                        {profile.location}
                      </p>
                    </div>

                    <p className="profile-bio">{profile.bio || 'No bio added yet.'}</p>

                    {profile.interests?.length > 0 && (
                      <div className="profile-interests">
                        {profile.interests.map((interest) => (
                          <span key={interest} className="interest-chip">
                            {interest}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="profile-card-actions">
                      <button
                        type="button"
                        className="btn btn-pass"
                        onClick={() => handlePass(profile)}
                        disabled={isBusy}
                        aria-label={`Pass ${profile.name}`}
                      >
                        <X size={18} />
                        Pass
                      </button>
                      <button
                        type="button"
                        className="btn btn-gold btn-like"
                        onClick={() => handleLike(profile)}
                        disabled={isBusy}
                        aria-label={`Like ${profile.name}`}
                      >
                        <Heart size={18} />
                        Like
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Discover;
