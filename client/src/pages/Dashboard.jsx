import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getApplications } from "../services/applicationService";

function Dashboard() {
  const navigate = useNavigate();

  const [applications, setApplications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const storedUser =
    localStorage.getItem("hyrevibeUser") ||
    sessionStorage.getItem("hyrevibeUser");

  const user = storedUser ? JSON.parse(storedUser) : null;

  useEffect(() => {
    const loadApplications = async () => {
      try {
        const result = await getApplications();
        setApplications(result.applications);
      } catch (error) {
        console.error("Unable to load dashboard applications:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadApplications();
  }, []);

  const stats = useMemo(() => {
    return {
      total: applications.length,
      interviews: applications.filter(
        (application) => application.status === "Interview"
      ).length,
      offers: applications.filter(
        (application) => application.status === "Offer"
      ).length,
      rejected: applications.filter(
        (application) => application.status === "Rejected"
      ).length,
    };
  }, [applications]);

  const recentApplications = applications.slice(0, 3);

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
            <Link to="/dashboard" className="active">
              Dashboard
            </Link>

            <Link to="/applications">Applications</Link>
            <Link to="/profile">Resume Profile</Link>
            <Link to="/resume">Resume Preview</Link>
            <Link to="/cover-letters">Cover Letters</Link>
            <a href="#settings">Settings</a>
          </nav>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="logout-button"
        >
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
            <strong>{isLoading ? "..." : stats.total}</strong>
            <small>All tracked opportunities</small>
          </article>

          <article>
            <span>Interviews</span>
            <strong>{isLoading ? "..." : stats.interviews}</strong>
            <small>Applications in interview stage</small>
          </article>

          <article>
            <span>Offers</span>
            <strong>{isLoading ? "..." : stats.offers}</strong>
            <small>Offers received</small>
          </article>

          <article>
            <span>Rejected</span>
            <strong>{isLoading ? "..." : stats.rejected}</strong>
            <small>Applications marked rejected</small>
          </article>
        </section>

        {recentApplications.length === 0 ? (
          <section className="dashboard-empty-card">
            <div>
              <p className="dashboard-label">Applications</p>
              <h2>Start tracking your opportunities</h2>
              <p>
                Add your first job application to begin monitoring your
                progress.
              </p>
            </div>

            <Link to="/applications" className="primary-button">
              Add Application
            </Link>
          </section>
        ) : (
          <section className="dashboard-recent-card">
            <div className="dashboard-section-heading">
              <div>
                <p className="dashboard-label">Recent applications</p>
                <h2>Your latest opportunities</h2>
              </div>

              <Link to="/applications">View all</Link>
            </div>

            <div className="dashboard-recent-list">
              {recentApplications.map((application) => (
                <article key={application._id}>
                  <div>
                    <strong>{application.position}</strong>
                    <span>{application.company}</span>
                  </div>

                  <span className="dashboard-status">
                    {application.status}
                  </span>
                </article>
              ))}
            </div>
          </section>
        )}
      </section>
    </main>
  );
}

export default Dashboard;