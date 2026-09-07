const Resume = require("../models/Resume");
const User = require("../models/User");

const cleanStringArray = (values) => {
  if (!Array.isArray(values)) {
    return [];
  }

  return values
    .map((value) =>
      String(value).trim()
    )
    .filter(Boolean);
};

const copyProfileExperience = (
  experience = []
) => {
  return experience.map((item) => ({
    sourceId:
      item._id?.toString() || "",

    company:
      item.company || "",

    position:
      item.position || "",

    location:
      item.location || "",

    startDate:
      item.startDate || "",

    endDate:
      item.endDate || "",

    currentRole:
      Boolean(item.currentRole),

    description:
      item.description || "",

    bullets:
      cleanStringArray(
        item.bullets
      ),
  }));
};

const copyProfileEducation = (
  education = []
) => {
  return education.map((item) => ({
    sourceId:
      item._id?.toString() || "",

    school:
      item.school || "",

    program:
      item.program || "",

    credential:
      item.credential || "",

    location:
      item.location || "",

    startDate:
      item.startDate || "",

    endDate:
      item.endDate || "",

    currentlyStudying:
      Boolean(
        item.currentlyStudying
      ),

    expectedGraduation:
      item.expectedGraduation || "",

    gpa:
      item.gpa || "",

    honours:
      item.honours || "",

    relevantCoursework:
      cleanStringArray(
        item.relevantCoursework
      ),

    description:
      item.description || "",
  }));
};

const copyProfileProjects = (
  projects = []
) => {
  return projects.map((item) => ({
    sourceId:
      item._id?.toString() || "",

    name:
      item.name || "",

    role:
      item.role || "",

    description:
      item.description || "",

    bullets:
      cleanStringArray(
        item.bullets
      ),

    technologies:
      cleanStringArray(
        item.technologies
      ),

    projectUrl:
      item.projectUrl || "",

    githubUrl:
      item.githubUrl || "",

    startDate:
      item.startDate || "",

    endDate:
      item.endDate || "",
  }));
};

const copyProfileCertifications = (
  certifications = []
) => {
  return certifications.map(
    (item) => ({
      sourceId:
        item._id?.toString() || "",

      name:
        item.name || "",

      issuingOrganization:
        item.issuingOrganization || "",

      issueDate:
        item.issueDate || "",

      expirationDate:
        item.expirationDate || "",

      credentialId:
        item.credentialId || "",

      credentialUrl:
        item.credentialUrl || "",
    })
  );
};

const copyProfileLanguages = (
  languages = []
) => {
  return languages.map((item) => ({
    sourceId:
      item._id?.toString() || "",

    name:
      item.name || "",

    proficiency:
      item.proficiency ||
      "Conversational",
  }));
};

const copyProfileAwards = (
  awards = []
) => {
  return awards.map((item) => ({
    sourceId:
      item._id?.toString() || "",

    name:
      item.name || "",

    issuer:
      item.issuer || "",

    date:
      item.date || "",

    description:
      item.description || "",
  }));
};

const buildResumeFromProfile = (
  user,
  title,
  targetRole
) => {
  const profile =
    user.profile || {};

  return {
    user: user._id,

    title,

    targetRole:
      targetRole || "",

    professionalTitle:
      profile.professionalTitle ||
      "",

    professionalSummary:
      profile.professionalSummary ||
      "",

    skills:
      cleanStringArray(
        profile.skills
      ),

    experience:
      copyProfileExperience(
        profile.experience || []
      ),

    education:
      copyProfileEducation(
        profile.education || []
      ),

    projects:
      copyProfileProjects(
        profile.projects || []
      ),

    certifications:
      copyProfileCertifications(
        profile.certifications ||
          []
      ),

    languages:
      copyProfileLanguages(
        profile.languages || []
      ),

    awards:
      copyProfileAwards(
        profile.awards || []
      ),

    sectionVisibility: {
      summary:
        profile.sectionVisibility
          ?.summary ?? true,

      skills:
        profile.sectionVisibility
          ?.skills ?? true,

      experience:
        profile.sectionVisibility
          ?.experience ?? true,

      education:
        profile.sectionVisibility
          ?.education ?? true,

      projects:
        profile.sectionVisibility
          ?.projects ?? true,

      certifications:
        profile.sectionVisibility
          ?.certifications ?? true,

      languages:
        profile.sectionVisibility
          ?.languages ?? true,

      awards:
        profile.sectionVisibility
          ?.awards ?? true,
    },

    template: "classic",

    isDefault: false,
  };
};

const createResume = async (
  req,
  res
) => {
  try {
    const {
      title,
      targetRole,
      copyFromProfile = true,
    } = req.body;

    if (!title?.trim()) {
      return res.status(400).json({
        message:
          "Resume title is required.",
      });
    }

    let resumeData = {
      user: req.user._id,

      title:
        title.trim(),

      targetRole:
        targetRole?.trim() || "",
    };

    if (copyFromProfile) {
      const user =
        await User.findById(
          req.user._id
        );

      if (!user) {
        return res.status(404).json({
          message:
            "User account not found.",
        });
      }

      resumeData =
        buildResumeFromProfile(
          user,
          title.trim(),
          targetRole?.trim() || ""
        );
    }

    const resume =
      await Resume.create(
        resumeData
      );

    return res.status(201).json({
      message:
        "Resume created successfully.",
      resume,
    });
  } catch (error) {
    console.error(
      "Create resume error:",
      error
    );

    return res.status(500).json({
      message:
        "Unable to create resume.",
    });
  }
};

