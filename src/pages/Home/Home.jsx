import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">The Walk</h1>
          <p className="hero-subtitle">Living God's Truth</p>
          <p className="hero-description">
            A sacred space for daily reflection, gratitude, and intentional living. 
            Walk in faith, grow in wisdom, and live with purpose.
          </p>
          <Link to="/planner" className="cta-button">
            Begin Your Journey
          </Link>
        </div>
      </div>

      <div className="features-section">
        <div className="feature-card">
          <div className="feature-icon">📖</div>
          <h3 className="feature-title">Scripture Focus</h3>
          <p className="feature-description">
            Center your week around God's Word with dedicated scripture reflection
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">✍️</div>
          <h3 className="feature-title">Daily Reflection</h3>
          <p className="feature-description">
            Track your daily reflections, gratitude, and intentions with purposeful prompts
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">💭</div>
          <h3 className="feature-title">Weekly Self-Check</h3>
          <p className="feature-description">
            Evaluate your spiritual growth and set meaningful goals for the week ahead
          </p>
        </div>
      </div>

      <div className="quote-section">
        <blockquote className="quote">
          "Trust in the Lord with all your heart and lean not on your own understanding; 
          in all your ways submit to him, and he will make your paths straight."
        </blockquote>
        <cite className="quote-source">— Proverbs 3:5-6</cite>
      </div>
    </div>
  );
};

export default Home;
