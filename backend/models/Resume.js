const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    personalInfo: {
      fullName: String,
      jobTitle: String,
      email: String,
      phone: String,
      location: String,
      linkedin: String,
      github: String,
      summary: String
    },

    education: [
      {
        degree: String,
        institution: String,
        location: String,
        startYear: String,
        endYear: String,
        grade: String
      }
    ],

    experience: [
      {
        jobTitle: String,
        company: String,
        location: String,
        startDate: String,
        endDate: String,
        description: String
      }
    ],

    skills: [String],

    projects: [
      {
        name: String,
        technologies: String,
        description: String
      }
    ]
  },
  { timestamps: true }
);

module.exports = mongoose.model("Resume", resumeSchema);