import { API_BASE_URL } from "../config/api.js";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState({
    type: "",
    text: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));

    if (message.text) {
      setMessage({
        type: "",
        text: "",
      });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setMessage({
        type: "error",
        text: "Passwords do not match.",
      });

      return;
    }

    try {
      setIsSubmitting(true);

      const response = await axios.post(
        `${API_BASE_URL}/auth/register`,
        {
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          password: formData.password,
        }
      );

      setMessage({
        type: "success",
        text: response.data.message,
      });

      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        confirmPassword: "",
      });

      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (error) {
      setMessage({
        type: "error",
        text:
          error.response?.data?.message ||
          "Unable to create your account. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-brand-panel register-brand-panel">
        <Link to="/" className="brand auth-brand">
          Hyre<span>Vibe</span>
        </Link>

        <div className="auth-brand-content">
          <p className="auth-label">Create your workspace</p>

          <h1>Turn your job search into a clear plan.</h1>

          <p>
            Build your career profile, organize applications, and keep track of
            every important opportunity.
          </p>

          <div className="auth-benefits">
            <div>
              <span className="benefit-check">✓</span>
              <p>Track every job application</p>
            </div>

            <div>
              <span className="benefit-check">✓</span>
              <p>Monitor interviews and offers</p>
            </div>

            <div>
              <span className="benefit-check">✓</span>
              <p>Manage your professional information</p>
            </div>
          </div>
        </div>
      </section>

      <section className="auth-form-panel">
        <div className="auth-form-container register-form-container">
          <div className="auth-heading">
            <p className="auth-label">Get started</p>
            <h2>Create your HyreVibe account</h2>
            <p>Enter your information to begin organizing your job search.</p>
          </div>

          {message.text && (
            <div className={`form-message ${message.type}`}>
              {message.text}
            </div>
          )}

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="first-name">First name</label>

                <input
                  type="text"
                  id="first-name"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="First name"
                  autoComplete="given-name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="last-name">Last name</label>

                <input
                  type="text"
                  id="last-name"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Last name"
                  autoComplete="family-name"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="register-email">Email address</label>

              <input
                type="email"
                id="register-email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="name@example.com"
                autoComplete="email"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="register-password">Password</label>

                <input
                  type="password"
                  id="register-password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create password"
                  autoComplete="new-password"
                  minLength="8"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="confirm-password">Confirm password</label>

                <input
                  type="password"
                  id="confirm-password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm password"
                  autoComplete="new-password"
                  minLength="8"
                  required
                />
              </div>
            </div>

            <label className="checkbox-row terms-row">
              <input type="checkbox" required />

              <span>
                I agree to the <a href="#terms">Terms of Service</a> and{" "}
                <a href="#privacy">Privacy Policy</a>.
              </span>
            </label>

            <button
              type="submit"
              className="auth-submit-button"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Creating Account..." : "Create Account"}
            </button>
          </form>

          <p className="auth-switch-text">
            Already have an account? <Link to="/login">Log in</Link>
          </p>

          <Link to="/" className="auth-home-link">
            Return to homepage
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Register;