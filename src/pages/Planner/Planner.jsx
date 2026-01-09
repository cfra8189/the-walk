import { Link } from 'react-router-dom';
import './Planner.css';

const Planner = () => {
  return (
    <div className="planner">
      <div className="planner-header">
        <h1 className="planner-title">Your Planner</h1>
        <p className="planner-subtitle">Choose a planner format to begin your journey</p>
      </div>

      <div className="planner-options">
        <Link to="/planner/weekly" className="planner-card">
          <div className="card-icon">📅</div>
          <h2 className="card-title">Weekly Planner</h2>
          <p className="card-description">
            A comprehensive two-page weekly layout with daily reflections, gratitude, 
            intentions, and end-of-week self-check questions.
          </p>
          <span className="card-button">View Weekly Planner</span>
        </Link>

        <div className="planner-card coming-soon">
          <div className="card-icon">📆</div>
          <h2 className="card-title">Monthly Overview</h2>
          <p className="card-description">
            Plan your entire month at a glance with monthly goals, habits tracking, 
            and scripture themes.
          </p>
          <span className="card-button disabled">Coming Soon</span>
        </div>

        <div className="planner-card coming-soon">
          <div className="card-icon">📔</div>
          <h2 className="card-title">Daily Journal</h2>
          <p className="card-description">
            Deep-dive into daily reflections with extended journaling space and 
            guided prompts.
          </p>
          <span className="card-button disabled">Coming Soon</span>
        </div>
      </div>
    </div>
  );
};

export default Planner;
