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
  relevantCourseworkText: "",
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

const emptyCertification = {
  name: "",
  issuingOrganization: "",
  issueDate: "",
  expirationDate: "",
  credentialId: "",
  credentialUrl: "",
};

const emptyLanguage = {
  name: "",
  proficiency: "Conversational",
};

const emptyAward = {
  name: "",
  issuer: "",
  date: "",
  description: "",
};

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
  certifications: [],
  languages: [],
  awards: [],
  sectionVisibility: defaultVisibility,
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
            ? profile.education.map((item) => ({
                ...item,
                relevantCourseworkText: Array.isArray(
                  item.relevantCoursework
                )
                  ? item.relevantCoursework.join(", ")
                  : "",
              }))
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

          certifications: Array.isArray(
            profile.certifications
          )
            ? profile.certifications
            : [],

          languages: Array.isArray(profile.languages)
            ? profile.languages
            : [],

          awards: Array.isArray(profile.awards)
            ? profile.awards
            : [],

          sectionVisibility: {
            ...defaultVisibility,
            ...(profile.sectionVisibility || {}),
          },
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

  const handleVisibilityChange = (event) => {
    const { name, checked } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      sectionVisibility: {
        ...currentData.sectionVisibility,
        [name]: checked,
      },
    }));
  };

  const handleExperienceChange = (index, event) => {
    const { name, value, type, checked } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      experience: currentData.experience.map(
        (item, itemIndex) =>
          itemIndex === index
            ? {
                ...item,
                [name]:
                  type === "checkbox" ? checked : value,
              }
            : item
      ),
    }));

    clearMessage();
  };

  const addExperience = () => {
    setFormData((currentData) => ({
      ...currentData,
      experience: [
        ...currentData.experience,
        { ...emptyExperience, bullets: [] },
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
        (item, index) =>
          index === experienceIndex
            ? {
                ...item,
                bullets: [...(item.bullets || []), ""],
              }
            : item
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
        (item, index) =>
          index === experienceIndex
            ? {
                ...item,
                bullets: item.bullets.map(
                  (bullet, currentBulletIndex) =>
                    currentBulletIndex === bulletIndex
                      ? value
                      : bullet
                ),
              }
            : item
      ),
    }));
  };

  const removeExperienceBullet = (
    experienceIndex,
    bulletIndex
  ) => {
    setFormData((currentData) => ({
      ...currentData,
      experience: currentData.experience.map(
        (item, index) =>
          index === experienceIndex
            ? {
                ...item,
                bullets: item.bullets.filter(
                  (_, currentBulletIndex) =>
                    currentBulletIndex !== bulletIndex
                ),
              }
            : item
      ),
    }));
  };

  const handleEducationChange = (index, event) => {
    const { name, value, type, checked } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      education: currentData.education.map(
        (item, itemIndex) =>
          itemIndex === index
            ? {
                ...item,
                [name]:
                  type === "checkbox" ? checked : value,
              }
            : item
      ),
    }));

    clearMessage();
  };

  const addEducation = () => {
    setFormData((currentData) => ({
      ...currentData,
      education: [
        ...currentData.education,
        { ...emptyEducation },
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
        (item, itemIndex) =>
          itemIndex === index
            ? {
                ...item,
                [name]: value,
              }
            : item
      ),
    }));

    clearMessage();
  };

  const addProject = () => {
    setFormData((currentData) => ({
      ...currentData,
      projects: [
        ...currentData.projects,
        { ...emptyProject, bullets: [] },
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
        (item, index) =>
          index === projectIndex
            ? {
                ...item,
                bullets: [...(item.bullets || []), ""],
              }
            : item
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
        (item, index) =>
          index === projectIndex
            ? {
                ...item,
                bullets: item.bullets.map(
                  (bullet, currentBulletIndex) =>
                    currentBulletIndex === bulletIndex
                      ? value
                      : bullet
                ),
              }
            : item
      ),
    }));
  };

  const removeProjectBullet = (
    projectIndex,
    bulletIndex
  ) => {
    setFormData((currentData) => ({
      ...currentData,
      projects: currentData.projects.map(
        (item, index) =>
          index === projectIndex
            ? {
                ...item,
                bullets: item.bullets.filter(
                  (_, currentBulletIndex) =>
                    currentBulletIndex !== bulletIndex
                ),
              }
            : item
      ),
    }));
  };

  const handleCertificationChange = (index, event) => {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      certifications: currentData.certifications.map(
        (item, itemIndex) =>
          itemIndex === index
            ? {
                ...item,
                [name]: value,
              }
            : item
      ),
    }));
  };

  const addCertification = () => {
    setFormData((currentData) => ({
      ...currentData,
      certifications: [
        ...currentData.certifications,
        { ...emptyCertification },
      ],
    }));
  };

  const removeCertification = (index) => {
    setFormData((currentData) => ({
      ...currentData,
      certifications: currentData.certifications.filter(
        (_, itemIndex) => itemIndex !== index
      ),
    }));
  };

  const handleLanguageChange = (index, event) => {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      languages: currentData.languages.map(
        (item, itemIndex) =>
          itemIndex === index
            ? {
                ...item,
                [name]: value,
              }
            : item
      ),
    }));
  };

  const addLanguage = () => {
    setFormData((currentData) => ({
      ...currentData,
      languages: [
        ...currentData.languages,
        { ...emptyLanguage },
      ],
    }));
  };

  const removeLanguage = (index) => {
    setFormData((currentData) => ({
      ...currentData,
      languages: currentData.languages.filter(
        (_, itemIndex) => itemIndex !== index
      ),
    }));
  };

  const handleAwardChange = (index, event) => {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      awards: currentData.awards.map(
        (item, itemIndex) =>
          itemIndex === index
            ? {
                ...item,
                [name]: value,
              }
            : item
      ),
    }));
  };

  const addAward = () => {
    setFormData((currentData) => ({
      ...currentData,
      awards: [...currentData.awards, { ...emptyAward }],
    }));
  };

  const removeAward = (index) => {
    setFormData((currentData) => ({
      ...currentData,
      awards: currentData.awards.filter(
        (_, itemIndex) => itemIndex !== index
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
          endDate: item.currentRole ? "" : item.endDate,
          bullets: (item.bullets || [])
            .map((bullet) => bullet.trim())
            .filter(Boolean),
        })
      );

      const education = formData.education.map((item) => ({
        ...item,
        endDate: item.currentlyStudying
          ? ""
          : item.endDate,
        relevantCoursework: item.relevantCourseworkText
          .split(",")
          .map((course) => course.trim())
          .filter(Boolean),
      }));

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
        education,
        projects,
        certifications: formData.certifications,
        languages: formData.languages,
        awards: formData.awards,
        sectionVisibility:
          formData.sectionVisibility,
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
            This information powers your resumes and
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

      <form className="profile-form" onSubmit={handleSubmit}>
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
              <label>First name</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Last name</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Phone number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>City</label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Province or state</label>
              <input
                type="text"
                name="province"
                value={formData.province}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Country</label>
              <input
                type="text"
                name="country"
                value={formData.country}
                onChange={handleChange}
              />
            </div>
          </div>
        </section>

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
            <label>Professional title</label>
            <input
              type="text"
              name="professionalTitle"
              value={formData.professionalTitle}
              onChange={handleChange}
              placeholder="Software Developer"
            />
          </div>

          <div className="form-group">
            <label>Professional summary</label>
            <textarea
              name="professionalSummary"
              value={formData.professionalSummary}
              onChange={handleChange}
              rows="6"
            />
          </div>

          <div className="form-group">
            <label>Skills</label>
            <input
              type="text"
              name="skillsText"
              value={formData.skillsText}
              onChange={handleChange}
              placeholder="React, JavaScript, Node.js, MongoDB"
            />
          </div>
        </section>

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
            <label>LinkedIn URL</label>
            <input
              type="url"
              name="linkedinUrl"
              value={formData.linkedinUrl}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>GitHub URL</label>
            <input
              type="url"
              name="githubUrl"
              value={formData.githubUrl}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Portfolio URL</label>
            <input
              type="url"
              name="portfolioUrl"
              value={formData.portfolioUrl}
              onChange={handleChange}
            />
          </div>
        </section>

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

          <div className="profile-entry-list">
            {formData.experience.map((item, index) => (
              <article
                key={item._id || `experience-${index}`}
                className="profile-entry-card"
              >
                <div className="profile-entry-heading">
                  <h3>Experience {index + 1}</h3>

                  <button
                    type="button"
                    className="remove-entry-button"
                    onClick={() => removeExperience(index)}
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
                      value={item.company}
                      onChange={(event) =>
                        handleExperienceChange(
                          index,
                          event
                        )
                      }
                    />
                  </div>

                  <div className="form-group">
                    <label>Position</label>
                    <input
                      type="text"
                      name="position"
                      value={item.position}
                      onChange={(event) =>
                        handleExperienceChange(
                          index,
                          event
                        )
                      }
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Location</label>
                  <input
                    type="text"
                    name="location"
                    value={item.location}
                    onChange={(event) =>
                      handleExperienceChange(index, event)
                    }
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Start date</label>
                    <input
                      type="month"
                      name="startDate"
                      value={item.startDate}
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
                      value={item.endDate}
                      disabled={item.currentRole}
                      onChange={(event) =>
                        handleExperienceChange(
                          index,
                          event
                        )
                      }
                    />
                  </div>
                </div>

                <label className="checkbox-row">
                  <input
                    type="checkbox"
                    name="currentRole"
                    checked={item.currentRole}
                    onChange={(event) =>
                      handleExperienceChange(index, event)
                    }
                  />
                  <span>I currently work here</span>
                </label>

                <div className="form-group">
                  <label>General description</label>
                  <textarea
                    name="description"
                    value={item.description}
                    onChange={(event) =>
                      handleExperienceChange(index, event)
                    }
                    rows="4"
                  />
                </div>

                <div className="resume-bullet-editor">
                  <div className="resume-bullet-heading">
                    <div>
                      <h4>Achievement bullet points</h4>
                      <p>
                        Add measurable achievements,
                        responsibilities, and results.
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

                  {(item.bullets || []).map(
                    (bullet, bulletIndex) => (
                      <div
                        key={bulletIndex}
                        className="resume-bullet-row"
                      >
                        <span className="bullet-symbol">
                          •
                        </span>

                        <textarea
                          value={bullet}
                          rows="2"
                          onChange={(event) =>
                            handleExperienceBulletChange(
                              index,
                              bulletIndex,
                              event.target.value
                            )
                          }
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
                        >
                          ×
                        </button>
                      </div>
                    )
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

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

          <div className="profile-entry-list">
            {formData.projects.map((item, index) => (
              <article
                key={item._id || `project-${index}`}
                className="profile-entry-card"
              >
                <div className="profile-entry-heading">
                  <h3>Project {index + 1}</h3>

                  <button
                    type="button"
                    className="remove-entry-button"
                    onClick={() => removeProject(index)}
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
                      value={item.name}
                      onChange={(event) =>
                        handleProjectChange(index, event)
                      }
                    />
                  </div>

                  <div className="form-group">
                    <label>Your role</label>
                    <input
                      type="text"
                      name="role"
                      value={item.role}
                      onChange={(event) =>
                        handleProjectChange(index, event)
                      }
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Project overview</label>
                  <textarea
                    name="description"
                    value={item.description}
                    onChange={(event) =>
                      handleProjectChange(index, event)
                    }
                    rows="4"
                  />
                </div>

                <div className="form-group">
                  <label>Technologies</label>
                  <input
                    type="text"
                    name="technologiesText"
                    value={item.technologiesText}
                    onChange={(event) =>
                      handleProjectChange(index, event)
                    }
                    placeholder="React, Node.js, MongoDB"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Project URL</label>
                    <input
                      type="url"
                      name="projectUrl"
                      value={item.projectUrl}
                      onChange={(event) =>
                        handleProjectChange(index, event)
                      }
                    />
                  </div>

                  <div className="form-group">
                    <label>GitHub URL</label>
                    <input
                      type="url"
                      name="githubUrl"
                      value={item.githubUrl}
                      onChange={(event) =>
                        handleProjectChange(index, event)
                      }
                    />
                  </div>
                </div>

                <div className="resume-bullet-editor">
                  <div className="resume-bullet-heading">
                    <div>
                      <h4>Project bullet points</h4>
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

                  {(item.bullets || []).map(
                    (bullet, bulletIndex) => (
                      <div
                        key={bulletIndex}
                        className="resume-bullet-row"
                      >
                        <span className="bullet-symbol">
                          •
                        </span>

                        <textarea
                          value={bullet}
                          rows="2"
                          onChange={(event) =>
                            handleProjectBulletChange(
                              index,
                              bulletIndex,
                              event.target.value
                            )
                          }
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
                        >
                          ×
                        </button>
                      </div>
                    )
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="profile-section-card">
          <div className="profile-section-heading">
            <div>
              <p className="dashboard-label">
                Academic background
              </p>
              <h2>Education</h2>
            </div>

            <button
              type="button"
              className="secondary-action-button"
              onClick={addEducation}
            >
              Add Education
            </button>
          </div>

          <div className="profile-entry-list">
            {formData.education.map((item, index) => (
              <article
                key={item._id || `education-${index}`}
                className="profile-entry-card"
              >
                <div className="profile-entry-heading">
                  <h3>Education {index + 1}</h3>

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
                      value={item.school}
                      onChange={(event) =>
                        handleEducationChange(
                          index,
                          event
                        )
                      }
                    />
                  </div>

                  <div className="form-group">
                    <label>Program</label>
                    <input
                      type="text"
                      name="program"
                      value={item.program}
                      onChange={(event) =>
                        handleEducationChange(
                          index,
                          event
                        )
                      }
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Credential</label>
                    <input
                      type="text"
                      name="credential"
                      value={item.credential}
                      onChange={(event) =>
                        handleEducationChange(
                          index,
                          event
                        )
                      }
                      placeholder="Advanced Diploma"
                    />
                  </div>

                  <div className="form-group">
                    <label>Location</label>
                    <input
                      type="text"
                      name="location"
                      value={item.location}
                      onChange={(event) =>
                        handleEducationChange(
                          index,
                          event
                        )
                      }
                    />
                  </div>
                </div>

                <label className="checkbox-row">
                  <input
                    type="checkbox"
                    name="currentlyStudying"
                    checked={item.currentlyStudying}
                    onChange={(event) =>
                      handleEducationChange(index, event)
                    }
                  />
                  <span>I currently study here</span>
                </label>

                <div className="form-row">
                  <div className="form-group">
                    <label>Start date</label>
                    <input
                      type="month"
                      name="startDate"
                      value={item.startDate}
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
                      value={item.endDate}
                      disabled={item.currentlyStudying}
                      onChange={(event) =>
                        handleEducationChange(
                          index,
                          event
                        )
                      }
                    />
                  </div>
                </div>

                {item.currentlyStudying && (
                  <div className="form-group">
                    <label>
                      Expected graduation
                    </label>
                    <input
                      type="month"
                      name="expectedGraduation"
                      value={item.expectedGraduation}
                      onChange={(event) =>
                        handleEducationChange(
                          index,
                          event
                        )
                      }
                    />
                  </div>
                )}

                <div className="form-row">
                  <div className="form-group">
                    <label>GPA</label>
                    <input
                      type="text"
                      name="gpa"
                      value={item.gpa}
                      onChange={(event) =>
                        handleEducationChange(
                          index,
                          event
                        )
                      }
                      placeholder="4.0"
                    />
                  </div>

                  <div className="form-group">
                    <label>Honours</label>
                    <input
                      type="text"
                      name="honours"
                      value={item.honours}
                      onChange={(event) =>
                        handleEducationChange(
                          index,
                          event
                        )
                      }
                      placeholder="Dean's List"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Relevant coursework</label>
                  <input
                    type="text"
                    name="relevantCourseworkText"
                    value={item.relevantCourseworkText}
                    onChange={(event) =>
                      handleEducationChange(index, event)
                    }
                    placeholder="Data Structures, Web Development, Databases"
                  />
                </div>

                <div className="form-group">
                  <label>Description</label>
                  <textarea
                    name="description"
                    value={item.description}
                    onChange={(event) =>
                      handleEducationChange(index, event)
                    }
                    rows="3"
                  />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="profile-section-card">
          <div className="profile-section-heading">
            <div>
              <p className="dashboard-label">
                Credentials
              </p>
              <h2>Certifications</h2>
            </div>

            <button
              type="button"
              className="secondary-action-button"
              onClick={addCertification}
            >
              Add Certification
            </button>
          </div>

          <div className="profile-entry-list">
            {formData.certifications.map(
              (item, index) => (
                <article
                  key={
                    item._id ||
                    `certification-${index}`
                  }
                  className="profile-entry-card"
                >
                  <div className="profile-entry-heading">
                    <h3>
                      Certification {index + 1}
                    </h3>

                    <button
                      type="button"
                      className="remove-entry-button"
                      onClick={() =>
                        removeCertification(index)
                      }
                    >
                      Remove
                    </button>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>
                        Certification name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={item.name}
                        onChange={(event) =>
                          handleCertificationChange(
                            index,
                            event
                          )
                        }
                      />
                    </div>

                    <div className="form-group">
                      <label>
                        Issuing organization
                      </label>
                      <input
                        type="text"
                        name="issuingOrganization"
                        value={
                          item.issuingOrganization
                        }
                        onChange={(event) =>
                          handleCertificationChange(
                            index,
                            event
                          )
                        }
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Issue date</label>
                      <input
                        type="month"
                        name="issueDate"
                        value={item.issueDate}
                        onChange={(event) =>
                          handleCertificationChange(
                            index,
                            event
                          )
                        }
                      />
                    </div>

                    <div className="form-group">
                      <label>
                        Expiration date
                      </label>
                      <input
                        type="month"
                        name="expirationDate"
                        value={item.expirationDate}
                        onChange={(event) =>
                          handleCertificationChange(
                            index,
                            event
                          )
                        }
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Credential ID</label>
                      <input
                        type="text"
                        name="credentialId"
                        value={item.credentialId}
                        onChange={(event) =>
                          handleCertificationChange(
                            index,
                            event
                          )
                        }
                      />
                    </div>

                    <div className="form-group">
                      <label>Credential URL</label>
                      <input
                        type="url"
                        name="credentialUrl"
                        value={item.credentialUrl}
                        onChange={(event) =>
                          handleCertificationChange(
                            index,
                            event
                          )
                        }
                      />
                    </div>
                  </div>
                </article>
              )
            )}
          </div>
        </section>

        <section className="profile-section-card">
          <div className="profile-section-heading">
            <div>
              <p className="dashboard-label">
                Communication
              </p>
              <h2>Languages</h2>
            </div>

            <button
              type="button"
              className="secondary-action-button"
              onClick={addLanguage}
            >
              Add Language
            </button>
          </div>

          <div className="profile-entry-list">
            {formData.languages.map((item, index) => (
              <article
                key={item._id || `language-${index}`}
                className="profile-entry-card"
              >
                <div className="profile-entry-heading">
                  <h3>Language {index + 1}</h3>

                  <button
                    type="button"
                    className="remove-entry-button"
                    onClick={() => removeLanguage(index)}
                  >
                    Remove
                  </button>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Language</label>
                    <input
                      type="text"
                      name="name"
                      value={item.name}
                      onChange={(event) =>
                        handleLanguageChange(index, event)
                      }
                    />
                  </div>

                  <div className="form-group">
                    <label>Proficiency</label>
                    <select
                      name="proficiency"
                      value={item.proficiency}
                      onChange={(event) =>
                        handleLanguageChange(index, event)
                      }
                    >
                      <option value="Basic">
                        Basic
                      </option>
                      <option value="Conversational">
                        Conversational
                      </option>
                      <option value="Professional">
                        Professional
                      </option>
                      <option value="Fluent">
                        Fluent
                      </option>
                      <option value="Native">
                        Native
                      </option>
                    </select>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="profile-section-card">
          <div className="profile-section-heading">
            <div>
              <p className="dashboard-label">
                Recognition
              </p>
              <h2>Awards & achievements</h2>
            </div>

            <button
              type="button"
              className="secondary-action-button"
              onClick={addAward}
            >
              Add Award
            </button>
          </div>

          <div className="profile-entry-list">
            {formData.awards.map((item, index) => (
              <article
                key={item._id || `award-${index}`}
                className="profile-entry-card"
              >
                <div className="profile-entry-heading">
                  <h3>Award {index + 1}</h3>

                  <button
                    type="button"
                    className="remove-entry-button"
                    onClick={() => removeAward(index)}
                  >
                    Remove
                  </button>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Award name</label>
                    <input
                      type="text"
                      name="name"
                      value={item.name}
                      onChange={(event) =>
                        handleAwardChange(index, event)
                      }
                    />
                  </div>

                  <div className="form-group">
                    <label>Issuer</label>
                    <input
                      type="text"
                      name="issuer"
                      value={item.issuer}
                      onChange={(event) =>
                        handleAwardChange(index, event)
                      }
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Date</label>
                  <input
                    type="month"
                    name="date"
                    value={item.date}
                    onChange={(event) =>
                      handleAwardChange(index, event)
                    }
                  />
                </div>

                <div className="form-group">
                  <label>Description</label>
                  <textarea
                    name="description"
                    value={item.description}
                    onChange={(event) =>
                      handleAwardChange(index, event)
                    }
                    rows="3"
                  />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="profile-section-card">
          <div className="profile-section-heading">
            <div>
              <p className="dashboard-label">
                Resume settings
              </p>
              <h2>Section visibility</h2>
            </div>
          </div>

          <p className="field-help-text">
            Choose which sections should appear on your
            resume.
          </p>

          <div className="visibility-grid">
            {Object.entries(
              formData.sectionVisibility
            ).map(([section, isVisible]) => (
              <label
                key={section}
                className="visibility-toggle"
              >
                <input
                  type="checkbox"
                  name={section}
                  checked={isVisible}
                  onChange={handleVisibilityChange}
                />

                <span>
                  {section.charAt(0).toUpperCase() +
                    section.slice(1)}
                </span>
              </label>
            ))}
          </div>
        </section>

        <div className="profile-save-bar">
          <div>
            <strong>Save your career profile</strong>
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