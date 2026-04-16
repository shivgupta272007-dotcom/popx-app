import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Signup.css';

/**
 * Signup Screen - Create a new PopX account
 * Contains fields for name, phone, email, password, company, and agency radio
 */
function Signup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: 'Marry Doe',
    phone: 'Marry Doe',
    email: 'Marry Doe',
    password: 'Marry Doe',
    company: 'Marry Doe',
    isAgency: 'yes',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/profile');
  };

  return (
    <div className="screen signup" id="signup-screen">
      <div className="signup__header">
        <h1 className="signup__title">
          Create your
          <br />
          PopX account
        </h1>
      </div>

      <form className="signup__form" onSubmit={handleSubmit}>
        <div className="signup__fields">
          <div className="form-group">
            <label htmlFor="signup-fullname">
              Full Name<span className="required">*</span>
            </label>
            <input
              id="signup-fullname"
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="signup-phone">
              Phone number<span className="required">*</span>
            </label>
            <input
              id="signup-phone"
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="signup-email">
              Email address<span className="required">*</span>
            </label>
            <input
              id="signup-email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="signup-password">
              Password <span className="required">*</span>
            </label>
            <input
              id="signup-password"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="signup-company">Company name</label>
            <input
              id="signup-company"
              type="text"
              name="company"
              value={formData.company}
              onChange={handleChange}
            />
          </div>

          <div className="radio-group">
            <span className="radio-group-label">
              Are you an Agency?<span className="required">*</span>
            </span>
            <div className="radio-options">
              <label className="radio-option">
                <input
                  type="radio"
                  name="isAgency"
                  value="yes"
                  checked={formData.isAgency === 'yes'}
                  onChange={handleChange}
                />
                <span>Yes</span>
              </label>
              <label className="radio-option">
                <input
                  type="radio"
                  name="isAgency"
                  value="no"
                  checked={formData.isAgency === 'no'}
                  onChange={handleChange}
                />
                <span>No</span>
              </label>
            </div>
          </div>
        </div>

        <div className="signup__submit">
          <button
            id="signup-submit-btn"
            type="submit"
            className="btn btn-primary"
          >
            Create Account
          </button>
        </div>
      </form>
    </div>
  );
}

export default Signup;
