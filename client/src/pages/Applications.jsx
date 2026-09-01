import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import ApplicationForm from "../components/ApplicationForm";
import {
  deleteApplication,
  getApplications,
} from "../services/applicationService";

function Applications() {
  const [showForm, setShowForm] = useState(false);
  const [applicationToEdit, setApplicationToEdit] = useState(null);
  const [applications, setApplications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [message, setMessage] = useState({
    type: "",
    text: "",
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const loadApplications = async () => {
    try {
      setIsLoading(true);

      const result = await getApplications();

      setApplications(result.applications);
      setMessage({
        type: "",
        text: "",
      });
    } catch (error) {
      setMessage({
        type: "error",
        text:
          error.response?.data?.message ||
          "Unable to load applications.",
      });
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

    setMessage({
      type: "success",
      text: "Application added successfully.",
    });
  };

  const handleApplicationUpdated = (updatedApplication) => {
    setApplications((currentApplications) =>
      currentApplications.map((application) =>
        application._id === updatedApplication._id
          ? updatedApplication
          : application
      )
    );

    setApplicationToEdit(null);
    setShowForm(false);

    setMessage({
      type: "success",
      text: "Application updated successfully.",
    });
  };

  const handleEdit = (application) => {
    setApplicationToEdit(application);
    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = async (application) => {
    const confirmed = window.confirm(
      `Delete your ${application.position} application at ${application.company}?`
    );

    if (!confirmed) {
      return;
    }

    try {
      const result = await deleteApplication(application._id);

      setApplications((currentApplications) =>
        currentApplications.filter(
          (currentApplication) =>
            currentApplication._id !== application._id
        )
      );

      setMessage({
        type: "success",
        text: result.message,
      });
    } catch (error) {
      setMessage({
        type: "error",
        text:
          error.response?.data?.message ||
          "Unable to delete the application.",
      });
    }
  };

  const filteredApplications = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return applications.filter((application) => {
      const matchesSearch =
        !normalizedSearch ||
        application.company.toLowerCase().includes(normalizedSearch) ||
        application.position.toLowerCase().includes(normalizedSearch) ||
        application.location
          ?.toLowerCase()
          .includes(normalizedSearch);

      const matchesStatus =
        statusFilter === "All" ||
        application.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [applications, searchTerm, statusFilter]);

  const closeForm = () => {
    setShowForm(false);
    setApplicationToEdit(null);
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
          <p>Add, update, and organize every role you are pursuing.</p>
        </div>

        <button
          type="button"
          className="primary-button borderless-button"
          onClick={() => {
            setApplicationToEdit(null);
            setShowForm(true);
          }}
        >
          Add Application
        </button>
      </header>

      {showForm && (
        <ApplicationForm
          applicationToEdit={applicationToEdit}
          onApplicationCreated={handleApplicationCreated}
          onApplicationUpdated={handleApplicationUpdated}
          onCancel={closeForm}
        />
      )}

      {message.text && (
        <div
          className={`form-message ${message.type} applications-message`}
        >
          {message.text}
        </div>
      )}

      {!isLoading && applications.length > 0 && (
        <section className="application-toolbar">
          <div className="form-group">
            <label htmlFor="application-search">
              Search applications
            </label>

            <input
              type="search"
              id="application-search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search company, position, or location"
            />
          </div>

          <div className="form-group">
            <label htmlFor="status-filter">Filter by status</label>

            <select
              id="status-filter"
              value={statusFilter}
              onChange={(event) =>
                setStatusFilter(event.target.value)
              }
            >
              <option value="All">All statuses</option>
              <option value="Interested">Interested</option>
              <option value="Applied">Applied</option>
              <option value="Interview">Interview</option>
              <option value="Offer">Offer</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </section>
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
      ) : filteredApplications.length === 0 ? (
        <section className="applications-empty-state">
          <h2>No matching applications</h2>
          <p>Try changing your search term or status filter.</p>
        </section>
      ) : (
        <section className="applications-list">
          {filteredApplications.map((application) => (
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

                {application.notes && (
                  <p className="application-notes">
                    {application.notes}
                  </p>
                )}
              </div>

              <div className="application-card-side">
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

                <div className="application-card-actions">
                  <button
                    type="button"
                    className="edit-application-button"
                    onClick={() => handleEdit(application)}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    className="delete-application-button"
                    onClick={() => handleDelete(application)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}

export default Applications;