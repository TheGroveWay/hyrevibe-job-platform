const express = require("express");

const {
  createResume,
  getResumes,
  getResumeById,
  updateResume,
  duplicateResume,
  refreshResumeFromProfile,
  deleteResume,
} = require("../controllers/resumeController");

const {
  protect,
} = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect);

router
  .route("/")
  .post(createResume)
  .get(getResumes);

router
  .route("/:id")
  .get(getResumeById)
  .put(updateResume)
  .delete(deleteResume);

router.post(
  "/:id/duplicate",
  duplicateResume
);

router.post(
  "/:id/refresh-profile",
  refreshResumeFromProfile
);

module.exports = router;