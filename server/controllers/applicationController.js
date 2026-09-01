const Application = require("../models/Application");

const createApplication = async (req, res) => {
  try {
    const {
      company,
      position,
      location,
      jobUrl,
      status,
      dateApplied,
      notes,
    } = req.body;

    if (!company || !position) {
      return res.status(400).json({
        message: "Company and position are required.",
      });
    }

    const application = await Application.create({
      user: req.user._id,
      company,
      position,
      location,
      jobUrl,
      status,
      dateApplied: dateApplied || null,
      notes,
    });

    return res.status(201).json({
      message: "Application added successfully.",
      application,
    });
  } catch (error) {
    console.error("Create application error:", error);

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
      message: "Unable to add the application.",
    });
  }
};

const getApplications = async (req, res) => {
  try {
    const applications = await Application.find({
      user: req.user._id,
    }).sort({
      createdAt: -1,
    });

    return res.status(200).json({
      applications,
    });
  } catch (error) {
    console.error("Get applications error:", error);

    return res.status(500).json({
      message: "Unable to load applications.",
    });
  }
};

const getApplicationById = async (req, res) => {
  try {
    const application = await Application.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!application) {
      return res.status(404).json({
        message: "Application not found.",
      });
    }

    return res.status(200).json({
      application,
    });
  } catch (error) {
    return res.status(404).json({
      message: "Application not found.",
    });
  }
};

const updateApplication = async (req, res) => {
  try {
    const application = await Application.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!application) {
      return res.status(404).json({
        message: "Application not found.",
      });
    }

    const allowedFields = [
      "company",
      "position",
      "location",
      "jobUrl",
      "status",
      "dateApplied",
      "notes",
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        application[field] = req.body[field];
      }
    });

    const updatedApplication = await application.save();

    return res.status(200).json({
      message: "Application updated successfully.",
      application: updatedApplication,
    });
  } catch (error) {
    console.error("Update application error:", error);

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
      message: "Unable to update the application.",
    });
  }
};

const deleteApplication = async (req, res) => {
  try {
    const application = await Application.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!application) {
      return res.status(404).json({
        message: "Application not found.",
      });
    }

    await application.deleteOne();

    return res.status(200).json({
      message: "Application deleted successfully.",
    });
  } catch (error) {
    return res.status(404).json({
      message: "Application not found.",
    });
  }
};

module.exports = {
  createApplication,
  getApplications,
  getApplicationById,
  updateApplication,
  deleteApplication,
};