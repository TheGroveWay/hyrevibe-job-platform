const mongoose = require("mongoose");

const coverLetterSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    application: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Application",
      default: null,
    },

    company: {
      type: String,
      required: [true, "Company name is required."],
      trim: true,
      maxlength: 120,
    },

    position: {
      type: String,
      required: [true, "Job position is required."],
      trim: true,
      maxlength: 120,
    },

    hiringManager: {
      type: String,
      trim: true,
      maxlength: 120,
      default: "",
    },

    jobDescription: {
      type: String,
      trim: true,
      maxlength: 10000,
      default: "",
    },

    content: {
      type: String,
      required: [true, "Cover-letter content is required."],
      trim: true,
      maxlength: 15000,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "CoverLetter",
  coverLetterSchema
);