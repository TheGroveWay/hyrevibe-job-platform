import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="temporary-page">
      <h1>404</h1>
      <p>The page you requested could not be found.</p>
      <Link to="/">Return Home</Link>
    </main>
  );
}

export default NotFound;