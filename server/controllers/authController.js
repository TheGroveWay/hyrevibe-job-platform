const User = require("../models/User");
const generateToken = require("../utils/generateToken");

const registerUser = async (req, res) => {
  try {
    const { firstName, lastName, email, password } = req.body;

    if (!firstName || !lastName || !email || !password) {
      return res.status(400).json({
        message: "Please complete all required fields.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      return res.status(409).json({
        message: "An account with this email already exists.",
      });
    }

    const user = await User.create({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: normalizedEmail,
      password,
    });

    return res.status(201).json({
      message: "Account created successfully.",
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Registration error:", error);

    if (error.name === "ValidationError") {
      const validationMessages = Object.values(error.errors).map(
        (validationError) => validationError.message
      );

      return res.status(400).json({
        message: validationMessages[0],
        errors: validationMessages,
      });
    }

    return res.status(500).json({
      message: "Unable to create the account. Please try again.",
    });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Please enter your email and password.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const user = await User.findOne({
      email: normalizedEmail,
    }).select("+password");

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password.",
      });
    }

    const passwordMatches = await user.comparePassword(password);

    if (!passwordMatches) {
      return res.status(401).json({
        message: "Invalid email or password.",
      });
    }

    const token = generateToken(user._id);

    return res.status(200).json({
      message: "Login successful.",
      token,
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Login error:", error);

    return res.status(500).json({
      message: "Unable to log in. Please try again.",
    });
  }
};

const getCurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        message: "User account not found.",
      });
    }

    return res.status(200).json({
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        profile: user.profile,
      },
    });
  } catch (error) {
    console.error("Get current user error:", error);

    return res.status(500).json({
      message: "Unable to load your profile.",
    });
  }
};

const cleanStringArray = (values) => {
  if (!Array.isArray(values)) {
    return [];
  }

  return values
    .map((value) => String(value).trim())
    .filter(Boolean);
};

const cleanExperience = (experience) => {
  if (!Array.isArray(experience)) {
    return [];
  }

  return experience.map((item) => ({
    company: item.company?.trim() || "",
    position: item.position?.trim() || "",
    location: item.location?.trim() || "",
    startDate: item.startDate || "",
    endDate: item.currentRole ? "" : item.endDate || "",
    currentRole: Boolean(item.currentRole),
    description: item.description?.trim() || "",
    bullets: cleanStringArray(item.bullets),
  }));
};

const cleanEducation = (education) => {
  if (!Array.isArray(education)) {
    return [];
  }

  return education.map((item) => ({
    school: item.school?.trim() || "",
    program: item.program?.trim() || "",
    credential: item.credential?.trim() || "",
    location: item.location?.trim() || "",
    startDate: item.startDate || "",
    endDate: item.currentlyStudying ? "" : item.endDate || "",
    currentlyStudying: Boolean(item.currentlyStudying),
    expectedGraduation: item.expectedGraduation || "",
    gpa: item.gpa?.trim() || "",
    honours: item.honours?.trim() || "",
    relevantCoursework: cleanStringArray(item.relevantCoursework),
    description: item.description?.trim() || "",
  }));
};

const cleanProjects = (projects) => {
  if (!Array.isArray(projects)) {
    return [];
  }

  return projects.map((item) => ({
    name: item.name?.trim() || "",
    role: item.role?.trim() || "",
    description: item.description?.trim() || "",
    bullets: cleanStringArray(item.bullets),
    technologies: cleanStringArray(item.technologies),
    projectUrl: item.projectUrl?.trim() || "",
    githubUrl: item.githubUrl?.trim() || "",
    startDate: item.startDate || "",
    endDate: item.endDate || "",
  }));
};

const cleanCertifications = (certifications) => {
  if (!Array.isArray(certifications)) {
    return [];
  }

  return certifications.map((item) => ({
    name: item.name?.trim() || "",
    issuingOrganization:
      item.issuingOrganization?.trim() || "",
    issueDate: item.issueDate || "",
    expirationDate: item.expirationDate || "",
    credentialId: item.credentialId?.trim() || "",
    credentialUrl: item.credentialUrl?.trim() || "",
  }));
};

