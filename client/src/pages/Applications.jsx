import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ApplicationForm from "../components/ApplicationForm";
import { getApplications } from "../services/applicationService";

function Applications() {
  const [showForm, setShowForm] = useState(false);
  const [applications, setApplications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [message, setMessage] = useState("");

  const loadApplications = async () => {
    try {
      setIsLoading(true);

      const result = await getApplications();

      setApplications(result.applications);
      setMessage("");
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Unable to load applications."
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadApplications();
  }, []);

  const handleApplicationCreated = (application) => {
    setApplications((currentApplications) => [
      application,
      ...currentApplications,
    ]);

    setShowForm(false);
  };

  return (
    <main className="applications-page">
      <header className="applications-page-header">
        <div>
          <Link to="/dashboard" className="back-link">
            ← Back to dashboard
          </Link>

          <p className="dashboard-label">Applications</p>
          <h1>Manage your opportunities</h1>
          <p>
            Add and organize every role you are interested in.
          </p>
        </div>

        <button
          type="button"
          className="primary-button borderless-button"
          onClick={() => setShowForm(true)}
        >
          Add Application
        </button>
      </header>

      {showForm && (
        <ApplicationForm
          onApplicationCreated={handleApplicationCreated}
          onCancel={() => setShowForm(false)}
        />
      )}

      {message && (
        <div className="form-message error applications-message">
          {message}
        </div>
      )}

      {isLoading ? (
        <section className="applications-empty-state">
          <h2>Loading applications...</h2>
        </section>
      ) : applications.length === 0 ? (
        <section className="applications-empty-state">
          <h2>No applications yet</h2>
          <p>Add your first opportunity to begin tracking your job search.</p>

          <button
            type="button"
            className="primary-button borderless-button"
            onClick={() => setShowForm(true)}
          >
            Add Application
          </button>
        </section>
      ) : (
        <section className="applications-list">
          {applications.map((application) => (
            <article
              key={application._id}
              className="application-list-card"
            >
              <div>
                <p className="dashboard-label">
                  {application.status}
                </p>

                <h2>{application.position}</h2>
                <p className="application-company">
                  {application.company}
                </p>

                {application.location && (
                  <p className="application-detail">
                    {application.location}
                  </p>
                )}
              </div>

              <div className="application-card-meta">
                {application.dateApplied && (
                  <span>
                    Applied{" "}
                    {new Date(
                      application.dateApplied
                    ).toLocaleDateString()}
                  </span>
                )}

                {application.jobUrl && (
                  <a
                    href={application.jobUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View posting
                  </a>
                )}
              </div>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}

export default Applications;