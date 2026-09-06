import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  getProfile,
  updateProfile,
} from "../services/profileService";

const emptyExperience = {
  company: "",
  position: "",
  location: "",
  startDate: "",
  endDate: "",
  currentRole: false,
  description: "",
  bullets: [],
};

const emptyEducation = {
  school: "",
  program: "",
  credential: "",
  location: "",
  startDate: "",
  endDate: "",
  currentlyStudying: false,
  expectedGraduation: "",
  gpa: "",
  honours: "",
  relevantCoursework: [],
  description: "",
};

const emptyProject = {
  name: "",
  role: "",
  description: "",
  bullets: [],
  technologiesText: "",
  projectUrl: "",
  githubUrl: "",
  startDate: "",
  endDate: "",
};

const initialFormData = {
  firstName: "",
  lastName: "",
  phone: "",
  city: "",
  province: "",
  country: "",
  linkedinUrl: "",
  portfolioUrl: "",
  githubUrl: "",
  professionalTitle: "",
  professionalSummary: "",
  skillsText: "",
  experience: [],
  education: [],
  projects: [],
};

function Profile() {
  const [formData, setFormData] = useState(initialFormData);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [message, setMessage] = useState({
    type: "",
    text: "",
  });

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const result = await getProfile();
        const user = result.user;
        const profile = user.profile || {};

        setFormData({
          firstName: user.firstName || "",
          lastName: user.lastName || "",
          phone: profile.phone || "",
          city: profile.city || "",
          province: profile.province || "",
          country: profile.country || "",
          linkedinUrl: profile.linkedinUrl || "",
          portfolioUrl: profile.portfolioUrl || "",
          githubUrl: profile.githubUrl || "",
          professionalTitle: profile.professionalTitle || "",
          professionalSummary:
            profile.professionalSummary || "",
          skillsText: Array.isArray(profile.skills)
            ? profile.skills.join(", ")
            : "",

          experience: Array.isArray(profile.experience)
            ? profile.experience.map((item) => ({
                ...item,
                bullets: Array.isArray(item.bullets)
                  ? item.bullets
                  : [],
              }))
            : [],

          education: Array.isArray(profile.education)
            ? profile.education
            : [],

          projects: Array.isArray(profile.projects)
            ? profile.projects.map((item) => ({
                ...item,
                bullets: Array.isArray(item.bullets)
                  ? item.bullets
                  : [],
                technologiesText: Array.isArray(
                  item.technologies
                )
                  ? item.technologies.join(", ")
                  : "",
              }))
            : [],
        });
      } catch (error) {
        setMessage({
          type: "error",
          text:
            error.response?.data?.message ||
            "Unable to load your profile.",
        });
      } finally {
        setIsLoading(false);
      }
    };

    loadProfile();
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

  const handleExperienceChange = (index, event) => {
    const { name, value, type, checked } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      experience: currentData.experience.map(
        (experienceItem, itemIndex) =>
          itemIndex === index
            ? {
                ...experienceItem,
                [name]:
                  type === "checkbox" ? checked : value,
              }
            : experienceItem
      ),
    }));

    clearMessage();
  };

  const addExperience = () => {
    setFormData((currentData) => ({
      ...currentData,
      experience: [
        ...currentData.experience,
        {
          ...emptyExperience,
          bullets: [],
        },
      ],
    }));
  };

  const removeExperience = (index) => {
    setFormData((currentData) => ({
      ...currentData,
      experience: currentData.experience.filter(
        (_, itemIndex) => itemIndex !== index
      ),
    }));
  };

  const addExperienceBullet = (experienceIndex) => {
    setFormData((currentData) => ({
      ...currentData,
      experience: currentData.experience.map(
        (experienceItem, index) =>
          index === experienceIndex
            ? {
                ...experienceItem,
                bullets: [
                  ...(experienceItem.bullets || []),
                  "",
                ],
              }
            : experienceItem
      ),
    }));
  };

  const handleExperienceBulletChange = (
    experienceIndex,
    bulletIndex,
    value
  ) => {
    setFormData((currentData) => ({
      ...currentData,
      experience: currentData.experience.map(
        (experienceItem, index) =>
          index === experienceIndex
            ? {
                ...experienceItem,
                bullets: experienceItem.bullets.map(
                  (bullet, currentBulletIndex) =>
                    currentBulletIndex === bulletIndex
                      ? value
                      : bullet
                ),
              }
            : experienceItem
      ),
    }));

    clearMessage();
  };

  const removeExperienceBullet = (
    experienceIndex,
    bulletIndex
  ) => {
    setFormData((currentData) => ({
      ...currentData,
      experience: currentData.experience.map(
        (experienceItem, index) =>
          index === experienceIndex
            ? {
                ...experienceItem,
                bullets: experienceItem.bullets.filter(
                  (_, currentBulletIndex) =>
                    currentBulletIndex !== bulletIndex
                ),
              }
            : experienceItem
      ),
    }));
  };

  const handleEducationChange = (index, event) => {
    const { name, value, type, checked } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      education: currentData.education.map(
        (educationItem, itemIndex) =>
          itemIndex === index
            ? {
                ...educationItem,
                [name]:
                  type === "checkbox" ? checked : value,
              }
            : educationItem
      ),
    }));

    clearMessage();
  };

  const addEducation = () => {
    setFormData((currentData) => ({
      ...currentData,
      education: [
        ...currentData.education,
        {
          ...emptyEducation,
          relevantCoursework: [],
        },
      ],
    }));
  };

  const removeEducation = (index) => {
    setFormData((currentData) => ({
      ...currentData,
      education: currentData.education.filter(
        (_, itemIndex) => itemIndex !== index
      ),
    }));
  };

  const handleProjectChange = (index, event) => {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      projects: currentData.projects.map(
        (projectItem, itemIndex) =>
          itemIndex === index
            ? {
                ...projectItem,
                [name]: value,
              }
            : projectItem
      ),
    }));

    clearMessage();
  };

  const addProject = () => {
    setFormData((currentData) => ({
      ...currentData,
      projects: [
        ...currentData.projects,
        {
          ...emptyProject,
          bullets: [],
        },
      ],
    }));
  };

  const removeProject = (index) => {
    setFormData((currentData) => ({
      ...currentData,
      projects: currentData.projects.filter(
        (_, itemIndex) => itemIndex !== index
      ),
    }));
  };

  const addProjectBullet = (projectIndex) => {
    setFormData((currentData) => ({
      ...currentData,
      projects: currentData.projects.map(
        (projectItem, index) =>
          index === projectIndex
            ? {
                ...projectItem,
                bullets: [
                  ...(projectItem.bullets || []),
                  "",
                ],
              }
            : projectItem
      ),
    }));
  };

  const handleProjectBulletChange = (
    projectIndex,
    bulletIndex,
    value
  ) => {
    setFormData((currentData) => ({
      ...currentData,
      projects: currentData.projects.map(
        (projectItem, index) =>
          index === projectIndex
            ? {
                ...projectItem,
                bullets: projectItem.bullets.map(
                  (bullet, currentBulletIndex) =>
                    currentBulletIndex === bulletIndex
                      ? value
                      : bullet
                ),
              }
            : projectItem
      ),
    }));

    clearMessage();
  };

  const removeProjectBullet = (
    projectIndex,
    bulletIndex
  ) => {
    setFormData((currentData) => ({
      ...currentData,
      projects: currentData.projects.map(
        (projectItem, index) =>
          index === projectIndex
            ? {
                ...projectItem,
                bullets: projectItem.bullets.filter(
                  (_, currentBulletIndex) =>
                    currentBulletIndex !== bulletIndex
                ),
              }
            : projectItem
      ),
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setIsSubmitting(true);

      const skills = formData.skillsText
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean);

      const experience = formData.experience.map(
        (item) => ({
          ...item,
          bullets: (item.bullets || [])
            .map((bullet) => bullet.trim())
            .filter(Boolean),
        })
      );

      const projects = formData.projects.map((item) => ({
        ...item,

        technologies: item.technologiesText
          .split(",")
          .map((technology) => technology.trim())
          .filter(Boolean),

        bullets: (item.bullets || [])
          .map((bullet) => bullet.trim())
          .filter(Boolean),
      }));

      const result = await updateProfile({
        firstName: formData.firstName,
        lastName: formData.lastName,
        phone: formData.phone,
        city: formData.city,
        province: formData.province,
        country: formData.country,
        linkedinUrl: formData.linkedinUrl,
        portfolioUrl: formData.portfolioUrl,
        githubUrl: formData.githubUrl,
        professionalTitle:
          formData.professionalTitle,
        professionalSummary:
          formData.professionalSummary,
        skills,
        experience,
        education: formData.education,
        projects,
      });

      const existingStorage =
        localStorage.getItem("hyrevibeUser") !== null
          ? localStorage
          : sessionStorage;

      existingStorage.setItem(
        "hyrevibeUser",
        JSON.stringify({
          id: result.user.id,
          firstName: result.user.firstName,
          lastName: result.user.lastName,
          email: result.user.email,
        })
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
          "Unable to update your profile.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <main className="profile-page">
        <section className="profile-loading">
          <h1>Loading your profile...</h1>
        </section>
      </main>
    );
  }

  return (
    <main className="profile-page">
      <header className="profile-page-header">
        <div>
          <Link to="/dashboard" className="back-link">
            ← Back to dashboard
          </Link>

          <p className="dashboard-label">
            Career profile
          </p>

          <h1>Build your professional profile</h1>

          <p>
            This information powers your resume and
            tailored cover letters.
          </p>
        </div>
      </header>

      {message.text && (
        <div
          className={`form-message ${message.type} profile-message`}
        >
          {message.text}
        </div>
      )}

      <form
        className="profile-form"
        onSubmit={handleSubmit}
      >
        {/* Contact Information */}

        <section className="profile-section-card">
          <div className="profile-section-heading">
            <div>
              <p className="dashboard-label">
                Personal details
              </p>

              <h2>Contact information</h2>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="profile-first-name">
                First name
              </label>

              <input
                type="text"
                id="profile-first-name"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="profile-last-name">
                Last name
              </label>

              <input
                type="text"
                id="profile-last-name"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="profile-phone">
                Phone number
              </label>

              <input
                type="tel"
                id="profile-phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="416-555-0101"
              />
            </div>

            <div className="form-group">
              <label htmlFor="profile-city">
                City
              </label>

              <input
                type="text"
                id="profile-city"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="Toronto"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="profile-province">
                Province or state
              </label>

              <input
                type="text"
                id="profile-province"
                name="province"
                value={formData.province}
                onChange={handleChange}
                placeholder="Ontario"
              />
            </div>

            <div className="form-group">
              <label htmlFor="profile-country">
                Country
              </label>

              <input
                type="text"
                id="profile-country"
                name="country"
                value={formData.country}
                onChange={handleChange}
                placeholder="Canada"
              />
            </div>
          </div>
        </section>

        {/* Professional Summary */}

        <section className="profile-section-card">
          <div className="profile-section-heading">
            <div>
              <p className="dashboard-label">
                Professional overview
              </p>

              <h2>Career summary</h2>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="professional-title">
              Professional title
            </label>

            <input
              type="text"
              id="professional-title"
              name="professionalTitle"
              value={formData.professionalTitle}
              onChange={handleChange}
              placeholder="Junior Software Developer"
              maxLength="120"
            />
          </div>

          <div className="form-group">
            <label htmlFor="professional-summary">
              Professional summary
            </label>

            <textarea
              id="professional-summary"
              name="professionalSummary"
              value={formData.professionalSummary}
              onChange={handleChange}
              placeholder="Write a brief summary of your experience, strengths, and career direction."
              rows="6"
              maxLength="2500"
            />
          </div>

          <div className="form-group">
            <label htmlFor="skills">
              Skills
            </label>

            <input
              type="text"
              id="skills"
              name="skillsText"
              value={formData.skillsText}
              onChange={handleChange}
              placeholder="JavaScript, React, Node.js, MongoDB"
            />

            <small className="field-help-text">
              Separate each skill with a comma.
            </small>
          </div>
        </section>

        {/* Professional Links */}

        <section className="profile-section-card">
          <div className="profile-section-heading">
            <div>
              <p className="dashboard-label">
                Online presence
              </p>

              <h2>Professional links</h2>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="linkedin-url">
              LinkedIn URL
            </label>

            <input
              type="url"
              id="linkedin-url"
              name="linkedinUrl"
              value={formData.linkedinUrl}
              onChange={handleChange}
              placeholder="https://linkedin.com/in/yourname"
            />
          </div>

          <div className="form-group">
            <label htmlFor="github-url">
              GitHub URL
            </label>

            <input
              type="url"
              id="github-url"
              name="githubUrl"
              value={formData.githubUrl}
              onChange={handleChange}
              placeholder="https://github.com/yourusername"
            />
          </div>

          <div className="form-group">
            <label htmlFor="portfolio-url">
              Portfolio URL
            </label>

            <input
              type="url"
              id="portfolio-url"
              name="portfolioUrl"
              value={formData.portfolioUrl}
              onChange={handleChange}
              placeholder="https://yourportfolio.com"
            />
          </div>
        </section>

        {/* Work Experience */}

        <section className="profile-section-card">
          <div className="profile-section-heading">
            <div>
              <p className="dashboard-label">
                Employment
              </p>

              <h2>Work experience</h2>
            </div>

            <button
              type="button"
              className="secondary-action-button"
              onClick={addExperience}
            >
              Add Experience
            </button>
          </div>

          {formData.experience.length === 0 ? (
            <div className="profile-empty-section">
              <p>No work experience added yet.</p>
            </div>
          ) : (
            <div className="profile-entry-list">
              {formData.experience.map(
                (experienceItem, index) => (
                  <article
                    key={
                      experienceItem._id ||
                      `experience-${index}`
                    }
                    className="profile-entry-card"
                  >
                    <div className="profile-entry-heading">
                      <h3>
                        Experience {index + 1}
                      </h3>

                      <button
                        type="button"
                        className="remove-entry-button"
                        onClick={() =>
                          removeExperience(index)
                        }
                      >
                        Remove
                      </button>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label>Company</label>

                        <input
                          type="text"
                          name="company"
                          value={
                            experienceItem.company
                          }
                          onChange={(event) =>
                            handleExperienceChange(
                              index,
                              event
                            )
                          }
                          required
                        />
                      </div>

                      <div className="form-group">
                        <label>Position</label>

                        <input
                          type="text"
                          name="position"
                          value={
                            experienceItem.position
                          }
                          onChange={(event) =>
                            handleExperienceChange(
                              index,
                              event
                            )
                          }
                          required
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label>Location</label>

                      <input
                        type="text"
                        name="location"
                        value={
                          experienceItem.location
                        }
                        onChange={(event) =>
                          handleExperienceChange(
                            index,
                            event
                          )
                        }
                      />
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label>Start date</label>

                        <input
                          type="month"
                          name="startDate"
                          value={
                            experienceItem.startDate
                          }
                          onChange={(event) =>
                            handleExperienceChange(
                              index,
                              event
                            )
                          }
                        />
                      </div>

                      <div className="form-group">
                        <label>End date</label>

                        <input
                          type="month"
                          name="endDate"
                          value={
                            experienceItem.endDate
                          }
                          onChange={(event) =>
                            handleExperienceChange(
                              index,
                              event
                            )
                          }
                          disabled={
                            experienceItem.currentRole
                          }
                        />
                      </div>
                    </div>

                    <label className="checkbox-row">
                      <input
                        type="checkbox"
                        name="currentRole"
                        checked={
                          experienceItem.currentRole
                        }
                        onChange={(event) =>
                          handleExperienceChange(
                            index,
                            event
                          )
                        }
                      />

                      <span>
                        I currently work here
                      </span>
                    </label>

                    <div className="form-group">
                      <label>
                        General description
                      </label>

                      <textarea
                        name="description"
                        value={
                          experienceItem.description
                        }
                        onChange={(event) =>
                          handleExperienceChange(
                            index,
                            event
                          )
                        }
                        rows="4"
                        placeholder="Add a short overview of the role. Specific accomplishments should be entered as bullet points below."
                      />
                    </div>

                    <div className="resume-bullet-editor">
                      <div className="resume-bullet-heading">
                        <div>
                          <h4>
                            Achievement bullet points
                          </h4>

                          <p>
                            Focus on what you
                            accomplished, how you did it,
                            and the result.
                          </p>
                        </div>

                        <button
                          type="button"
                          className="small-secondary-button"
                          onClick={() =>
                            addExperienceBullet(index)
                          }
                        >
                          Add Bullet
                        </button>
                      </div>

                      {(experienceItem.bullets || [])
                        .length === 0 ? (
                        <p className="bullet-empty-message">
                          No achievement bullets added
                          yet.
                        </p>
                      ) : (
                        <div className="resume-bullet-list">
                          {experienceItem.bullets.map(
                            (bullet, bulletIndex) => (
                              <div
                                key={`experience-${index}-bullet-${bulletIndex}`}
                                className="resume-bullet-row"
                              >
                                <span className="bullet-symbol">
                                  •
                                </span>

                                <textarea
                                  value={bullet}
                                  onChange={(event) =>
                                    handleExperienceBulletChange(
                                      index,
                                      bulletIndex,
                                      event.target.value
                                    )
                                  }
                                  rows="2"
                                  placeholder="Example: Reduced processing time by 20% by automating recurring reports."
                                />

                                <button
                                  type="button"
                                  className="remove-bullet-button"
                                  onClick={() =>
                                    removeExperienceBullet(
                                      index,
                                      bulletIndex
                                    )
                                  }
                                  aria-label="Remove achievement bullet"
                                >
                                  ×
                                </button>
                              </div>
                            )
                          )}
                        </div>
                      )}
                    </div>
                  </article>
                )
              )}
            </div>
          )}
        </section>

        {/* Projects */}

        <section className="profile-section-card">
          <div className="profile-section-heading">
            <div>
              <p className="dashboard-label">
                Portfolio work
              </p>

              <h2>Projects</h2>
            </div>

            <button
              type="button"
              className="secondary-action-button"
              onClick={addProject}
            >
              Add Project
            </button>
          </div>

          {formData.projects.length === 0 ? (
            <div className="profile-empty-section">
              <p>No projects added yet.</p>
            </div>
          ) : (
            <div className="profile-entry-list">
              {formData.projects.map(
                (projectItem, index) => (
                  <article
                    key={
                      projectItem._id ||
                      `project-${index}`
                    }
                    className="profile-entry-card"
                  >
                    <div className="profile-entry-heading">
                      <h3>
                        Project {index + 1}
                      </h3>

                      <button
                        type="button"
                        className="remove-entry-button"
                        onClick={() =>
                          removeProject(index)
                        }
                      >
                        Remove
                      </button>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label>Project name</label>

                        <input
                          type="text"
                          name="name"
                          value={projectItem.name}
                          onChange={(event) =>
                            handleProjectChange(
                              index,
                              event
                            )
                          }
                          placeholder="HyreVibe"
                          required
                        />
                      </div>

                      <div className="form-group">
                        <label>Your role</label>

                        <input
                          type="text"
                          name="role"
                          value={projectItem.role}
                          onChange={(event) =>
                            handleProjectChange(
                              index,
                              event
                            )
                          }
                          placeholder="Full-Stack Developer"
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label>
                        Project overview
                      </label>

                      <textarea
                        name="description"
                        value={
                          projectItem.description
                        }
                        onChange={(event) =>
                          handleProjectChange(
                            index,
                            event
                          )
                        }
                        rows="4"
                        placeholder="Briefly explain what the project does and the problem it solves."
                      />
                    </div>

                    <div className="form-group">
                      <label>Technologies</label>

                      <input
                        type="text"
                        name="technologiesText"
                        value={
                          projectItem.technologiesText
                        }
                        onChange={(event) =>
                          handleProjectChange(
                            index,
                            event
                          )
                        }
                        placeholder="React, Node.js, Express, MongoDB"
                      />

                      <small className="field-help-text">
                        Separate technologies with
                        commas.
                      </small>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label>Project URL</label>

                        <input
                          type="url"
                          name="projectUrl"
                          value={
                            projectItem.projectUrl
                          }
                          onChange={(event) =>
                            handleProjectChange(
                              index,
                              event
                            )
                          }
                          placeholder="https://hyrevibe.example.com"
                        />
                      </div>

                      <div className="form-group">
                        <label>GitHub URL</label>

                        <input
                          type="url"
                          name="githubUrl"
                          value={
                            projectItem.githubUrl
                          }
                          onChange={(event) =>
                            handleProjectChange(
                              index,
                              event
                            )
                          }
                          placeholder="https://github.com/username/project"
                        />
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label>Start date</label>

                        <input
                          type="month"
                          name="startDate"
                          value={
                            projectItem.startDate
                          }
                          onChange={(event) =>
                            handleProjectChange(
                              index,
                              event
                            )
                          }
                        />
                      </div>

                      <div className="form-group">
                        <label>End date</label>

                        <input
                          type="month"
                          name="endDate"
                          value={
                            projectItem.endDate
                          }
                          onChange={(event) =>
                            handleProjectChange(
                              index,
                              event
                            )
                          }
                        />
                      </div>
                    </div>

                    <div className="resume-bullet-editor">
                      <div className="resume-bullet-heading">
                        <div>
                          <h4>
                            Project bullet points
                          </h4>

                          <p>
                            Describe the features you
                            built, technical decisions,
                            and results.
                          </p>
                        </div>

                        <button
                          type="button"
                          className="small-secondary-button"
                          onClick={() =>
                            addProjectBullet(index)
                          }
                        >
                          Add Bullet
                        </button>
                      </div>

                      {(projectItem.bullets || [])
                        .length === 0 ? (
                        <p className="bullet-empty-message">
                          No project bullets added yet.
                        </p>
                      ) : (
                        <div className="resume-bullet-list">
                          {projectItem.bullets.map(
                            (bullet, bulletIndex) => (
                              <div
                                key={`project-${index}-bullet-${bulletIndex}`}
                                className="resume-bullet-row"
                              >
                                <span className="bullet-symbol">
                                  •
                                </span>

                                <textarea
                                  value={bullet}
                                  onChange={(event) =>
                                    handleProjectBulletChange(
                                      index,
                                      bulletIndex,
                                      event.target.value
                                    )
                                  }
                                  rows="2"
                                  placeholder="Example: Built secure JWT authentication and protected React routes."
                                />

                                <button
                                  type="button"
                                  className="remove-bullet-button"
                                  onClick={() =>
                                    removeProjectBullet(
                                      index,
                                      bulletIndex
                                    )
                                  }
                                  aria-label="Remove project bullet"
                                >
                                  ×
                                </button>
                              </div>
                            )
                          )}
                        </div>
                      )}
                    </div>
                  </article>
                )
              )}
            </div>
          )}
        </section>

        {/* Education */}

        <section className="profile-section-card">
          <div className="profile-section-heading">
            <div>
              <p className="dashboard-label">
                Education
              </p>

              <h2>Academic background</h2>
            </div>

            <button
              type="button"
              className="secondary-action-button"
              onClick={addEducation}
            >
              Add Education
            </button>
          </div>

          {formData.education.length === 0 ? (
            <div className="profile-empty-section">
              <p>No education added yet.</p>
            </div>
          ) : (
            <div className="profile-entry-list">
              {formData.education.map(
                (educationItem, index) => (
                  <article
                    key={
                      educationItem._id ||
                      `education-${index}`
                    }
                    className="profile-entry-card"
                  >
                    <div className="profile-entry-heading">
                      <h3>
                        Education {index + 1}
                      </h3>

                      <button
                        type="button"
                        className="remove-entry-button"
                        onClick={() =>
                          removeEducation(index)
                        }
                      >
                        Remove
                      </button>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label>School</label>

                        <input
                          type="text"
                          name="school"
                          value={
                            educationItem.school
                          }
                          onChange={(event) =>
                            handleEducationChange(
                              index,
                              event
                            )
                          }
                          required
                        />
                      </div>

                      <div className="form-group">
                        <label>
                          Program or credential
                        </label>

                        <input
                          type="text"
                          name="program"
                          value={
                            educationItem.program
                          }
                          onChange={(event) =>
                            handleEducationChange(
                              index,
                              event
                            )
                          }
                          required
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label>Location</label>

                      <input
                        type="text"
                        name="location"
                        value={
                          educationItem.location
                        }
                        onChange={(event) =>
                          handleEducationChange(
                            index,
                            event
                          )
                        }
                      />
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label>Start date</label>

                        <input
                          type="month"
                          name="startDate"
                          value={
                            educationItem.startDate
                          }
                          onChange={(event) =>
                            handleEducationChange(
                              index,
                              event
                            )
                          }
                        />
                      </div>

                      <div className="form-group">
                        <label>End date</label>

                        <input
                          type="month"
                          name="endDate"
                          value={
                            educationItem.endDate
                          }
                          onChange={(event) =>
                            handleEducationChange(
                              index,
                              event
                            )
                          }
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label>Description</label>

                      <textarea
                        name="description"
                        value={
                          educationItem.description
                        }
                        onChange={(event) =>
                          handleEducationChange(
                            index,
                            event
                          )
                        }
                        rows="4"
                        placeholder="Add relevant coursework, achievements, or program details."
                      />
                    </div>
                  </article>
                )
              )}
            </div>
          )}
        </section>

        {/* Save Bar */}

        <div className="profile-save-bar">
          <div>
            <strong>
              Save your career profile
            </strong>

            <span>
              Your resume and cover letters will use
              this information.
            </span>
          </div>

          <button
            type="submit"
            className="auth-submit-button profile-save-button"
            disabled={isSubmitting}
          >
            {isSubmitting
              ? "Saving Profile..."
              : "Save Profile"}
          </button>
        </div>
      </form>
    </main>
  );
}

export default Profile;