const getResumes = async (
  req,
  res
) => {
  try {
    const resumes =
      await Resume.find({
        user: req.user._id,
      }).sort({
        updatedAt: -1,
      });

    return res.status(200).json({
      resumes,
    });
  } catch (error) {
    console.error(
      "Get resumes error:",
      error
    );

    return res.status(500).json({
      message:
        "Unable to load resumes.",
    });
  }
};

const getResumeById = async (
  req,
  res
) => {
  try {
    const resume =
      await Resume.findOne({
        _id: req.params.id,
        user: req.user._id,
      });

    if (!resume) {
      return res.status(404).json({
        message:
          "Resume not found.",
      });
    }

    return res.status(200).json({
      resume,
    });
  } catch (error) {
    console.error(
      "Get resume error:",
      error
    );

    return res.status(500).json({
      message:
        "Unable to load resume.",
    });
  }
};

const updateResume = async (
  req,
  res
) => {
  try {
    const resume =
      await Resume.findOne({
        _id: req.params.id,
        user: req.user._id,
      });

    if (!resume) {
      return res.status(404).json({
        message:
          "Resume not found.",
      });
    }

    const allowedFields = [
      "title",
      "targetRole",
      "professionalTitle",
      "professionalSummary",
      "skills",
      "experience",
      "education",
      "projects",
      "certifications",
      "languages",
      "awards",
      "sectionVisibility",
      "template",
      "isDefault",
    ];

    allowedFields.forEach(
      (field) => {
        if (
          req.body[field] !==
          undefined
        ) {
          resume[field] =
            req.body[field];
        }
      }
    );

    if (resume.isDefault) {
      await Resume.updateMany(
        {
          user: req.user._id,
          _id: {
            $ne: resume._id,
          },
        },
        {
          $set: {
            isDefault: false,
          },
        }
      );
    }

    const updatedResume =
      await resume.save();

    return res.status(200).json({
      message:
        "Resume updated successfully.",
      resume:
        updatedResume,
    });
  } catch (error) {
    console.error(
      "Update resume error:",
      error
    );

    if (
      error.name ===
      "ValidationError"
    ) {
      const messages =
        Object.values(
          error.errors
        ).map(
          (validationError) =>
            validationError.message
        );

      return res.status(400).json({
        message:
          messages[0] ||
          "Invalid resume data.",
        errors: messages,
      });
    }

    return res.status(500).json({
      message:
        "Unable to update resume.",
    });
  }
};

const duplicateResume = async (
  req,
  res
) => {
  try {
    const originalResume =
      await Resume.findOne({
        _id: req.params.id,
        user: req.user._id,
      });

    if (!originalResume) {
      return res.status(404).json({
        message:
          "Resume not found.",
      });
    }

    const originalObject =
      originalResume.toObject();

    delete originalObject._id;
    delete originalObject.createdAt;
    delete originalObject.updatedAt;
    delete originalObject.__v;

    originalObject.title =
      `${originalResume.title} Copy`;

    originalObject.isDefault =
      false;

    originalObject.user =
      req.user._id;

    const duplicatedResume =
      await Resume.create(
        originalObject
      );

    return res.status(201).json({
      message:
        "Resume duplicated successfully.",
      resume:
        duplicatedResume,
    });
  } catch (error) {
    console.error(
      "Duplicate resume error:",
      error
    );

    return res.status(500).json({
      message:
        "Unable to duplicate resume.",
    });
  }
};

const refreshResumeFromProfile =
  async (req, res) => {
    try {
      const resume =
        await Resume.findOne({
          _id: req.params.id,
          user: req.user._id,
        });

      if (!resume) {
        return res.status(404).json({
          message:
            "Resume not found.",
        });
      }

      const user =
        await User.findById(
          req.user._id
        );

      if (!user) {
        return res.status(404).json({
          message:
            "User account not found.",
        });
      }

      const refreshed =
        buildResumeFromProfile(
          user,
          resume.title,
          resume.targetRole
        );

      resume.professionalTitle =
        refreshed.professionalTitle;

      resume.professionalSummary =
        refreshed.professionalSummary;

      resume.skills =
        refreshed.skills;

      resume.experience =
        refreshed.experience;

      resume.education =
        refreshed.education;

      resume.projects =
        refreshed.projects;

      resume.certifications =
        refreshed.certifications;

      resume.languages =
        refreshed.languages;

      resume.awards =
        refreshed.awards;

      resume.sectionVisibility =
        refreshed.sectionVisibility;

      const updatedResume =
        await resume.save();

      return res.status(200).json({
        message:
          "Resume refreshed from career profile.",
        resume:
          updatedResume,
      });
    } catch (error) {
      console.error(
        "Refresh resume error:",
        error
      );

      return res.status(500).json({
        message:
          "Unable to refresh resume.",
      });
    }
  };

const deleteResume = async (
  req,
  res
) => {
  try {
    const resume =
      await Resume.findOne({
        _id: req.params.id,
        user: req.user._id,
      });

    if (!resume) {
      return res.status(404).json({
        message:
          "Resume not found.",
      });
    }

    await resume.deleteOne();

    return res.status(200).json({
      message:
        "Resume deleted successfully.",
    });
  } catch (error) {
    console.error(
      "Delete resume error:",
      error
    );

    return res.status(500).json({
      message:
        "Unable to delete resume.",
    });
  }
};

module.exports = {
  createResume,
  getResumes,
  getResumeById,
  updateResume,
  duplicateResume,
  refreshResumeFromProfile,
  deleteResume,
};