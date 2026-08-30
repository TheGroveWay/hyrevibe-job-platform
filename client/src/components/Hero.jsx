import { Link } from "react-router-dom";
function Hero() {
  return (
    <section className="hero">
      <div className="container hero-content">
        <div className="hero-text">
          <p className="hero-label">Your career journey, organized</p>

          <h1>
            Take control of your job search with <span>HyreVibe</span>
          </h1>

          <p className="hero-description">
            Track applications, organize your career information, and create
            stronger application documents from one simple platform.
          </p>

          <div className="hero-actions">
            <Link to="/register" className="primary-button">
                Start for Free
            </Link>

            <a href="#features" className="secondary-button">
                Explore Features
            </a>
            </div>
        </div>

        <div className="hero-card">
          <p className="card-label">Application Overview</p>

          <div className="stat-row">
            <div>
              <strong>18</strong>
              <span>Total Applications</span>
            </div>

            <div>
              <strong>5</strong>
              <span>Interviews</span>
            </div>
          </div>

          <div className="application-item">
            <div>
              <strong>Frontend Developer</strong>
              <p>Northstar Technologies</p>
            </div>
            <span className="status interview">Interview</span>
          </div>

          <div className="application-item">
            <div>
              <strong>Junior Software Engineer</strong>
              <p>BrightPath Solutions</p>
            </div>
            <span className="status applied">Applied</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;