import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getApplications } from "../services/applicationService";
import {
  createCoverLetter,
  deleteCoverLetter,
  getCoverLetters,
  updateCoverLetter,
} from "../services/coverLetterService";

const initialFormData = {
  applicationId: "",
  company: "",
  position: "",
  hiringManager: "",
  jobDescription: "",
};

function CoverLetters() {
  const [applications, setApplications] = useState([]);
  const [coverLetters, setCoverLetters] = useState([]);
  const [selectedLetter, setSelectedLetter] = useState(null);
  const [formData, setFormData] = useState(initialFormData);
  const [editableContent, setEditableContent] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const [message, setMessage] = useState({
    type: "",
    text: "",
  });

  useEffect(() => {
    const loadPageData = async () => {
      try {
        const [applicationResult, coverLetterResult] =
          await Promise.all([
            getApplications(),
            getCoverLetters(),
          ]);

        setApplications(applicationResult.applications || []);
        setCoverLetters(coverLetterResult.coverLetters || []);
      } catch (error) {
        setMessage({
          type: "error",
          text:
            error.response?.data?.message ||
            "Unable to load cover-letter information.",
        });
      } finally {
        setIsLoading(false);
      }
    };

    loadPageData();
  }, []);

  const clearMessage = () => {
    if (message.text) {
      setMessage({
        type: "",
        text: "",
      });
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));

    clearMessage();
  };

  const handleApplicationSelection = (event) => {
    const applicationId = event.target.value;

    const application = applications.find(
      (currentApplication) =>
        currentApplication._id === applicationId
    );

    setFormData((currentData) => ({
      ...currentData,
      applicationId,
      company: application?.company || "",
      position: application?.position || "",
    }));

    clearMessage();
  };

  const handleGenerate = async (event) => {
    event.preventDefault();

    try {
      setIsGenerating(true);

      const payload = {
        applicationId: formData.applicationId || undefined,
        company: formData.company,
        position: formData.position,
        hiringManager: formData.hiringManager,
        jobDescription: formData.jobDescription,
      };

      const result = await createCoverLetter(payload);

      setCoverLetters((currentLetters) => [
        result.coverLetter,
        ...currentLetters,
      ]);

      setSelectedLetter(result.coverLetter);
      setEditableContent(result.coverLetter.content);

      setMessage({
        type: "success",
        text: result.message,
      });
    } catch (error) {
      setMessage({
        type: "error",
        text:
          error.response?.data?.message ||
          "Unable to generate the cover letter.",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSelectLetter = (coverLetter) => {
    setSelectedLetter(coverLetter);
    setEditableContent(coverLetter.content);

    setFormData({
      applicationId: coverLetter.application || "",
      company: coverLetter.company || "",
      position: coverLetter.position || "",
      hiringManager: coverLetter.hiringManager || "",
      jobDescription: coverLetter.jobDescription || "",
    });

    setMessage({
      type: "",
      text: "",
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleSaveChanges = async () => {
    if (!selectedLetter) {
      return;
    }

    try {
      setIsSaving(true);

      const result = await updateCoverLetter(
        selectedLetter._id,
        {
          company: formData.company,
          position: formData.position,
          hiringManager: formData.hiringManager,
          jobDescription: formData.jobDescription,
          content: editableContent,
        }
      );

      setSelectedLetter(result.coverLetter);

      setCoverLetters((currentLetters) =>
        currentLetters.map((coverLetter) =>
          coverLetter._id === result.coverLetter._id
            ? result.coverLetter
            : coverLetter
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
          "Unable to save the cover letter.",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (coverLetter) => {
    const confirmed = window.confirm(
      `Delete the cover letter for ${coverLetter.position} at ${coverLetter.company}?`
    );

    if (!confirmed) {
      return;
    }

    try {
      const result = await deleteCoverLetter(coverLetter._id);

      setCoverLetters((currentLetters) =>
        currentLetters.filter(
          (currentLetter) =>
            currentLetter._id !== coverLetter._id
        )
      );

      if (selectedLetter?._id === coverLetter._id) {
        setSelectedLetter(null);
        setEditableContent("");
        setFormData(initialFormData);
      }

      setMessage({
        type: "success",
        text: result.message,
      });
    } catch (error) {
      setMessage({
        type: "error",
        text:
          error.response?.data?.message ||
          "Unable to delete the cover letter.",
      });
    }
  };

  const handleNewLetter = () => {
    setSelectedLetter(null);
    setEditableContent("");
    setFormData(initialFormData);
    setMessage({
      type: "",
      text: "",
    });
  };

  const handlePrint = () => {
    window.print();
  };

  if (isLoading) {
    return (
      <main className="cover-letters-page">
        <section className="profile-loading">
          <h1>Loading cover letters...</h1>
        </section>
      </main>
    );
  }

  return (
    <main className="cover-letters-page">
      <header className="cover-letters-header no-print">
        <div>
          <Link to="/dashboard" className="back-link">
            ← Back to dashboard
          </Link>

          <p className="dashboard-label">
            Application documents
          </p>

          <h1>Cover Letter Generator</h1>

          <p>
            Create a tailored cover-letter draft using your saved
            profile and job applications.
          </p>
        </div>

        <button
          type="button"
          className="primary-button borderless-button"
          onClick={handleNewLetter}
        >
          New Cover Letter
        </button>
      </header>

      {message.text && (
        <div
          className={`form-message ${message.type} cover-letter-message no-print`}
        >
          {message.text}
        </div>
      )}

      <div className="cover-letter-layout">
        <aside className="cover-letter-sidebar no-print">
          <div className="cover-letter-sidebar-heading">
            <p className="dashboard-label">Saved letters</p>
            <h2>Your cover letters</h2>
          </div>

          {coverLetters.length === 0 ? (
            <div className="cover-letter-empty-list">
              <p>No saved cover letters yet.</p>
            </div>
          ) : (
            <div className="cover-letter-list">
              {coverLetters.map((coverLetter) => (
                <article
                  key={coverLetter._id}
                  className={`cover-letter-list-item ${
                    selectedLetter?._id === coverLetter._id
                      ? "active"
                      : ""
                  }`}
                >
                  <button
                    type="button"
                    className="cover-letter-select-button"
                    onClick={() =>
                      handleSelectLetter(coverLetter)
                    }
                  >
                    <strong>{coverLetter.position}</strong>
                    <span>{coverLetter.company}</span>
                    <small>
                      {new Date(
                        coverLetter.updatedAt ||
                          coverLetter.createdAt
                      ).toLocaleDateString()}
                    </small>
                  </button>

                  <button
                    type="button"
                    className="cover-letter-delete-button"
                    onClick={() => handleDelete(coverLetter)}
                  >
                    Delete
                  </button>
                </article>
              ))}
            </div>
          )}
        </aside>

        <section className="cover-letter-workspace">
          <form
            className="cover-letter-generator-card no-print"
            onSubmit={handleGenerate}
          >
            <div className="cover-letter-section-heading">
              <div>
                <p className="dashboard-label">
                  Letter details
                </p>

                <h2>
                  {selectedLetter
                    ? "Edit cover letter"
                    : "Generate a new cover letter"}
                </h2>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="cover-application">
                Select a saved application
              </label>

              <select
                id="cover-application"
                name="applicationId"
                value={formData.applicationId}
                onChange={handleApplicationSelection}
              >
                <option value="">
                  Enter company and position manually
                </option>

                {applications.map((application) => (
                  <option
                    key={application._id}
                    value={application._id}
                  >
                    {application.position} — {application.company}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="cover-company">
                  Company
                </label>

                <input
                  type="text"
                  id="cover-company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Company name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="cover-position">
                  Position
                </label>

                <input
                  type="text"
                  id="cover-position"
                  name="position"
                  value={formData.position}
                  onChange={handleChange}
                  placeholder="Job position"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="hiring-manager">
                Hiring manager
              </label>

              <input
                type="text"
                id="hiring-manager"
                name="hiringManager"
                value={formData.hiringManager}
                onChange={handleChange}
                placeholder="Example: Ms. Johnson"
              />
            </div>

            <div className="form-group">
              <label htmlFor="job-description">
                Job description
              </label>

              <textarea
                id="job-description"
                name="jobDescription"
                value={formData.jobDescription}
                onChange={handleChange}
                placeholder="Paste the job posting or key requirements here."
                rows="8"
                maxLength="10000"
              />
            </div>

            {!selectedLetter && (
              <button
                type="submit"
                className="auth-submit-button cover-letter-generate-button"
                disabled={isGenerating}
              >
                {isGenerating
                  ? "Generating..."
                  : "Generate Cover Letter"}
              </button>
            )}
          </form>

          {selectedLetter ? (
            <section className="cover-letter-editor-card">
              <div className="cover-letter-editor-toolbar no-print">
                <div>
                  <p className="dashboard-label">
                    Letter preview
                  </p>

                  <h2>
                    {selectedLetter.position} at{" "}
                    {selectedLetter.company}
                  </h2>
                </div>

                <div className="cover-letter-editor-actions">
                  <button
                    type="button"
                    className="secondary-action-button"
                    onClick={handlePrint}
                  >
                    Print or Save as PDF
                  </button>

                  <button
                    type="button"
                    className="auth-submit-button cover-letter-save-button"
                    onClick={handleSaveChanges}
                    disabled={isSaving}
                  >
                    {isSaving ? "Saving..." : "Save Changes"}
                  </button>
                </div>
              </div>

              <div className="cover-letter-print-document">
                <textarea
                  className="cover-letter-content-editor"
                  value={editableContent}
                  onChange={(event) =>
                    setEditableContent(event.target.value)
                  }
                  aria-label="Cover letter content"
                />

                <div className="cover-letter-print-content">
                  {editableContent}
                </div>
              </div>
            </section>
          ) : (
            <section className="cover-letter-preview-empty no-print">
              <h2>Your generated letter will appear here</h2>

              <p>
                Choose an application or enter job information, then
                generate your first cover letter.
              </p>
            </section>
          )}
        </section>
      </div>
    </main>
  );
}

export default CoverLetters;