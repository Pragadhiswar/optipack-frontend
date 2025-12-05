import { Link } from "react-router-dom";
import "../styles/auth.css";

function Signup() {
  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-title">OptiPack</h1>
        <p className="auth-subtitle">Create your account to get started</p>

        <form className="auth-form">

          {/* Full Name */}
          <div className="auth-field">
            <label>Full Name</label>
            <div className="auth-input-wrapper">
              <span className="auth-icon">👤</span>
              <input
                type="text"
                placeholder=""
                className="auth-input"
              />
            </div>
          </div>

          {/* Email */}
          <div className="auth-field">
            <label>Email</label>
            <div className="auth-input-wrapper">
              <span className="auth-icon">📧</span>
              <input
                type="email"
                placeholder=""
                className="auth-input"
              />
            </div>
          </div>

          {/* Password */}
          <div className="auth-field">
            <label>Password</label>
            <div className="auth-input-wrapper">
              <span className="auth-icon">🔒</span>
              <input
                type="password"
                placeholder=""
                className="auth-input"
              />
            </div>
          </div>

          {/* Confirm Password */}
          <div className="auth-field">
            <label>Confirm Password</label>
            <div className="auth-input-wrapper">
              <span className="auth-icon">🔒</span>
              <input
                type="password"
                placeholder=""
                className="auth-input"
              />
            </div>
          </div>

          {/* Register Button */}
          <button className="auth-btn">Register</button>

          <p className="auth-footer-text">
            Already have an account?{" "}
            <Link to="/login" className="auth-link">Login</Link>
          </p>

        </form>
      </div>
    </div>
  );
}

export default Signup;
