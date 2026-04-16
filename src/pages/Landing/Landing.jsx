import { useNavigate } from 'react-router-dom';
import './Landing.css';

/**
 * Landing Screen - Welcome page for PopX
 * First screen users see with options to create account or login
 */
function Landing() {
  const navigate = useNavigate();

  return (
    <div className="screen landing" id="landing-screen">
      <div className="landing__content">
        <h1 className="landing__title">Welcome to PopX</h1>
        <p className="landing__subtitle">
          Lorem ipsum dolor sit amet,
          <br />
          consectetur adipiscing elit,
        </p>
        <div className="landing__actions">
          <button
            id="create-account-btn"
            className="btn btn-primary"
            onClick={() => navigate('/signup')}
          >
            Create Account
          </button>
          <button
            id="login-btn"
            className="btn btn-secondary"
            onClick={() => navigate('/login')}
          >
            Already Registered? Login
          </button>
        </div>
      </div>
    </div>
  );
}

export default Landing;
