import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Home.css';

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="home">
      <section className="hero">
        <h1>Welcome to MindCare</h1>
        <p>Your mental health matters. We're here to support you.</p>
        {!user && (
          <div className="hero-buttons">
            <Link to="/signup" className="btn-primary">Get Started</Link>
            <Link to="/login" className="btn-secondary">Login</Link>
          </div>
        )}
      </section>

      <section className="features">
        <div className="feature-card">
          <span className="icon">💬</span>
          <h3>Virtual Therapy</h3>
          <p>Connect with licensed therapists from anywhere</p>
        </div>
        <div className="feature-card">
          <span className="icon">📚</span>
          <h3>Self-Help Resources</h3>
          <p>Access articles, videos, and tools for mental wellness</p>
        </div>
        <div className="feature-card">
          <span className="icon">👥</span>
          <h3>Support Groups</h3>
          <p>Join peer support communities and share experiences</p>
        </div>
        <div className="feature-card">
          <span className="icon">🗨️</span>
          <h3>Community Forum</h3>
          <p>Engage in discussions and find support</p>
        </div>
      </section>

      <section className="cta">
        <h2>Need immediate help?</h2>
        <p>Crisis Hotline: 1-800-273-8255 (Available 24/7)</p>
      </section>
    </div>
  );
};

export default Home;
