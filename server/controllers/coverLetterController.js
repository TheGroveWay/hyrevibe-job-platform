const CoverLetter = require("../models/CoverLetter");
const Application = require("../models/Application");
const User = require("../models/User");

const buildCoverLetter = ({
  user,
  company,
  position,
  hiringManager,
  jobDescription,
}) => {
  const profile = user.profile || {};

  const fullName = `${user.firstName} ${user.lastName}`;

  const greeting = hiringManager
    ? `Dear ${hiringManager},`
    : "Dear Hiring Manager,";

  const professionalTitle =
    profile.professionalTitle || "motivated professional";

  const summary =
    profile.professionalSummary ||
    `I am a ${professionalTitle} with a strong interest in contributing my skills and experience to a growing organization.`;

  const skills = Array.isArray(profile.skills)
    ? profile.skills.slice(0, 5)
    : [];

  const skillsSentence =
    skills.length > 0
      ? `My experience with ${skills.join(
          ", "
        )} would allow me to contribute effectively to your team.`
      : "I bring strong communication, problem-solving, and organizational skills that would allow me to contribute effectively to your team.";

  const mostRecentExperience =
    Array.isArray(profile.experience) &&
    profile.experience.length > 0
      ? profile.experience[0]
      : null;

  const experienceParagraph = mostRecentExperience
    ? `In my role as ${mostRecentExperience.position} at ${mostRecentExperience.company}, I developed experience that strengthened my ability to manage responsibilities, collaborate with others, and produce quality work.${
        mostRecentExperience.description
          ? ` ${mostRecentExperience.description}`
          : ""
      }`
    : `Through my education, projects, and professional experiences, I have developed the ability to learn quickly, work collaboratively, and approach challenges with attention to detail.`;

  const jobContext = jobDescription
    ? `After reviewing the requirements for this opportunity, I am particularly interested in how the role aligns with my background and career goals.`
    : `I am excited by the opportunity to contribute to ${company} and continue developing professionally in this role.`;

  return `${greeting}

I am writing to express my interest in the ${position} position at ${company}. ${summary}

${experienceParagraph}

${skillsSentence} ${jobContext}

I would welcome the opportunity to discuss how my experience, skills, and enthusiasm could contribute to ${company}. Thank you for considering my application. I look forward to the possibility of speaking with you.

Sincerely,

${fullName}`;
};

const createCoverLetter = async (req, res) => {
  try {
    const {
      applicationId,
      company,
      position,
      hiringManager,
      jobDescription,
    } = req.body;

    let selectedCompany = company;
    let selectedPosition = position;
    let application = null;

    if (applicationId) {
      application = await Application.findOne({
        _id: applicationId,
        user: req.user._id,
      });

      if (!application) {
        return res.status(404).json({
          message: "Selected application was not found.",
        });
      }

      selectedCompany = application.company;
      selectedPosition = application.position;
    }

    if (!selectedCompany || !selectedPosition) {
      return res.status(400).json({
        message: "Company and job position are required.",
      });
    }

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        message: "User account not found.",
      });
    }

    const content = buildCoverLetter({
      user,
      company: selectedCompany,
      position: selectedPosition,
      hiringManager,
      jobDescription,
    });

    const coverLetter = await CoverLetter.create({
      user: req.user._id,
      application: application?._id || null,
      company: selectedCompany,
      position: selectedPosition,
      hiringManager: hiringManager || "",
      jobDescription: jobDescription || "",
      content,
    });

    return res.status(201).json({
      message: "Cover letter created successfully.",
      coverLetter,
    });
  } catch (error) {
    console.error("Create cover letter error:", error);

    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map(
        (validationError) => validationError.message
      );

      return res.status(400).json({
        message: messages[0],
        errors: messages,
      });
    }

    return res.status(500).json({
      message: "Unable to create the cover letter.",
    });
  }
};

const getCoverLetters = async (req, res) => {
  try {
    const coverLetters = await CoverLetter.find({
      user: req.user._id,
    }).sort({
      createdAt: -1,
    });

    return res.status(200).json({
      coverLetters,
    });
  } catch (error) {
    console.error("Get cover letters error:", error);

    return res.status(500).json({
      message: "Unable to load cover letters.",
    });
  }
};

const updateCoverLetter = async (req, res) => {
  try {
    const coverLetter = await CoverLetter.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!coverLetter) {
      return res.status(404).json({
        message: "Cover letter not found.",
      });
    }

    const allowedFields = [
      "company",
      "position",
      "hiringManager",
      "jobDescription",
      "content",
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        coverLetter[field] = req.body[field];
      }
    });

    const updatedCoverLetter = await coverLetter.save();

    return res.status(200).json({
      message: "Cover letter updated successfully.",
      coverLetter: updatedCoverLetter,
    });
  } catch (error) {
    console.error("Update cover letter error:", error);

    return res.status(500).json({
      message: "Unable to update the cover letter.",
    });
  }
};

const deleteCoverLetter = async (req, res) => {
  try {
    const coverLetter = await CoverLetter.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!coverLetter) {
      return res.status(404).json({
        message: "Cover letter not found.",
      });
    }

    await coverLetter.deleteOne();

    return res.status(200).json({
      message: "Cover letter deleted successfully.",
    });
  } catch (error) {
    console.error("Delete cover letter error:", error);

    return res.status(500).json({
      message: "Unable to delete the cover letter.",
    });
  }
};

module.exports = {
  createCoverLetter,
  getCoverLetters,
  updateCoverLetter,
  deleteCoverLetter,
};