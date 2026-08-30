import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-content">
        <Link to="/" className="brand">
          Hyre<span>Vibe</span>
        </Link>

        <nav className="nav-links">
          <a href="/#features">Features</a>

          <Link to="/login">Login</Link>

          <Link to="/register" className="nav-button">
            Get Started
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;