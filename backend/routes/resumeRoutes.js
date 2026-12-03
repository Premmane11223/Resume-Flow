const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createResume,
  getResumes,
  getResumeById,
  updateResume,
  deleteResume
} = require("../controllers/resumeController");

router.post("/", protect, createResume);
router.get("/", protect, getResumes);
router.get("/:id", protect, getResumeById);
router.put("/:id", protect, updateResume);
router.delete("/:id", protect, deleteResume);

module.exports = router;