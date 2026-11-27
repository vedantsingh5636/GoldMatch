import { Link } from 'react-router-dom';
import { Heart, ShieldCheck, Sparkles, MessageSquare } from 'lucide-react';
import './About.css';

const highlights = [
  {
    icon: Sparkles,
    title: 'Curated Discovery',
    description: 'Filter profiles by gender preference and shared interests without visual clutter.'
  },
  {
    icon: Heart,
    title: 'Mutual Matching',
    description: 'Connections only unlock when both people express genuine interest in each other.'
  },
  {
    icon: MessageSquare,
    title: 'Direct Messaging',
    description: 'Start thoughtful conversations with your mutual matches in a clean chat interface.'
  },
  {
    icon: ShieldCheck,
    title: 'Simple & Transparent',
    description: 'Built with clarity, speed, and a distraction-free black and gold experience.'
  }
];

const About = () => {
  return (
    <div className="about-page section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Our Story</span>
          <h1 className="section-title">About GoldMatch</h1>
          <p className="section-subtitle">
            GoldMatch is a simple dating platform designed to help people discover new connections,
            explore profiles and communicate with interesting people.
          </p>
        </div>

        <div className="about-cards-grid">
          <article className="about-card">
            <h2>Our Mission</h2>
            <p>
              To make online dating approachable, authentic, and enjoyable. We focus on meaningful
              profiles, shared interests, and effortless conversations rather than noisy gimmicks.
            </p>
          </article>

          <article className="about-card">
            <h2>What Makes GoldMatch Special</h2>
            <p>
              Every detail of GoldMatch follows a timeless Black &amp; Gold aesthetic—pairing
              focused profile discovery with mutual-only matching so every conversation starts with
              real curiosity.
            </p>
          </article>
        </div>

        <div className="about-highlights">
          <h2 className="highlights-heading">Platform Highlights</h2>
          <div className="highlights-grid">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="highlight-card">
                  <div className="highlight-icon">
                    <Icon size={22} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="about-cta">
          <Link to="/discover" className="btn btn-gold">
            Start Discovering Profiles
          </Link>
        </div>
      </div>
    </div>
  );
};

export default About;
