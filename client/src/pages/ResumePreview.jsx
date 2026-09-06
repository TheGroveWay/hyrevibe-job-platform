import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { getProfile } from "../services/profileService";

const defaultVisibility = {
  summary: true,
  skills: true,
  experience: true,
  education: true,
  projects: true,
  certifications: true,
  languages: true,
  awards: true,
};

function ResumePreview() {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const result = await getProfile();
        setUser(result.user);
      } catch (error) {
        setMessage(
          error.response?.data?.message ||
            "Unable to load your resume."
        );
      } finally {
        setIsLoading(false);
      }
    };

    loadProfile();
  }, []);

  const profile = user?.profile || {};

  const visibility = useMemo(
    () => ({
      ...defaultVisibility,
      ...(profile.sectionVisibility || {}),
    }),
    [profile.sectionVisibility]
  );

  const formatMonth = (value) => {
    if (!value) {
      return "";
    }

    const [year, month] = value.split("-");

    if (!year || !month) {
      return value;
    }

    const date = new Date(
      Number(year),
      Number(month) - 1,
      1
    );

    return date.toLocaleDateString("en-CA", {
      month: "short",
      year: "numeric",
    });
  };

  const formatDateRange = (
    startDate,
    endDate,
    current = false,
    expectedGraduation = ""
  ) => {
    const start = formatMonth(startDate);

    let end = "";

    if (current) {
      end = expectedGraduation
        ? `Expected ${formatMonth(expectedGraduation)}`
        : "Present";
    } else {
      end = formatMonth(endDate);
    }

    if (start && end) {
      return `${start} – ${end}`;
    }

    return start || end || "";
  };

  const cleanUrl = (url) => {
    if (!url) {
      return "";
    }

    return url
      .replace(/^https?:\/\//, "")
      .replace(/^www\./, "")
      .replace(/\/$/, "");
  };

  const getLocation = () => {
    return [
      profile.city,
      profile.province,
      profile.country,
    ]
      .filter(Boolean)
      .join(", ");
  };

  const handlePrint = () => {
    window.print();
  };

  if (isLoading) {
    return (
      <main className="resume-preview-page">
        <section className="profile-loading">
          <h1>Loading resume...</h1>
        </section>
      </main>
    );
  }

  if (message) {
    return (
      <main className="resume-preview-page">
        <section className="profile-loading">
          <h1>{message}</h1>

          <Link to="/profile" className="primary-button">
            Return to profile
          </Link>
        </section>
      </main>
    );
  }

  if (!user) {
    return null;
  }

  const fullName = [
    user.firstName,
    user.lastName,
  ]
    .filter(Boolean)
    .join(" ");

  const contactItems = [
    profile.phone,
    user.email,
    getLocation(),
  ].filter(Boolean);

  return (
    <main className="resume-preview-page">
      <header className="resume-preview-toolbar no-print">
        <div>
          <Link to="/dashboard" className="back-link">
            ← Back to dashboard
          </Link>

          <p className="dashboard-label">
            Resume builder
          </p>

          <h1>Resume Preview</h1>

          <p>
            Review your resume before printing or saving
            it as a PDF.
          </p>
        </div>

        <div className="resume-preview-actions">
          <Link
            to="/profile"
            className="secondary-action-button"
          >
            Edit Profile
          </Link>

          <button
            type="button"
            className="auth-submit-button resume-print-button"
            onClick={handlePrint}
          >
            Print or Save as PDF
          </button>
        </div>
      </header>

      <section className="resume-paper">
        <header className="resume-document-header">
          <h1>{fullName}</h1>

          {profile.professionalTitle && (
            <p className="resume-professional-title">
              {profile.professionalTitle}
            </p>
          )}

          {contactItems.length > 0 && (
            <div className="resume-contact-line">
              {contactItems.map((item, index) => (
                <span key={item}>
                  {index > 0 && (
                    <span className="resume-contact-separator">
                      •
                    </span>
                  )}
                  {item}
                </span>
              ))}
            </div>
          )}

          {(profile.linkedinUrl ||
            profile.githubUrl ||
            profile.portfolioUrl) && (
            <div className="resume-link-line">
              {profile.linkedinUrl && (
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                </a>
              )}

              {profile.githubUrl && (
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>
              )}

              {profile.portfolioUrl && (
                <a
                  href={profile.portfolioUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Portfolio:{" "}
                  {cleanUrl(profile.portfolioUrl)}
                </a>
              )}
            </div>
          )}
        </header>

        {visibility.summary &&
          profile.professionalSummary && (
            <section className="resume-section">
              <h2>Professional Summary</h2>

              <p className="resume-summary-text">
                {profile.professionalSummary}
              </p>
            </section>
          )}

        {visibility.skills &&
          Array.isArray(profile.skills) &&
          profile.skills.length > 0 && (
            <section className="resume-section">
              <h2>Technical Skills</h2>

              <div className="resume-skills-line">
                {profile.skills.join(" • ")}
              </div>
            </section>
          )}

        {visibility.experience &&
          Array.isArray(profile.experience) &&
          profile.experience.length > 0 && (
            <section className="resume-section">
              <h2>Professional Experience</h2>

              <div className="resume-entry-list">
                {profile.experience.map(
                  (experience, index) => {
                    const dateRange =
                      formatDateRange(
                        experience.startDate,
                        experience.endDate,
                        experience.currentRole
                      );

                    return (
                      <article
                        key={
                          experience._id ||
                          `experience-${index}`
                        }
                        className="resume-entry"
                      >
                        <div className="resume-entry-header">
                          <div>
                            <h3>
                              {experience.position}
                            </h3>

                            <p className="resume-entry-organization">
                              {experience.company}
                              {experience.location &&
                                ` | ${experience.location}`}
                            </p>
                          </div>

                          {dateRange && (
                            <span className="resume-entry-date">
                              {dateRange}
                            </span>
                          )}
                        </div>

                        {Array.isArray(
                          experience.bullets
                        ) &&
                        experience.bullets.length >
                          0 ? (
                          <ul className="resume-bullet-list-preview">
                            {experience.bullets.map(
                              (bullet, bulletIndex) => (
                                <li
                                  key={`experience-${index}-bullet-${bulletIndex}`}
                                >
                                  {bullet}
                                </li>
                              )
                            )}
                          </ul>
                        ) : (
                          experience.description && (
                            <p className="resume-entry-description">
                              {
                                experience.description
                              }
                            </p>
                          )
                        )}
                      </article>
                    );
                  }
                )}
              </div>
            </section>
          )}

        {visibility.projects &&
          Array.isArray(profile.projects) &&
          profile.projects.length > 0 && (
            <section className="resume-section">
              <h2>Projects</h2>

              <div className="resume-entry-list">
                {profile.projects.map(
                  (project, index) => {
                    const dateRange =
                      formatDateRange(
                        project.startDate,
                        project.endDate
                      );

                    return (
                      <article
                        key={
                          project._id ||
                          `project-${index}`
                        }
                        className="resume-entry"
                      >
                        <div className="resume-entry-header">
                          <div>
                            <h3>
                              {project.name}
                              {project.role &&
                                ` — ${project.role}`}
                            </h3>

                            {Array.isArray(
                              project.technologies
                            ) &&
                              project.technologies
                                .length > 0 && (
                                <p className="resume-project-tech">
                                  {project.technologies.join(
                                    " • "
                                  )}
                                </p>
                              )}
                          </div>

                          {dateRange && (
                            <span className="resume-entry-date">
                              {dateRange}
                            </span>
                          )}
                        </div>

                        {Array.isArray(
                          project.bullets
                        ) &&
                        project.bullets.length > 0 ? (
                          <ul className="resume-bullet-list-preview">
                            {project.bullets.map(
                              (bullet, bulletIndex) => (
                                <li
                                  key={`project-${index}-bullet-${bulletIndex}`}
                                >
                                  {bullet}
                                </li>
                              )
                            )}
                          </ul>
                        ) : (
                          project.description && (
                            <p className="resume-entry-description">
                              {project.description}
                            </p>
                          )
                        )}

                        {(project.projectUrl ||
                          project.githubUrl) && (
                          <div className="resume-project-links">
                            {project.projectUrl && (
                              <a
                                href={
                                  project.projectUrl
                                }
                                target="_blank"
                                rel="noreferrer"
                              >
                                Project
                              </a>
                            )}

                            {project.githubUrl && (
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noreferrer"
                              >
                                GitHub
                              </a>
                            )}
                          </div>
                        )}
                      </article>
                    );
                  }
                )}
              </div>
            </section>
          )}

        {visibility.education &&
          Array.isArray(profile.education) &&
          profile.education.length > 0 && (
            <section className="resume-section">
              <h2>Education</h2>

              <div className="resume-entry-list">
                {profile.education.map(
                  (education, index) => {
                    const dateRange =
                      formatDateRange(
                        education.startDate,
                        education.endDate,
                        education.currentlyStudying,
                        education.expectedGraduation
                      );

                    return (
                      <article
                        key={
                          education._id ||
                          `education-${index}`
                        }
                        className="resume-entry"
                      >
                        <div className="resume-entry-header">
                          <div>
                            <h3>
                              {education.credential
                                ? `${education.credential}, ${education.program}`
                                : education.program}
                            </h3>

                            <p className="resume-entry-organization">
                              {education.school}
                              {education.location &&
                                ` | ${education.location}`}
                            </p>
                          </div>

                          {dateRange && (
                            <span className="resume-entry-date">
                              {dateRange}
                            </span>
                          )}
                        </div>

                        {(education.gpa ||
                          education.honours) && (
                          <p className="resume-education-extra">
                            {education.gpa &&
                              `GPA: ${education.gpa}`}
                            {education.gpa &&
                              education.honours &&
                              " | "}
                            {education.honours}
                          </p>
                        )}

                        {Array.isArray(
                          education.relevantCoursework
                        ) &&
                          education.relevantCoursework
                            .length > 0 && (
                            <p className="resume-coursework">
                              <strong>
                                Relevant Coursework:
                              </strong>{" "}
                              {education.relevantCoursework.join(
                                ", "
                              )}
                            </p>
                          )}

                        {education.description && (
                          <p className="resume-entry-description">
                            {education.description}
                          </p>
                        )}
                      </article>
                    );
                  }
                )}
              </div>
            </section>
          )}

        {visibility.certifications &&
          Array.isArray(profile.certifications) &&
          profile.certifications.length > 0 && (
            <section className="resume-section">
              <h2>Certifications</h2>

              <div className="resume-simple-list">
                {profile.certifications.map(
                  (certification, index) => (
                    <article
                      key={
                        certification._id ||
                        `certification-${index}`
                      }
                      className="resume-simple-entry"
                    >
                      <div>
                        <strong>
                          {certification.name}
                        </strong>

                        {certification.issuingOrganization && (
                          <span>
                            {" "}
                            —{" "}
                            {
                              certification.issuingOrganization
                            }
                          </span>
                        )}

                        {certification.credentialId && (
                          <span className="resume-inline-detail">
                            Credential ID:{" "}
                            {
                              certification.credentialId
                            }
                          </span>
                        )}
                      </div>

                      {certification.issueDate && (
                        <span className="resume-entry-date">
                          {formatMonth(
                            certification.issueDate
                          )}
                        </span>
                      )}
                    </article>
                  )
                )}
              </div>
            </section>
          )}

        {visibility.languages &&
          Array.isArray(profile.languages) &&
          profile.languages.length > 0 && (
            <section className="resume-section">
              <h2>Languages</h2>

              <div className="resume-skills-line">
                {profile.languages
                  .map(
                    (language) =>
                      `${language.name} (${language.proficiency})`
                  )
                  .join(" • ")}
              </div>
            </section>
          )}

        {visibility.awards &&
          Array.isArray(profile.awards) &&
          profile.awards.length > 0 && (
            <section className="resume-section">
              <h2>Awards & Achievements</h2>

              <div className="resume-simple-list">
                {profile.awards.map(
                  (award, index) => (
                    <article
                      key={
                        award._id ||
                        `award-${index}`
                      }
                      className="resume-simple-entry resume-award-entry"
                    >
                      <div>
                        <strong>{award.name}</strong>

                        {award.issuer && (
                          <span>
                            {" "}
                            — {award.issuer}
                          </span>
                        )}

                        {award.description && (
                          <p className="resume-entry-description">
                            {award.description}
                          </p>
                        )}
                      </div>

                      {award.date && (
                        <span className="resume-entry-date">
                          {formatMonth(award.date)}
                        </span>
                      )}
                    </article>
                  )
                )}
              </div>
            </section>
          )}
      </section>
    </main>
  );
}

export default ResumePreview;