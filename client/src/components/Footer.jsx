function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <a href="/" className="brand footer-brand">
          Hyre<span>Vibe</span>
        </a>

        <p>
          © {new Date().getFullYear()} HyreVibe. Built to simplify the job
          search.
        </p>
      </div>
    </footer>
  );
}

export default Footer;