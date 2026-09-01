const express = require("express");

const {
  createCoverLetter,
  getCoverLetters,
  updateCoverLetter,
  deleteCoverLetter,
} = require("../controllers/coverLetterController");

const {
  protect,
} = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect);

router
  .route("/")
  .post(createCoverLetter)
  .get(getCoverLetters);

router
  .route("/:id")
  .put(updateCoverLetter)
  .delete(deleteCoverLetter);

module.exports = router;