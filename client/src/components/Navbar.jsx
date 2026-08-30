function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-content">
        <a href="/" className="brand">
          Hyre<span>Vibe</span>
        </a>

        <nav className="nav-links">
          <a href="#features">Features</a>
          <a href="/login">Login</a>
          <a href="/register" className="nav-button">
            Get Started
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;