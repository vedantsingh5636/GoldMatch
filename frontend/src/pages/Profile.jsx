import { useEffect, useState } from 'react';
import { Save, MapPin, Plus, X, Upload, CheckCircle2 } from 'lucide-react';
import { DEMO_USER_ID, fetchUserById, updateUserProfile } from '../services/api';
import { useDemoUser } from '../context/DemoUserContext';
import './Profile.css';

const PRESET_AVATARS = [
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80'
];

const Profile = () => {
  const { setDemoUser } = useDemoUser();
  const [formData, setFormData] = useState({
    name: '',
    age: 27,
    gender: 'Male',
    interestedIn: 'Everyone',
    location: '',
    profileImage: PRESET_AVATARS[0],
    bio: '',
    interests: []
  });
  const [interestInput, setInterestInput] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const loadProfile = async () => {
      try {
        setLoading(true);
        const { data } = await fetchUserById(DEMO_USER_ID);
        setFormData({
          name: data.name || '',
          age: data.age || 25,
          gender: data.gender || 'Male',
          interestedIn: data.interestedIn || 'Everyone',
          location: data.location || '',
          profileImage: data.profileImage || PRESET_AVATARS[0],
          bio: data.bio || '',
          interests: Array.isArray(data.interests) ? data.interests : []
        });
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load your demo profile.');
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        setFormData((prev) => ({ ...prev, profileImage: reader.result }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddInterest = () => {
    const trimmed = interestInput.trim();
    if (!trimmed) return;
    if (formData.interests.some((i) => i.toLowerCase() === trimmed.toLowerCase())) {
      setInterestInput('');
      return;
    }
    setFormData((prev) => ({
      ...prev,
      interests: [...prev.interests, trimmed]
    }));
    setInterestInput('');
  };

  const handleRemoveInterest = (interestToRemove) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.filter((item) => item !== interestToRemove)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      setError('');
      setSuccess('');

      const payload = {
        ...formData,
        age: Number(formData.age)
      };

      const { data } = await updateUserProfile(DEMO_USER_ID, payload);
      setDemoUser(data);
      setSuccess('Profile changes saved to MongoDB!');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save profile changes.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="profile-page section">
        <div className="container">
          <div className="loading-state">
            <div className="spinner" />
            <p>Loading your demo profile...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-page section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Demo Account</span>
          <h1 className="section-title">My Profile</h1>
          <p className="section-subtitle">
            View and customize your GoldMatch demo profile. Changes are saved directly to MongoDB.
          </p>
        </div>

        {error && (
          <div className="status-banner error" role="alert">
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="status-banner success" role="status">
            <span className="success-msg">
              <CheckCircle2 size={18} />
              {success}
            </span>
          </div>
        )}

        <div className="profile-layout">
          {/* Live Preview Card */}
          <aside className="profile-preview-card">
            <span className="preview-badge">Live Preview</span>
            <div className="preview-image-wrap">
              <img
                src={formData.profileImage || PRESET_AVATARS[0]}
                alt={formData.name || 'Profile preview'}
                className="preview-img"
              />
            </div>
            <div className="preview-body">
              <h2>
                {formData.name || 'Your Name'}, <span>{formData.age || 18}</span>
              </h2>
              <p className="preview-meta">
                <MapPin size={15} />
                {formData.location || 'Your Location'} • {formData.gender}
              </p>
              <p className="preview-preference">
                Interested in: <strong>{formData.interestedIn}</strong>
              </p>
              <p className="preview-bio">{formData.bio || 'Add a short bio about yourself...'}</p>

              {formData.interests.length > 0 && (
                <div className="profile-interests">
                  {formData.interests.map((interest) => (
                    <span key={interest} className="interest-chip">
                      {interest}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </aside>

          {/* Edit Form */}
          <form className="profile-form-card" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="name">Full Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="age">Age</label>
                <input
                  id="age"
                  name="age"
                  type="number"
                  min="18"
                  max="120"
                  value={formData.age}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-field">
                <label htmlFor="gender">Gender</label>
                <select id="gender" name="gender" value={formData.gender} onChange={handleChange}>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Non-binary">Non-binary</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="interestedIn">Interested In</label>
                <select
                  id="interestedIn"
                  name="interestedIn"
                  value={formData.interestedIn}
                  onChange={handleChange}
                >
                  <option value="Everyone">Everyone</option>
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                </select>
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="location">Location</label>
              <input
                id="location"
                name="location"
                type="text"
                placeholder="City, State"
                value={formData.location}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="profileImage">Profile Image URL or Upload</label>
              <div className="image-input-row">
                <input
                  id="profileImage"
                  name="profileImage"
                  type="text"
                  placeholder="https://..."
                  value={formData.profileImage}
                  onChange={handleChange}
                />
                <label className="btn btn-outline upload-btn">
                  <Upload size={16} />
                  Upload
                  <input type="file" accept="image/*" onChange={handleImageUpload} hidden />
                </label>
              </div>

              <div className="preset-avatars">
                <span>Quick select:</span>
                <div className="preset-list">
                  {PRESET_AVATARS.map((avatarUrl, idx) => (
                    <button
                      key={avatarUrl}
                      type="button"
                      className={`preset-avatar-btn ${formData.profileImage === avatarUrl ? 'selected' : ''}`}
                      onClick={() => setFormData((prev) => ({ ...prev, profileImage: avatarUrl }))}
                      aria-label={`Select preset avatar ${idx + 1}`}
                    >
                      <img src={avatarUrl} alt={`Preset ${idx + 1}`} />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="bio">Bio</label>
              <textarea
                id="bio"
                name="bio"
                rows="4"
                maxLength={500}
                placeholder="Tell people about yourself..."
                value={formData.bio}
                onChange={handleChange}
              />
            </div>

            <div className="form-field">
              <label htmlFor="interest-input">Interests</label>
              <div className="interest-input-row">
                <input
                  id="interest-input"
                  type="text"
                  placeholder="Add an interest (e.g. Coffee, Jazz)"
                  value={interestInput}
                  onChange={(e) => setInterestInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddInterest();
                    }
                  }}
                />
                <button type="button" className="btn btn-outline" onClick={handleAddInterest}>
                  <Plus size={16} />
                  Add
                </button>
              </div>

              {formData.interests.length > 0 && (
                <div className="editable-interests">
                  {formData.interests.map((interest) => (
                    <span key={interest} className="interest-chip editable">
                      {interest}
                      <button
                        type="button"
                        onClick={() => handleRemoveInterest(interest)}
                        aria-label={`Remove ${interest}`}
                      >
                        <X size={13} />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            <button type="submit" className="btn btn-gold save-profile-btn" disabled={saving}>
              <Save size={18} />
              {saving ? 'Saving...' : 'Save Profile Changes'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
