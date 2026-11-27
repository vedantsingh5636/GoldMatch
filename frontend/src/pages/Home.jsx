import { Link } from 'react-router-dom';
import { Compass, HeartHandshake, MessageCircleHeart, Sparkles, ArrowRight } from 'lucide-react';
import './Home.css';

const features = [
  {
    icon: Compass,
    title: 'Discover People',
    description: 'Explore interesting profiles and meet new people.'
  },
  {
    icon: HeartHandshake,
    title: 'Find Your Match',
    description: 'Connect with people who share mutual interests.'
  },
  {
    icon: MessageCircleHeart,
    title: 'Start Conversations',
    description: 'Chat with your matches and get to know them.'
  }
];

const steps = [
  {
    number: '01',
    title: 'Create Your Profile.',
    description: 'Personalize your bio, location, and interests so others can get to know the real you.'
  },
  {
    number: '02',
    title: 'Discover People.',
    description: 'Browse curated profiles filtered by your preferences and shared passions.'
  },
  {
    number: '03',
    title: 'Find Your Connection.',
    description: 'Like profiles you admire, unlock mutual matches, and start meaningful conversations.'
  }
];

const Home = () => {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="hero-badge">
              <Sparkles size={15} />
              Modern Dating, Refined
            </span>
            <h1 className="hero-title">Find Your Perfect Connection.</h1>
            <p className="hero-subtitle">
              Meet new people, discover meaningful connections and create beautiful relationships.
            </p>
            <div className="hero-actions">
              <Link to="/discover" className="btn btn-gold">
                Explore People
                <ArrowRight size={18} />
              </Link>
              <Link to="/about" className="btn btn-outline">
                Discover GoldMatch
              </Link>
            </div>
          </div>

          <div className="hero-image-card">
            <img
              src="https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=900&q=80"
              alt="Couple smiling together in warm evening light"
              className="hero-image"
            />
            <div className="hero-image-overlay">
              <span className="overlay-label">Mutual Connections</span>
              <p>Curated profiles, real conversations, timeless design.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section features-section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Why GoldMatch</span>
            <h2 className="section-title">Designed For Genuine Connections</h2>
            <p className="section-subtitle">
              Everything you need to discover compatible people and start real conversations.
            </p>
          </div>

          <div className="features-grid">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <article key={feature.title} className="feature-card">
                  <div className="feature-icon-wrap">
                    <Icon size={26} />
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section how-section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Simple Process</span>
            <h2 className="section-title">How It Works</h2>
            <p className="section-subtitle">
              Three effortless steps from setting up your profile to meeting someone special.
            </p>
          </div>

          <div className="steps-grid">
            {steps.map((step) => (
              <div key={step.number} className="step-card">
                <span className="step-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-box">
            <h2>Your Next Connection Starts Here.</h2>
            <p>
              Step into a refined dating experience crafted for meaningful conversations and mutual chemistry.
            </p>
            <Link to="/discover" className="btn btn-gold">
              Explore Now
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
