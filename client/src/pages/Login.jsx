import { useState } from "react";
import { Link } from "react-router-dom";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    console.log("Login form submitted:", formData);
  };

  return (
    <main className="auth-page">
      <section className="auth-brand-panel">
        <Link to="/" className="brand auth-brand">
          Hyre<span>Vibe</span>
        </Link>

        <div className="auth-brand-content">
          <p className="auth-label">Welcome back</p>

          <h1>Continue building your career journey.</h1>

          <p>
            Sign in to manage your applications, track interviews, and stay
            organized throughout your job search.
          </p>

          <div className="auth-highlight-card">
            <strong>Stay focused.</strong>
            <span>
              Keep every opportunity, deadline, and application update in one
              place.
            </span>
          </div>
        </div>
      </section>

      <section className="auth-form-panel">
        <div className="auth-form-container">
          <div className="auth-heading">
            <p className="auth-label">Account access</p>
            <h2>Log in to HyreVibe</h2>
            <p>Enter your account information below.</p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="login-email">Email address</label>

              <input
                type="email"
                id="login-email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="name@example.com"
                autoComplete="email"
                required
              />
            </div>

            <div className="form-group">
              <div className="form-label-row">
                <label htmlFor="login-password">Password</label>

                <a href="#forgot-password" className="forgot-password-link">
                  Forgot password?
                </a>
              </div>

              <input
                type="password"
                id="login-password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                autoComplete="current-password"
                required
              />
            </div>

            <label className="checkbox-row">
              <input type="checkbox" name="rememberMe" />
              <span>Keep me signed in</span>
            </label>

            <button type="submit" className="auth-submit-button">
              Log In
            </button>
          </form>

          <p className="auth-switch-text">
            Don&apos;t have an account?{" "}
            <Link to="/register">Create one</Link>
          </p>

          <Link to="/" className="auth-home-link">
            Return to homepage
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Login;