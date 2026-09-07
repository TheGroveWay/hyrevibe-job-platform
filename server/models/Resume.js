const mongoose = require("mongoose");

const resumeExperienceSchema = new mongoose.Schema(
  {
    sourceId: {
      type: String,
      default: "",
    },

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

    description: {
      type: String,
      trim: true,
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

const resumeEducationSchema = new mongoose.Schema(
  {
    sourceId: {
      type: String,
      default: "",
    },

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
      default: "",
    },

    relevantCoursework: {
      type: [String],
      default: [],
    },

    description: {
      type: String,
      trim: true,
      default: "",
    },
  },
  {
    _id: true,
  }
);

const resumeProjectSchema = new mongoose.Schema(
  {
    sourceId: {
      type: String,
      default: "",
    },

    name: {
      type: String,
      trim: true,
      default: "",
    },

    role: {
      type: String,
      trim: true,
      default: "",
    },

    description: {
      type: String,
      trim: true,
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

const resumeCertificationSchema = new mongoose.Schema(
  {
    sourceId: {
      type: String,
      default: "",
    },

    name: {
      type: String,
      trim: true,
      default: "",
    },

    issuingOrganization: {
      type: String,
      trim: true,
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

const resumeLanguageSchema = new mongoose.Schema(
  {
    sourceId: {
      type: String,
      default: "",
    },

    name: {
      type: String,
      trim: true,
      default: "",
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

const resumeAwardSchema = new mongoose.Schema(
  {
    sourceId: {
      type: String,
      default: "",
    },

    name: {
      type: String,
      trim: true,
      default: "",
    },

    issuer: {
      type: String,
      trim: true,
      default: "",
    },

    date: {
      type: String,
      default: "",
    },

    description: {
      type: String,
      trim: true,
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

const resumeSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    title: {
      type: String,
      required: [true, "Resume title is required."],
      trim: true,
      maxlength: 120,
    },

    targetRole: {
      type: String,
      trim: true,
      maxlength: 150,
      default: "",
    },

    professionalTitle: {
      type: String,
      trim: true,
      maxlength: 150,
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
      type: [resumeExperienceSchema],
      default: [],
    },

    education: {
      type: [resumeEducationSchema],
      default: [],
    },

    projects: {
      type: [resumeProjectSchema],
      default: [],
    },

    certifications: {
      type: [resumeCertificationSchema],
      default: [],
    },

    languages: {
      type: [resumeLanguageSchema],
      default: [],
    },

    awards: {
      type: [resumeAwardSchema],
      default: [],
    },

    sectionVisibility: {
      type: sectionVisibilitySchema,
      default: () => ({}),
    },

    template: {
      type: String,
      enum: [
        "classic",
        "modern",
        "compact",
      ],
      default: "classic",
    },

    isDefault: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Resume",
  resumeSchema
);