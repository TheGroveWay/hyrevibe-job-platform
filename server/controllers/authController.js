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
    } = req.body;

    if (firstName !== undefined) {
      user.firstName = firstName.trim();
    }

    if (lastName !== undefined) {
      user.lastName = lastName.trim();
    }

    user.profile = {
      phone: phone ?? user.profile?.phone ?? "",
      city: city ?? user.profile?.city ?? "",
      province: province ?? user.profile?.province ?? "",
      country: country ?? user.profile?.country ?? "",
      linkedinUrl: linkedinUrl ?? user.profile?.linkedinUrl ?? "",
      portfolioUrl: portfolioUrl ?? user.profile?.portfolioUrl ?? "",
      githubUrl: githubUrl ?? user.profile?.githubUrl ?? "",
      professionalTitle:
        professionalTitle ?? user.profile?.professionalTitle ?? "",
      professionalSummary:
        professionalSummary ?? user.profile?.professionalSummary ?? "",
      skills: Array.isArray(skills)
        ? skills
            .map((skill) => String(skill).trim())
            .filter(Boolean)
        : user.profile?.skills ?? [],
      experience: Array.isArray(experience)
        ? experience
        : user.profile?.experience ?? [],
      education: Array.isArray(education)
        ? education
        : user.profile?.education ?? [],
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