import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

/**
 * Login Screen - Sign in to PopX account
 * Contains email and password fields with a login button
 */
function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    // Navigate to profile on login
    navigate('/profile');
  };

  return (
    <div className="screen login" id="login-screen">
      <div className="login__header">
        <h1 className="login__title">
          Signin to your
          <br />
          PopX account
        </h1>
        <p className="login__subtitle">
          Lorem ipsum dolor sit amet,
          <br />
          consectetur adipiscing elit,
        </p>
      </div>

      <form className="login__form" onSubmit={handleLogin}>
        <div className="form-group">
          <label htmlFor="login-email">Email Address</label>
          <input
            id="login-email"
            type="email"
            placeholder="Enter email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button
          id="login-submit-btn"
          type="submit"
          className="btn btn-disabled login__submit"
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;
