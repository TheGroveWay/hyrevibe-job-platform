import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProfile } from "../services/profileService";

function formatMonth(monthValue) {
  if (!monthValue) {
    return "";
  }

  const [year, month] = monthValue.split("-");

  const date = new Date(Number(year), Number(month) - 1);

  return date.toLocaleDateString("en-CA", {
    month: "short",
    year: "numeric",
  });
}

function ResumePreview() {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const [message, setMessage] = useState({
    type: "",
    text: "",
  });

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const result = await getProfile();
        setUser(result.user);
      } catch (error) {
        setMessage({
          type: "error",
          text:
            error.response?.data?.message ||
            "Unable to load your resume information.",
        });
      } finally {
        setIsLoading(false);
      }
    };

    loadProfile();
  }, []);

  const handlePrint = () => {
    window.print();
  };

  if (isLoading) {
    return (
      <main className="resume-preview-page">
        <section className="profile-loading">
          <h1>Loading your resume...</h1>
        </section>
      </main>
    );
  }

  if (message.text || !user) {
    return (
      <main className="resume-preview-page">
        <div className="resume-preview-toolbar">
          <Link to="/profile" className="back-link">
            ← Back to profile
          </Link>
        </div>

        <div className="form-message error resume-message">
          {message.text || "Resume information could not be loaded."}
        </div>
      </main>
    );
  }

  const profile = user.profile || {};

  const location = [
    profile.city,
    profile.province,
    profile.country,
  ]
    .filter(Boolean)
    .join(", ");

  const hasLinks =
    profile.linkedinUrl ||
    profile.githubUrl ||
    profile.portfolioUrl;

  return (
    <main className="resume-preview-page">
      <div className="resume-preview-toolbar">
        <div>
          <Link to="/profile" className="back-link">
            ← Back to profile
          </Link>

          <h1>Resume Preview</h1>

          <p>
            Review your information before printing or saving it as a PDF.
          </p>
        </div>

        <button
          type="button"
          className="primary-button borderless-button"
          onClick={handlePrint}
        >
          Print or Save as PDF
        </button>
      </div>

      <article className="resume-document">
        <header className="resume-header">
          <h1>
            {user.firstName} {user.lastName}
          </h1>

          {profile.professionalTitle && (
            <p className="resume-title">
              {profile.professionalTitle}
            </p>
          )}

          <div className="resume-contact-line">
            {profile.phone && <span>{profile.phone}</span>}

            {user.email && <span>{user.email}</span>}

            {location && <span>{location}</span>}
          </div>

          {hasLinks && (
            <div className="resume-links">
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
                  Portfolio
                </a>
              )}
            </div>
          )}
        </header>

        {profile.professionalSummary && (
          <section className="resume-section">
            <h2>Professional Summary</h2>

            <p className="resume-summary">
              {profile.professionalSummary}
            </p>
          </section>
        )}

        {Array.isArray(profile.skills) &&
          profile.skills.length > 0 && (
            <section className="resume-section">
              <h2>Skills</h2>

              <div className="resume-skills">
                {profile.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </section>
          )}

        {Array.isArray(profile.experience) &&
          profile.experience.length > 0 && (
            <section className="resume-section">
              <h2>Work Experience</h2>

              <div className="resume-entry-list">
                {profile.experience.map(
                  (experienceItem, index) => (
                    <article
                      key={
                        experienceItem._id ||
                        `experience-${index}`
                      }
                      className="resume-entry"
                    >
                      <div className="resume-entry-header">
                        <div>
                          <h3>{experienceItem.position}</h3>

                          <p>
                            {experienceItem.company}
                            {experienceItem.location
                              ? ` — ${experienceItem.location}`
                              : ""}
                          </p>
                        </div>

                        <span>
                          {formatMonth(
                            experienceItem.startDate
                          )}

                          {experienceItem.startDate && " – "}

                          {experienceItem.currentRole
                            ? "Present"
                            : formatMonth(
                                experienceItem.endDate
                              )}
                        </span>
                      </div>

                      {experienceItem.description && (
                        <p className="resume-description">
                          {experienceItem.description}
                        </p>
                      )}
                    </article>
                  )
                )}
              </div>
            </section>
          )}

        {Array.isArray(profile.education) &&
          profile.education.length > 0 && (
            <section className="resume-section">
              <h2>Education</h2>

              <div className="resume-entry-list">
                {profile.education.map(
                  (educationItem, index) => (
                    <article
                      key={
                        educationItem._id ||
                        `education-${index}`
                      }
                      className="resume-entry"
                    >
                      <div className="resume-entry-header">
                        <div>
                          <h3>{educationItem.program}</h3>

                          <p>
                            {educationItem.school}
                            {educationItem.location
                              ? ` — ${educationItem.location}`
                              : ""}
                          </p>
                        </div>

                        <span>
                          {formatMonth(
                            educationItem.startDate
                          )}

                          {educationItem.startDate && " – "}

                          {formatMonth(
                            educationItem.endDate
                          )}
                        </span>
                      </div>

                      {educationItem.description && (
                        <p className="resume-description">
                          {educationItem.description}
                        </p>
                      )}
                    </article>
                  )
                )}
              </div>
            </section>
          )}

        {!profile.professionalSummary &&
          (!profile.skills ||
            profile.skills.length === 0) &&
          (!profile.experience ||
            profile.experience.length === 0) &&
          (!profile.education ||
            profile.education.length === 0) && (
            <section className="resume-empty-warning">
              <h2>Your resume profile is incomplete</h2>

              <p>
                Add your summary, skills, experience, and education before
                downloading your resume.
              </p>

              <Link to="/profile">
                Complete your profile
              </Link>
            </section>
          )}
      </article>
    </main>
  );
}

export default ResumePreview;