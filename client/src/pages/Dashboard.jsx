import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const storedUser =
    localStorage.getItem("hyrevibeUser") ||
    sessionStorage.getItem("hyrevibeUser");

  const user = storedUser ? JSON.parse(storedUser) : null;

  const handleLogout = () => {
    localStorage.removeItem("hyrevibeToken");
    localStorage.removeItem("hyrevibeUser");

    sessionStorage.removeItem("hyrevibeToken");
    sessionStorage.removeItem("hyrevibeUser");

    navigate("/login");
  };

  return (
    <main className="dashboard-page">
      <aside className="dashboard-sidebar">
        <div>
          <div className="dashboard-brand">
            Hyre<span>Vibe</span>
          </div>

          <nav className="dashboard-nav">
            <a href="#overview" className="active">
              Dashboard
            </a>
            <a href="#applications">Applications</a>
            <a href="#resume">Resume</a>
            <a href="#cover-letters">Cover Letters</a>
            <a href="#settings">Settings</a>
          </nav>
        </div>

        <button type="button" onClick={handleLogout} className="logout-button">
          Log Out
        </button>
      </aside>

      <section className="dashboard-content">
        <header className="dashboard-header">
          <div>
            <p className="dashboard-label">Overview</p>
            <h1>
              Welcome back{user?.firstName ? `, ${user.firstName}` : ""}.
            </h1>
            <p>Here is what is happening with your job search.</p>
          </div>

          <div className="dashboard-user">
            <div className="user-avatar">
              {user?.firstName?.charAt(0) || "U"}
            </div>

            <div>
              <strong>
                {user
                  ? `${user.firstName} ${user.lastName}`
                  : "HyreVibe User"}
              </strong>
              <span>{user?.email || ""}</span>
            </div>
          </div>
        </header>

        <section className="dashboard-stats">
          <article>
            <span>Total Applications</span>
            <strong>0</strong>
            <small>No applications added yet</small>
          </article>

          <article>
            <span>Interviews</span>
            <strong>0</strong>
            <small>No interviews scheduled</small>
          </article>

          <article>
            <span>Offers</span>
            <strong>0</strong>
            <small>Your offers will appear here</small>
          </article>

          <article>
            <span>Rejected</span>
            <strong>0</strong>
            <small>Track every outcome</small>
          </article>
        </section>

        <section className="dashboard-empty-card">
          <div>
            <p className="dashboard-label">Applications</p>
            <h2>Start tracking your opportunities</h2>
            <p>
              Add your first job application to begin monitoring your progress.
            </p>
          </div>

          <button type="button" className="primary-button">
            Add Application
          </button>
        </section>
      </section>
    </main>
  );
}

export default Dashboard;