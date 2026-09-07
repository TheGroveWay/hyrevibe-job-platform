import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import {
  createCoverLetter,
  deleteCoverLetter,
  getCoverLetters,
  updateCoverLetter,
} from "../services/coverLetterService";

import {
  getApplications,
} from "../services/applicationService";

import {
  getProfile,
} from "../services/profileService";

const initialFormData = {
  applicationId: "",
  company: "",
  position: "",
  hiringManager: "",
  jobDescription: "",
  emphasis: "Balanced",
  additionalInstructions: "",
};

function CoverLetters() {
  const [applications, setApplications] =
    useState([]);

  const [coverLetters, setCoverLetters] =
    useState([]);

  const [profileUser, setProfileUser] =
    useState(null);

  const [formData, setFormData] =
    useState(initialFormData);

  const [selectedCoverLetter, setSelectedCoverLetter] =
    useState(null);

  const [editableContent, setEditableContent] =
    useState("");

  const [isLoading, setIsLoading] =
    useState(true);

  const [isGenerating, setIsGenerating] =
    useState(false);

  const [isSaving, setIsSaving] =
    useState(false);

  const [message, setMessage] =
    useState({
      type: "",
      text: "",
    });

  useEffect(() => {
    const loadPageData = async () => {
      try {
        const [
          applicationResult,
          coverLetterResult,
          profileResult,
        ] = await Promise.all([
          getApplications(),
          getCoverLetters(),
          getProfile(),
        ]);

        setApplications(
          applicationResult.applications || []
        );

        setCoverLetters(
          coverLetterResult.coverLetters || []
        );

        setProfileUser(
          profileResult.user || null
        );
      } catch (error) {
        setMessage({
          type: "error",
          text:
            error.response?.data?.message ||
            "Unable to load cover letter data.",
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

  const handleFormChange = (event) => {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));

    clearMessage();
  };

  const handleApplicationChange = (
    event
  ) => {
    const applicationId =
      event.target.value;

    const application =
      applications.find(
        (item) =>
          item._id === applicationId
      );

    if (!application) {
      setFormData((currentData) => ({
        ...currentData,
        applicationId: "",
      }));

      return;
    }

    setFormData((currentData) => ({
      ...currentData,
      applicationId:
        application._id,

      company:
        application.company || "",

      position:
        application.position || "",

      jobDescription:
        currentData.jobDescription || "",
    }));

    clearMessage();
  };

  const handleGenerate = async (
    event
  ) => {
    event.preventDefault();

    try {
      setIsGenerating(true);
      clearMessage();

      const result =
        await createCoverLetter({
          applicationId:
            formData.applicationId || null,

          company:
            formData.company,

          position:
            formData.position,

          hiringManager:
            formData.hiringManager,

          jobDescription:
            formData.jobDescription,

          emphasis:
            formData.emphasis,

          additionalInstructions:
            formData.additionalInstructions,
        });

      const newLetter =
        result.coverLetter;

      setCoverLetters(
        (currentLetters) => [
          newLetter,
          ...currentLetters,
        ]
      );

      setSelectedCoverLetter(
        newLetter
      );

      setEditableContent(
        newLetter.content || ""
      );

      setMessage({
        type: "success",
        text:
          "Cover letter generated successfully.",
      });
    } catch (error) {
      setMessage({
        type: "error",
        text:
          error.response?.data?.message ||
          "Unable to generate cover letter.",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSelectLetter = (
    letter
  ) => {
    setSelectedCoverLetter(letter);

    setEditableContent(
      letter.content || ""
    );

    setFormData({
      applicationId:
        letter.application || "",

      company:
        letter.company || "",

      position:
        letter.position || "",

      hiringManager:
        letter.hiringManager || "",

      jobDescription:
        letter.jobDescription || "",

      emphasis: "Balanced",

      additionalInstructions: "",
    });

    clearMessage();
  };

  const handleNewLetter = () => {
    setSelectedCoverLetter(null);

    setEditableContent("");

    setFormData(initialFormData);

    clearMessage();
  };

  const handleSaveChanges = async () => {
    if (!selectedCoverLetter) {
      return;
    }

    try {
      setIsSaving(true);
      clearMessage();

      const result =
        await updateCoverLetter(
          selectedCoverLetter._id,
          {
            company:
              formData.company,

            position:
              formData.position,

            hiringManager:
              formData.hiringManager,

            jobDescription:
              formData.jobDescription,

            content:
              editableContent,
          }
        );

      const updatedLetter =
        result.coverLetter;

      setSelectedCoverLetter(
        updatedLetter
      );

      setCoverLetters(
        (currentLetters) =>
          currentLetters.map(
            (letter) =>
              letter._id ===
              updatedLetter._id
                ? updatedLetter
                : letter
          )
      );

      setMessage({
        type: "success",
        text:
          "Cover letter saved successfully.",
      });
    } catch (error) {
      setMessage({
        type: "error",
        text:
          error.response?.data?.message ||
          "Unable to save cover letter.",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteLetter = async (
    letterId
  ) => {
    const confirmed =
      window.confirm(
        "Delete this cover letter?"
      );

    if (!confirmed) {
      return;
    }

    try {
      await deleteCoverLetter(
        letterId
      );

      setCoverLetters(
        (currentLetters) =>
          currentLetters.filter(
            (letter) =>
              letter._id !== letterId
          )
      );

      if (
        selectedCoverLetter?._id ===
        letterId
      ) {
        handleNewLetter();
      }

      setMessage({
        type: "success",
        text:
          "Cover letter deleted.",
      });
    } catch (error) {
      setMessage({
        type: "error",
        text:
          error.response?.data?.message ||
          "Unable to delete cover letter.",
      });
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const formattedDate =
    useMemo(() => {
      return new Date().toLocaleDateString(
        "en-CA",
        {
          year: "numeric",
          month: "long",
          day: "numeric",
        }
      );
    }, []);

  const fullName = profileUser
    ? [
        profileUser.firstName,
        profileUser.lastName,
      ]
        .filter(Boolean)
        .join(" ")
    : "";

  const profile =
    profileUser?.profile || {};

  const contactLine = [
    profile.phone,
    profileUser?.email,
    [
      profile.city,
      profile.province,
      profile.country,
    ]
      .filter(Boolean)
      .join(", "),
  ]
    .filter(Boolean)
    .join(" • ");

  const letterContent =
    editableContent ||
    selectedCoverLetter?.content ||
    "";

  const letterParagraphs =
    letterContent
      .split("\n")
      .map((line) => line.trim());

  if (isLoading) {
    return (
      <main className="cover-letter-page">
        <section className="profile-loading">
          <h1>
            Loading cover letters...
          </h1>
        </section>
      </main>
    );
  }

  return (
    <main className="cover-letter-page">
      <header className="cover-letter-page-header no-print">
        <div>
          <Link
            to="/dashboard"
            className="back-link"
          >
            ← Back to dashboard
          </Link>

          <p className="dashboard-label">
            Career documents
          </p>

          <h1>
            Cover Letter Builder
          </h1>

          <p>
            Build a tailored,
            professional cover letter
            based on your profile and the
            job posting.
          </p>
        </div>

        <button
          type="button"
          className="secondary-action-button"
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

      <div className="cover-letter-workspace">
        <aside className="cover-letter-sidebar no-print">
          <section className="cover-letter-panel">
            <h2>
              Generate Letter
            </h2>

            <form
              onSubmit={
                handleGenerate
              }
              className="cover-letter-form"
            >
              <div className="form-group">
                <label>
                  Saved application
                </label>

                <select
                  name="applicationId"
                  value={
                    formData.applicationId
                  }
                  onChange={
                    handleApplicationChange
                  }
                >
                  <option value="">
                    Choose an application
                  </option>

                  {applications.map(
                    (application) => (
                      <option
                        key={
                          application._id
                        }
                        value={
                          application._id
                        }
                      >
                        {
                          application.position
                        }{" "}
                        —{" "}
                        {
                          application.company
                        }
                      </option>
                    )
                  )}
                </select>
              </div>

              <div className="form-group">
                <label>
                  Company
                </label>

                <input
                  type="text"
                  name="company"
                  value={
                    formData.company
                  }
                  onChange={
                    handleFormChange
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label>
                  Position
                </label>

                <input
                  type="text"
                  name="position"
                  value={
                    formData.position
                  }
                  onChange={
                    handleFormChange
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label>
                  Hiring manager
                </label>

                <input
                  type="text"
                  name="hiringManager"
                  value={
                    formData.hiringManager
                  }
                  onChange={
                    handleFormChange
                  }
                  placeholder="Optional"
                />
              </div>

              <div className="form-group">
                <label>
                  Job description
                </label>

                <textarea
                  name="jobDescription"
                  value={
                    formData.jobDescription
                  }
                  onChange={
                    handleFormChange
                  }
                  rows="9"
                  placeholder="Paste the full job posting here..."
                  required
                />
              </div>

              <div className="form-group">
                <label>
                  Emphasize
                </label>

                <select
                  name="emphasis"
                  value={
                    formData.emphasis
                  }
                  onChange={
                    handleFormChange
                  }
                >
                  <option value="Balanced">
                    Balanced
                  </option>

                  <option value="Experience">
                    Work Experience
                  </option>

                  <option value="Projects">
                    Projects
                  </option>

                  <option value="Education">
                    Education
                  </option>
                </select>
              </div>

              <div className="form-group">
                <label>
                  Additional instructions
                </label>

                <textarea
                  name="additionalInstructions"
                  value={
                    formData.additionalInstructions
                  }
                  onChange={
                    handleFormChange
                  }
                  rows="4"
                  placeholder="Optional notes about what you want highlighted."
                />
              </div>

              <button
                type="submit"
                className="auth-submit-button"
                disabled={
                  isGenerating
                }
              >
                {isGenerating
                  ? "Generating..."
                  : "Generate Cover Letter"}
              </button>
            </form>
          </section>

          <section className="cover-letter-panel">
            <div className="saved-letter-heading">
              <h2>
                Saved Letters
              </h2>

              <span>
                {
                  coverLetters.length
                }
              </span>
            </div>

            {coverLetters.length ===
            0 ? (
              <p className="cover-letter-empty">
                No saved cover
                letters yet.
              </p>
            ) : (
              <div className="saved-letter-list">
                {coverLetters.map(
                  (letter) => (
                    <button
                      type="button"
                      key={
                        letter._id
                      }
                      className={`saved-letter-card ${
                        selectedCoverLetter?._id ===
                        letter._id
                          ? "active"
                          : ""
                      }`}
                      onClick={() =>
                        handleSelectLetter(
                          letter
                        )
                      }
                    >
                      <strong>
                        {
                          letter.position
                        }
                      </strong>

                      <span>
                        {
                          letter.company
                        }
                      </span>

                      <small>
                        {new Date(
                          letter.createdAt
                        ).toLocaleDateString(
                          "en-CA"
                        )}
                      </small>
                    </button>
                  )
                )}
              </div>
            )}
          </section>
        </aside>

        <section className="cover-letter-preview-area">
          <div className="cover-letter-preview-toolbar no-print">
            <div>
              <p className="dashboard-label">
                Document preview
              </p>

              <h2>
                Professional Letter
              </h2>
            </div>

            <div className="cover-letter-preview-actions">
              {selectedCoverLetter && (
                <>
                  <button
                    type="button"
                    className="secondary-action-button"
                    onClick={
                      handleSaveChanges
                    }
                    disabled={
                      isSaving
                    }
                  >
                    {isSaving
                      ? "Saving..."
                      : "Save Changes"}
                  </button>

                  <button
                    type="button"
                    className="remove-entry-button"
                    onClick={() =>
                      handleDeleteLetter(
                        selectedCoverLetter._id
                      )
                    }
                  >
                    Delete
                  </button>
                </>
              )}

              <button
                type="button"
                className="auth-submit-button cover-letter-print-button"
                onClick={
                  handlePrint
                }
                disabled={
                  !letterContent
                }
              >
                Print / Save PDF
              </button>
            </div>
          </div>

          <article className="cover-letter-paper">
            {!letterContent ? (
              <div className="cover-letter-placeholder">
                <h2>
                  Your cover letter
                  will appear here.
                </h2>

                <p>
                  Choose an
                  application, paste the
                  job description, and
                  generate a letter.
                </p>
              </div>
            ) : (
              <>
                <header className="cover-letter-document-header">
                  <h1>
                    {fullName}
                  </h1>

                  {profile.professionalTitle && (
                    <p className="cover-letter-title">
                      {
                        profile.professionalTitle
                      }
                    </p>
                  )}

                  {contactLine && (
                    <p className="cover-letter-contact">
                      {
                        contactLine
                      }
                    </p>
                  )}

                  {(profile.linkedinUrl ||
                    profile.portfolioUrl ||
                    profile.githubUrl) && (
                    <div className="cover-letter-links">
                      {profile.linkedinUrl && (
                        <a
                          href={
                            profile.linkedinUrl
                          }
                          target="_blank"
                          rel="noreferrer"
                        >
                          LinkedIn
                        </a>
                      )}

                      {profile.githubUrl && (
                        <a
                          href={
                            profile.githubUrl
                          }
                          target="_blank"
                          rel="noreferrer"
                        >
                          GitHub
                        </a>
                      )}

                      {profile.portfolioUrl && (
                        <a
                          href={
                            profile.portfolioUrl
                          }
                          target="_blank"
                          rel="noreferrer"
                        >
                          Portfolio
                        </a>
                      )}
                    </div>
                  )}
                </header>

                <div className="cover-letter-date">
                  {formattedDate}
                </div>

                <div className="cover-letter-recipient">
                  {formData.hiringManager && (
                    <p>
                      {
                        formData.hiringManager
                      }
                    </p>
                  )}

                  <p>
                    {
                      formData.company
                    }
                  </p>

                  <p>
                    Re:{" "}
                    {
                      formData.position
                    }
                  </p>
                </div>

                <div className="cover-letter-edit-section no-print">
                  <label>
                    Edit generated
                    content
                  </label>

                  <textarea
                    value={
                      editableContent
                    }
                    onChange={(
                      event
                    ) =>
                      setEditableContent(
                        event.target
                          .value
                      )
                    }
                    rows="18"
                  />
                </div>

                <div className="cover-letter-rendered-content">
                  {letterParagraphs.map(
                    (
                      paragraph,
                      index
                    ) =>
                      paragraph ? (
                        <p
                          key={`paragraph-${index}`}
                        >
                          {
                            paragraph
                          }
                        </p>
                      ) : (
                        <div
                          key={`space-${index}`}
                          className="cover-letter-paragraph-space"
                        />
                      )
                  )}
                </div>
              </>
            )}
          </article>
        </section>
      </div>
    </main>
  );
}

export default CoverLetters;