const cleanLanguages = (languages) => {
  if (!Array.isArray(languages)) {
    return [];
  }

  const allowedProficiencies = [
    "Basic",
    "Conversational",
    "Professional",
    "Fluent",
    "Native",
  ];

  return languages.map((item) => ({
    name: item.name?.trim() || "",
    proficiency: allowedProficiencies.includes(item.proficiency)
      ? item.proficiency
      : "Conversational",
  }));
};

const cleanAwards = (awards) => {
  if (!Array.isArray(awards)) {
    return [];
  }

  return awards.map((item) => ({
    name: item.name?.trim() || "",
    issuer: item.issuer?.trim() || "",
    date: item.date || "",
    description: item.description?.trim() || "",
  }));
};

const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        message: "User account not found.",
      });
    }

    const {
      firstName,
      lastName,
      phone,
      city,
      province,
      country,
      linkedinUrl,
      portfolioUrl,
      githubUrl,
      professionalTitle,
      professionalSummary,
      skills,
      experience,
      education,
      projects,
      certifications,
      languages,
      awards,
      sectionVisibility,
    } = req.body;

    if (firstName !== undefined) {
      user.firstName = firstName.trim();
    }

    if (lastName !== undefined) {
      user.lastName = lastName.trim();
    }

    const currentProfile = user.profile || {};

    user.profile = {
      phone: phone ?? currentProfile.phone ?? "",
      city: city ?? currentProfile.city ?? "",
      province: province ?? currentProfile.province ?? "",
      country: country ?? currentProfile.country ?? "",
      linkedinUrl:
        linkedinUrl ?? currentProfile.linkedinUrl ?? "",
      portfolioUrl:
        portfolioUrl ?? currentProfile.portfolioUrl ?? "",
      githubUrl: githubUrl ?? currentProfile.githubUrl ?? "",
      professionalTitle:
        professionalTitle ??
        currentProfile.professionalTitle ??
        "",
      professionalSummary:
        professionalSummary ??
        currentProfile.professionalSummary ??
        "",

      skills:
        skills !== undefined
          ? cleanStringArray(skills)
          : currentProfile.skills || [],

      experience:
        experience !== undefined
          ? cleanExperience(experience)
          : currentProfile.experience || [],

      education:
        education !== undefined
          ? cleanEducation(education)
          : currentProfile.education || [],

      projects:
        projects !== undefined
          ? cleanProjects(projects)
          : currentProfile.projects || [],

      certifications:
        certifications !== undefined
          ? cleanCertifications(certifications)
          : currentProfile.certifications || [],

      languages:
        languages !== undefined
          ? cleanLanguages(languages)
          : currentProfile.languages || [],

      awards:
        awards !== undefined
          ? cleanAwards(awards)
          : currentProfile.awards || [],

      sectionVisibility: {
        summary:
          sectionVisibility?.summary ??
          currentProfile.sectionVisibility?.summary ??
          true,

        skills:
          sectionVisibility?.skills ??
          currentProfile.sectionVisibility?.skills ??
          true,

        experience:
          sectionVisibility?.experience ??
          currentProfile.sectionVisibility?.experience ??
          true,

        education:
          sectionVisibility?.education ??
          currentProfile.sectionVisibility?.education ??
          true,

        projects:
          sectionVisibility?.projects ??
          currentProfile.sectionVisibility?.projects ??
          true,

        certifications:
          sectionVisibility?.certifications ??
          currentProfile.sectionVisibility?.certifications ??
          true,

        languages:
          sectionVisibility?.languages ??
          currentProfile.sectionVisibility?.languages ??
          true,

        awards:
          sectionVisibility?.awards ??
          currentProfile.sectionVisibility?.awards ??
          true,
      },
    };

    const updatedUser = await user.save();

    return res.status(200).json({
      message: "Profile updated successfully.",
      user: {
        id: updatedUser._id,
        firstName: updatedUser.firstName,
        lastName: updatedUser.lastName,
        email: updatedUser.email,
        profile: updatedUser.profile,
      },
    });
  } catch (error) {
    console.error("Update profile error:", error);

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
      message: "Unable to update your profile.",
    });
  }
};

module.exports = {
  registerUser,
  loginUser,
  getCurrentUser,
  updateProfile,
};