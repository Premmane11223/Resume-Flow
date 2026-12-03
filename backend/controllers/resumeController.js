const Resume = require("../models/Resume");

// CREATE RESUME
const createResume = async (req, res) => {
  try {
    const { personalInfo, education, experience, skills, projects } = req.body;

    if (!personalInfo || !personalInfo.fullName) {
      return res.status(400).json({ message: "Please provide your full name." });
    }

    const resume = await Resume.create({
      user: req.user._id,
      personalInfo,
      education: education || [],
      experience: experience || [],
      skills: skills || [],
      projects: projects || []
    });

    res.status(201).json({
      message: "Resume saved successfully!",
      resume
    });
  } catch (error) {
    console.error("Create Resume Error:", error);
    res.status(500).json({ message: "Failed to save resume." });
  }
};

// GET ALL RESUMES
const getResumes = async (req, res) => {
  try {
    const resumes = await Resume.find({ user: req.user._id })
      .sort({ createdAt: -1 });

    res.status(200).json({ resumes });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch resumes." });
  }
};

// GET SINGLE RESUME
const getResumeById = async (req, res) => {
  try {
    const resume = await Resume.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!resume) {
      return res.status(404).json({ message: "Resume not found." });
    }

    res.status(200).json({ resume });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch resume." });
  }
};

// UPDATE RESUME
const updateResume = async (req, res) => {
  try {
    const { personalInfo, education, experience, skills, projects } = req.body;

    const resume = await Resume.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user._id
      },
      {
        personalInfo,
        education: education || [],
        experience: experience || [],
        skills: skills || [],
        projects: projects || []
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!resume) {
      return res.status(404).json({ message: "Resume not found." });
    }

    res.status(200).json({
      message: "Resume updated successfully!",
      resume
    });
  } catch (error) {
    console.error("Update Resume Error:", error);
    res.status(500).json({ message: "Failed to update resume." });
  }
};

// DELETE RESUME
const deleteResume = async (req, res) => {
  try {
    const resume = await Resume.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id
    });

    if (!resume) {
      return res.status(404).json({ message: "Resume not found." });
    }

    res.status(200).json({ message: "Resume deleted successfully." });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete resume." });
  }
};

module.exports = {
  createResume,
  getResumes,
  getResumeById,
  updateResume,
  deleteResume
};