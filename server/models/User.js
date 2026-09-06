const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const experienceSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      trim: true,
      default: "",
    },

    position: {
      type: String,
      trim: true,
      default: "",
    },

    location: {
      type: String,
      trim: true,
      default: "",
    },

    startDate: {
      type: String,
      default: "",
    },

    endDate: {
      type: String,
      default: "",
    },

    currentRole: {
      type: Boolean,
      default: false,
    },

    // Retained for compatibility with existing profiles.
    description: {
      type: String,
      trim: true,
      maxlength: 4000,
      default: "",
    },

    bullets: {
      type: [String],
      default: [],
    },
  },
  {
    _id: true,
  }
);

const educationSchema = new mongoose.Schema(
  {
    school: {
      type: String,
      trim: true,
      default: "",
    },

    program: {
      type: String,
      trim: true,
      default: "",
    },

    credential: {
      type: String,
      trim: true,
      default: "",
    },

    location: {
      type: String,
      trim: true,
      default: "",
    },

    startDate: {
      type: String,
      default: "",
    },

    endDate: {
      type: String,
      default: "",
    },

    currentlyStudying: {
      type: Boolean,
      default: false,
    },

    expectedGraduation: {
      type: String,
      default: "",
    },

    gpa: {
      type: String,
      trim: true,
      default: "",
    },

    honours: {
      type: String,
      trim: true,
      maxlength: 500,
      default: "",
    },

    relevantCoursework: {
      type: [String],
      default: [],
    },

    description: {
      type: String,
      trim: true,
      maxlength: 2000,
      default: "",
    },
  },
  {
    _id: true,
  }
);

const projectSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Project name is required."],
      trim: true,
      maxlength: 150,
    },

    role: {
      type: String,
      trim: true,
      maxlength: 120,
      default: "",
    },

    description: {
      type: String,
      trim: true,
      maxlength: 2500,
      default: "",
    },

    bullets: {
      type: [String],
      default: [],
    },

    technologies: {
      type: [String],
      default: [],
    },

    projectUrl: {
      type: String,
      trim: true,
      default: "",
    },

    githubUrl: {
      type: String,
      trim: true,
      default: "",
    },

    startDate: {
      type: String,
      default: "",
    },

    endDate: {
      type: String,
      default: "",
    },
  },
  {
    _id: true,
  }
);

const certificationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Certification name is required."],
      trim: true,
      maxlength: 180,
    },

    issuingOrganization: {
      type: String,
      trim: true,
      maxlength: 180,
      default: "",
    },

    issueDate: {
      type: String,
      default: "",
    },

    expirationDate: {
      type: String,
      default: "",
    },

    credentialId: {
      type: String,
      trim: true,
      default: "",
    },

    credentialUrl: {
      type: String,
      trim: true,
      default: "",
    },
  },
  {
    _id: true,
  }
);

const languageSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Language name is required."],
      trim: true,
      maxlength: 80,
    },

    proficiency: {
      type: String,
      enum: [
        "Basic",
        "Conversational",
        "Professional",
        "Fluent",
        "Native",
      ],
      default: "Conversational",
    },
  },
  {
    _id: true,
  }
);

const awardSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Award name is required."],
      trim: true,
      maxlength: 180,
    },

    issuer: {
      type: String,
      trim: true,
      maxlength: 180,
      default: "",
    },

    date: {
      type: String,
      default: "",
    },

    description: {
      type: String,
      trim: true,
      maxlength: 1200,
      default: "",
    },
  },
  {
    _id: true,
  }
);

const sectionVisibilitySchema = new mongoose.Schema(
  {
    summary: {
      type: Boolean,
      default: true,
    },

    skills: {
      type: Boolean,
      default: true,
    },

    experience: {
      type: Boolean,
      default: true,
    },

    education: {
      type: Boolean,
      default: true,
    },

    projects: {
      type: Boolean,
      default: true,
    },

    certifications: {
      type: Boolean,
      default: true,
    },

    languages: {
      type: Boolean,
      default: true,
    },

    awards: {
      type: Boolean,
      default: true,
    },
  },
  {
    _id: false,
  }
);

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: [true, "First name is required."],
      trim: true,
      maxlength: [50, "First name cannot exceed 50 characters."],
    },

    lastName: {
      type: String,
      required: [true, "Last name is required."],
      trim: true,
      maxlength: [50, "Last name cannot exceed 50 characters."],
    },

    email: {
      type: String,
      required: [true, "Email address is required."],
      unique: true,
      trim: true,
      lowercase: true,
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        "Please enter a valid email address.",
      ],
    },

    password: {
      type: String,
      required: [true, "Password is required."],
      minlength: [8, "Password must contain at least 8 characters."],
      select: false,
    },

    profile: {
      phone: {
        type: String,
        trim: true,
        default: "",
      },

      city: {
        type: String,
        trim: true,
        default: "",
      },

      province: {
        type: String,
        trim: true,
        default: "",
      },

      country: {
        type: String,
        trim: true,
        default: "",
      },

      linkedinUrl: {
        type: String,
        trim: true,
        default: "",
      },

      portfolioUrl: {
        type: String,
        trim: true,
        default: "",
      },

      githubUrl: {
        type: String,
        trim: true,
        default: "",
      },

      professionalTitle: {
        type: String,
        trim: true,
        maxlength: 120,
        default: "",
      },

      professionalSummary: {
        type: String,
        trim: true,
        maxlength: 2500,
        default: "",
      },

      skills: {
        type: [String],
        default: [],
      },

      experience: {
        type: [experienceSchema],
        default: [],
      },

      education: {
        type: [educationSchema],
        default: [],
      },

      projects: {
        type: [projectSchema],
        default: [],
      },

      certifications: {
        type: [certificationSchema],
        default: [],
      },

      languages: {
        type: [languageSchema],
        default: [],
      },

      awards: {
        type: [awardSchema],
        default: [],
      },

      sectionVisibility: {
        type: sectionVisibilitySchema,
        default: () => ({}),
      },
    },
  },
  {
    timestamps: true,
  }
);

userSchema.pre("save", async function hashPassword() {
  if (!this.isModified("password")) {
    return;
  }

  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
});

userSchema.methods.comparePassword = async function comparePassword(
  enteredPassword
) {
  return bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model("User", userSchema);