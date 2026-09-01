const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    company: {
      type: String,
      required: [true, "Company name is required."],
      trim: true,
      maxlength: [120, "Company name cannot exceed 120 characters."],
    },

    position: {
      type: String,
      required: [true, "Job position is required."],
      trim: true,
      maxlength: [120, "Position cannot exceed 120 characters."],
    },

    location: {
      type: String,
      trim: true,
      maxlength: [120, "Location cannot exceed 120 characters."],
      default: "",
    },

    jobUrl: {
      type: String,
      trim: true,
      default: "",
    },

    status: {
      type: String,
      enum: [
        "Interested",
        "Applied",
        "Interview",
        "Offer",
        "Rejected",
      ],
      default: "Interested",
    },

    dateApplied: {
      type: Date,
      default: null,
    },

    notes: {
      type: String,
      trim: true,
      maxlength: [2000, "Notes cannot exceed 2000 characters."],
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Application",
  applicationSchema
);