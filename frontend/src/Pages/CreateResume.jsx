import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  FileText,
  User,
  Mail,
  Phone,
  MapPin,
  Plus,
  Trash2,
  Briefcase,
  GraduationCap,
  Code,
  FolderKanban,
  Link,
  Save,
  Download,
} from "lucide-react";
import API from "../Services/api";
import html2pdf from "html2pdf.js";

function CreateResume() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = Boolean(id);

  const previewRef = useRef(null);

  const [selectedTemplate, setSelectedTemplate] = useState("modern");

  const [saving, setSaving] = useState(false);
  const [loadingResume, setLoadingResume] = useState(isEditing);

  const [formData, setFormData] = useState({
    fullName: "",
    jobTitle: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    github: "",
    summary: "",
    skills: "",
  });

  const [education, setEducation] = useState([
    {
      degree: "",
      institution: "",
      location: "",
      startYear: "",
      endYear: "",
      grade: "",
    },
  ]);

  const [experience, setExperience] = useState([
    {
      jobTitle: "",
      company: "",
      location: "",
      startDate: "",
      endDate: "",
      description: "",
    },
  ]);

  const [projects, setProjects] = useState([
    {
      name: "",
      technologies: "",
      description: "",
      link: "",
    },
  ]);

  // Download resume as A4 PDF
  const handleDownloadPDF = () => {
    if (!previewRef.current) return;

    const safeName = (formData.fullName || "Resume")
      .trim()
      .replace(/[^a-z0-9-_ ]/gi, "")
      .replace(/\s+/g, "_");

    const options = {
      margin: [8, 8, 8, 8],
      filename: `${safeName}_Resume.pdf`,

      image: {
        type: "jpeg",
        quality: 0.98,
      },

      html2canvas: {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff",
        scrollY: 0,
      },

      jsPDF: {
        unit: "mm",
        format: "a4",
        orientation: "portrait",
      },

      pagebreak: {
        mode: ["css", "legacy"],
      },
    };

    html2pdf()
      .set(options)
      .from(previewRef.current)
      .save();
  };

  // Load an existing resume when editing
  useEffect(() => {
    if (!id) return;

    const loadResume = async () => {
      try {
        setLoadingResume(true);

        const response = await API.get(`/resumes/${id}`);
        const resume = response.data.resume;

        if (!resume) {
          alert("Resume not found.");
          navigate("/dashboard");
          return;
        }

        const personal = resume.personalInfo || {};

        setFormData({
          fullName: personal.fullName || "",
          jobTitle: personal.jobTitle || "",
          email: personal.email || "",
          phone: personal.phone || "",
          location: personal.location || "",
          linkedin: personal.linkedin || "",
          github: personal.github || "",
          summary: personal.summary || "",
          skills: Array.isArray(resume.skills)
            ? resume.skills.join(", ")
            : "",
        });

        setEducation(
          resume.education?.length
            ? resume.education.map((item) => ({
                degree: item.degree || "",
                institution: item.institution || "",
                location: item.location || "",
                startYear: item.startYear || "",
                endYear: item.endYear || "",
                grade: item.grade || "",
              }))
            : [
                {
                  degree: "",
                  institution: "",
                  location: "",
                  startYear: "",
                  endYear: "",
                  grade: "",
                },
              ]
        );

        setExperience(
          resume.experience?.length
            ? resume.experience.map((item) => ({
                jobTitle: item.jobTitle || "",
                company: item.company || "",
                location: item.location || "",
                startDate: item.startDate || "",
                endDate: item.endDate || "",
                description: item.description || "",
              }))
            : [
                {
                  jobTitle: "",
                  company: "",
                  location: "",
                  startDate: "",
                  endDate: "",
                  description: "",
                },
              ]
        );

        setProjects(
          resume.projects?.length
            ? resume.projects.map((item) => ({
                name: item.name || "",
                technologies: item.technologies || "",
                description: item.description || "",
                link: item.link || "",
              }))
            : [
                {
                  name: "",
                  technologies: "",
                  description: "",
                  link: "",
                },
              ]
        );
      } catch (error) {
        console.error("Load resume error:", error);

        if (error.response?.status === 401) {
          alert("Your session has expired. Please log in again.");

          localStorage.removeItem("token");
          localStorage.removeItem("user");

          navigate("/login");
        } else {
          alert(
            error.response?.data?.message ||
              "Unable to load this resume."
          );

          navigate("/dashboard");
        }
      } finally {
        setLoadingResume(false);
      }
    };

    loadResume();
  }, [id, navigate]);

  // Handle personal information
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle education changes
  const handleEducationChange = (index, e) => {
    const { name, value } = e.target;

    setEducation((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, [name]: value } : item
      )
    );
  };

  const addEducation = () => {
    setEducation((prev) => [
      ...prev,
      {
        degree: "",
        institution: "",
        location: "",
        startYear: "",
        endYear: "",
        grade: "",
      },
    ]);
  };

  const removeEducation = (index) => {
    setEducation((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  // Handle experience changes
  const handleExperienceChange = (index, e) => {
    const { name, value } = e.target;

    setExperience((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, [name]: value } : item
      )
    );
  };

  const addExperience = () => {
    setExperience((prev) => [
      ...prev,
      {
        jobTitle: "",
        company: "",
        location: "",
        startDate: "",
        endDate: "",
        description: "",
      },
    ]);
  };

  const removeExperience = (index) => {
    setExperience((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  // Handle project changes
  const handleProjectChange = (index, e) => {
    const { name, value } = e.target;

    setProjects((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, [name]: value } : item
      )
    );
  };

  const addProject = () => {
    setProjects((prev) => [
      ...prev,
      {
        name: "",
        technologies: "",
        description: "",
        link: "",
      },
    ]);
  };

  const removeProject = (index) => {
    setProjects((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  // Save resume to MongoDB
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.fullName.trim()) {
      alert("Please enter your full name.");
      return;
    }

    if (!formData.jobTitle.trim()) {
      alert("Please enter your job title.");
      return;
    }

    if (!formData.email.trim()) {
      alert("Please enter your email.");
      return;
    }

    const skillsList = formData.skills
      .split(",")
      .map((skill) => skill.trim())
      .filter(Boolean);

    const cleanEducation = education.filter(
      (item) =>
        item.degree.trim() ||
        item.institution.trim() ||
        item.grade.trim()
    );

    const cleanExperience = experience.filter(
      (item) =>
        item.jobTitle.trim() ||
        item.company.trim() ||
        item.description.trim()
    );

    const cleanProjects = projects.filter(
      (item) =>
        item.name.trim() ||
        item.technologies.trim() ||
        item.description.trim()
    );

    try {
      setSaving(true);

      const resumePayload = {
        personalInfo: {
          fullName: formData.fullName,
          jobTitle: formData.jobTitle,
          email: formData.email,
          phone: formData.phone,
          location: formData.location,
          linkedin: formData.linkedin,
          github: formData.github,
          summary: formData.summary,
        },

        education: cleanEducation,
        experience: cleanExperience,
        skills: skillsList,
        projects: cleanProjects,
      };

      const response = isEditing
        ? await API.put(`/resumes/${id}`, resumePayload)
        : await API.post("/resumes", resumePayload);

      alert(
        response.data.message ||
          (isEditing
            ? "Resume updated successfully!"
            : "Resume saved successfully!")
      );

      navigate("/dashboard");
    } catch (error) {
      console.error("Resume save error:", error);

      if (error.response?.status === 401) {
        alert("Your session has expired. Please log in again.");

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login");
      } else {
        alert(
          error.response?.data?.message ||
            "Unable to save resume. Please try again."
        );
      }
    } finally {
      setSaving(false);
    }
  };

  if (loadingResume) {
    return (
      <div className="builder-container">
        <div className="empty-state">
          <p>Loading your resume...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="builder-container">

      {/* Header */}
      <header className="builder-header">
        <button
          type="button"
          className="back-button"
          onClick={() => navigate("/dashboard")}
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </button>

        <div className="dashboard-logo">
          <FileText size={23} />
          <span>ResumeFlow</span>
        </div>

        <div className="header-right">
          <span className="live-indicator">
            <span></span>
            Live Preview
          </span>
        </div>
      </header>

      <main className="builder-main">

        <div className="builder-heading">
          <div>
            <h1>
              {isEditing
                ? "Edit Your Resume"
                : "Create Your Resume"}
            </h1>

            <p>
              Build a professional resume that helps you stand out.
            </p>
          </div>
        </div>

        <div className="builder-grid">

          {/* LEFT SIDE - FORM */}
          <form
            className="builder-form"
            onSubmit={handleSubmit}
          >

            {/* Personal Information */}
            <section className="form-section">

              <div className="form-section-heading">
                <User size={20} />

                <div>
                  <h2>Personal Information</h2>
                  <p>Enter your basic contact information.</p>
                </div>
              </div>

              <div className="form-row">

                <div className="form-field">
                  <label>Full Name *</label>

                  <input
                    type="text"
                    name="fullName"
                    placeholder="e.g. Prem Mane"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Professional Title *</label>

                  <input
                    type="text"
                    name="jobTitle"
                    placeholder="e.g. Computer Engineering Student"
                    value={formData.jobTitle}
                    onChange={handleChange}
                    required
                  />
                </div>

              </div>

              <div className="form-row">

                <div className="form-field">
                  <label>Email Address *</label>

                  <input
                    type="email"
                    name="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Phone Number</label>

                  <input
                    type="tel"
                    name="phone"
                    placeholder="+91 9876543210"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>

              </div>

              <div className="form-field">
                <label>Location</label>

                <input
                  type="text"
                  name="location"
                  placeholder="Mumbai, India"
                  value={formData.location}
                  onChange={handleChange}
                />
              </div>

              <div className="form-row">

                <div className="form-field">
                  <label>LinkedIn Profile</label>

                  <input
                    type="url"
                    name="linkedin"
                    placeholder="https://linkedin.com/in/username"
                    value={formData.linkedin}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-field">
                  <label>GitHub Profile</label>

                  <input
                    type="url"
                    name="github"
                    placeholder="https://github.com/username"
                    value={formData.github}
                    onChange={handleChange}
                  />
                </div>

              </div>

              <div className="form-field">
                <label>Professional Summary</label>

                <textarea
                  name="summary"
                  rows="4"
                  placeholder="Write a short professional summary about yourself..."
                  value={formData.summary}
                  onChange={handleChange}
                />
              </div>

            </section>

            {/* Education */}
            <section className="form-section education-form-section">

              <div className="form-section-heading">
                <GraduationCap size={20} />

                <div>
                  <h2>Education</h2>
                  <p>Add your academic qualifications.</p>
                </div>
              </div>

              {education.map((item, index) => (
                <div className="education-card" key={index}>

                  <div className="education-card-header">
                    <h3>Education {index + 1}</h3>

                    {education.length > 1 && (
                      <button
                        type="button"
                        className="remove-education"
                        onClick={() => removeEducation(index)}
                      >
                        <Trash2 size={16} />
                        Remove
                      </button>
                    )}
                  </div>

                  <div className="form-field">
                    <label>Degree / Qualification</label>

                    <input
                      name="degree"
                      placeholder="e.g. B.E. Computer Engineering"
                      value={item.degree}
                      onChange={(e) =>
                        handleEducationChange(index, e)
                      }
                    />
                  </div>

                  <div className="form-field">
                    <label>Institution</label>

                    <input
                      name="institution"
                      placeholder="College / University name"
                      value={item.institution}
                      onChange={(e) =>
                        handleEducationChange(index, e)
                      }
                    />
                  </div>

                  <div className="form-field">
                    <label>Location</label>

                    <input
                      name="location"
                      placeholder="Mumbai, India"
                      value={item.location}
                      onChange={(e) =>
                        handleEducationChange(index, e)
                      }
                    />
                  </div>

                  <div className="form-row">

                    <div className="form-field">
                      <label>Start Year</label>

                      <input
                        name="startYear"
                        placeholder="2023"
                        value={item.startYear}
                        onChange={(e) =>
                          handleEducationChange(index, e)
                        }
                      />
                    </div>

                    <div className="form-field">
                      <label>End Year</label>

                      <input
                        name="endYear"
                        placeholder="2026"
                        value={item.endYear}
                        onChange={(e) =>
                          handleEducationChange(index, e)
                        }
                      />
                    </div>

                  </div>

                  <div className="form-field">
                    <label>Grade / Percentage / CGPA</label>

                    <input
                      name="grade"
                      placeholder="e.g. 84.23%"
                      value={item.grade}
                      onChange={(e) =>
                        handleEducationChange(index, e)
                      }
                    />
                  </div>

                </div>
              ))}

              <button
                type="button"
                className="add-education-button"
                onClick={addEducation}
              >
                <Plus size={17} />
                Add Education
              </button>

            </section>

            {/* Experience */}
            <section className="form-section experience-form-section">

              <div className="form-section-heading">
                <Briefcase size={20} />

                <div>
                  <h2>Work Experience</h2>
                  <p>Add your internships and work experience.</p>
                </div>
              </div>

              {experience.map((item, index) => (
                <div className="experience-card" key={index}>

                  <div className="education-card-header">
                    <h3>Experience {index + 1}</h3>

                    {experience.length > 1 && (
                      <button
                        type="button"
                        className="remove-education"
                        onClick={() => removeExperience(index)}
                      >
                        <Trash2 size={16} />
                        Remove
                      </button>
                    )}
                  </div>

                  <div className="form-field">
                    <label>Job Title</label>

                    <input
                      name="jobTitle"
                      placeholder="e.g. Web Development Intern"
                      value={item.jobTitle}
                      onChange={(e) =>
                        handleExperienceChange(index, e)
                      }
                    />
                  </div>

                  <div className="form-field">
                    <label>Company</label>

                    <input
                      name="company"
                      placeholder="Company name"
                      value={item.company}
                      onChange={(e) =>
                        handleExperienceChange(index, e)
                      }
                    />
                  </div>

                  <div className="form-field">
                    <label>Location</label>

                    <input
                      name="location"
                      placeholder="Mumbai, India"
                      value={item.location}
                      onChange={(e) =>
                        handleExperienceChange(index, e)
                      }
                    />
                  </div>

                  <div className="form-row">

                    <div className="form-field">
                      <label>Start Date</label>

                      <input
                        name="startDate"
                        placeholder="Jan 2025"
                        value={item.startDate}
                        onChange={(e) =>
                          handleExperienceChange(index, e)
                        }
                      />
                    </div>

                    <div className="form-field">
                      <label>End Date</label>

                      <input
                        name="endDate"
                        placeholder="Present"
                        value={item.endDate}
                        onChange={(e) =>
                          handleExperienceChange(index, e)
                        }
                      />
                    </div>

                  </div>

                  <div className="form-field">
                    <label>Description</label>

                    <textarea
                      name="description"
                      rows="3"
                      placeholder="Describe your responsibilities and achievements..."
                      value={item.description}
                      onChange={(e) =>
                        handleExperienceChange(index, e)
                      }
                    />
                  </div>

                </div>
              ))}

              <button
                type="button"
                className="add-education-button"
                onClick={addExperience}
              >
                <Plus size={17} />
                Add Experience
              </button>

            </section>

            {/* Skills */}
            <section className="form-section skills-form-section">

              <div className="form-section-heading">
                <Code size={20} />

                <div>
                  <h2>Skills</h2>
                  <p>Add your technical and professional skills.</p>
                </div>
              </div>

              <div className="form-field">
                <label>Skills (comma separated)</label>

                <textarea
                  name="skills"
                  rows="3"
                  placeholder="React, JavaScript, Node.js, MongoDB, Python"
                  value={formData.skills}
                  onChange={handleChange}
                />
              </div>

            </section>

            {/* Projects */}
            <section className="form-section projects-form-section">

              <div className="form-section-heading">
                <FolderKanban size={20} />

                <div>
                  <h2>Projects</h2>
                  <p>Showcase your best projects.</p>
                </div>
              </div>

              {projects.map((item, index) => (
                <div className="education-card" key={index}>

                  <div className="education-card-header">
                    <h3>Project {index + 1}</h3>

                    {projects.length > 1 && (
                      <button
                        type="button"
                        className="remove-education"
                        onClick={() => removeProject(index)}
                      >
                        <Trash2 size={16} />
                        Remove
                      </button>
                    )}
                  </div>

                  <div className="form-field">
                    <label>Project Name</label>

                    <input
                      name="name"
                      placeholder="e.g. Resume Builder"
                      value={item.name}
                      onChange={(e) =>
                        handleProjectChange(index, e)
                      }
                    />
                  </div>

                  <div className="form-field">
                    <label>Technologies Used</label>

                    <input
                      name="technologies"
                      placeholder="React, Node.js, MongoDB"
                      value={item.technologies}
                      onChange={(e) =>
                        handleProjectChange(index, e)
                      }
                    />
                  </div>

                  <div className="form-field">
                    <label>Project Link</label>

                    <input
                      type="url"
                      name="link"
                      placeholder="https://github.com/username/project"
                      value={item.link}
                      onChange={(e) =>
                        handleProjectChange(index, e)
                      }
                    />
                  </div>

                  <div className="form-field">
                    <label>Description</label>

                    <textarea
                      name="description"
                      rows="3"
                      placeholder="Describe what your project does..."
                      value={item.description}
                      onChange={(e) =>
                        handleProjectChange(index, e)
                      }
                    />
                  </div>

                </div>
              ))}

              <button
                type="button"
                className="add-education-button"
                onClick={addProject}
              >
                <Plus size={17} />
                Add Project
              </button>

            </section>

            {/* Save Button */}
            <button
              type="submit"
              className="create-button"
              disabled={saving}
            >
              <Save size={19} />

              {saving
                ? isEditing
                  ? "Updating Resume..."
                  : "Saving Resume..."
                : isEditing
                  ? "Update Resume"
                  : "Save Resume"}
            </button>

          </form>

          {/* RIGHT SIDE - LIVE PREVIEW */}
          <aside className="resume-preview">

            <div className="preview-header">

              <div>
                <h2>Live Preview</h2>
                <p>Your resume updates as you type.</p>
              </div>

              <div className="preview-header-actions">

                {/* TEMPLATE SELECTOR */}
                <div className="template-selector">
                  <label htmlFor="resume-template">Template</label>

                  <select
                    id="resume-template"
                    value={selectedTemplate}
                    onChange={(e) =>
                      setSelectedTemplate(e.target.value)
                    }
                  >
                    <option value="modern">Modern</option>
                    <option value="professional">Professional</option>
                    <option value="minimal">Minimal</option>
                  </select>
                </div>

                <span className="live-indicator">
                  <span></span>
                  Live
                </span>

                <button
                  type="button"
                  className="pdf-download-button"
                  onClick={handleDownloadPDF}
                >
                  <Download size={16} />
                  Download PDF
                </button>

              </div>

            </div>

            {/* RESUME PREVIEW - ALSO USED FOR PDF */}
            <div
              className={`preview-paper template-${selectedTemplate}`}
              ref={previewRef}
            >

              <div className="preview-personal">

                <h1>
                  {formData.fullName || "Your Name"}
                </h1>

                <h3>
                  {formData.jobTitle || "Your Professional Title"}
                </h3>

                <div className="preview-contact">

                  {formData.email && (
                    <span>
                      <Mail size={13} />
                      {formData.email}
                    </span>
                  )}

                  {formData.phone && (
                    <span>
                      <Phone size={13} />
                      {formData.phone}
                    </span>
                  )}

                  {formData.location && (
                    <span>
                      <MapPin size={13} />
                      {formData.location}
                    </span>
                  )}

                  {formData.linkedin && (
                    <span>
                      <Link size={13} />
                      LinkedIn
                    </span>
                  )}

                  {formData.github && (
                    <span>
                      <Link size={13} />
                      GitHub
                    </span>
                  )}

                </div>
              </div>

              {/* Professional Summary */}
              {formData.summary && (
                <div className="preview-section">
                  <h3>PROFESSIONAL SUMMARY</h3>
                  <p>{formData.summary}</p>
                </div>
              )}

              {/* Education */}
              {education.some(
                (item) => item.degree || item.institution
              ) && (
                <div className="preview-section">

                  <h3>EDUCATION</h3>

                  {education.map((item, index) => (
                    <div className="preview-education" key={index}>

                      <strong>{item.degree}</strong>

                      <p>{item.institution}</p>

                      <small>
                        {[item.startYear, item.endYear]
                          .filter(Boolean)
                          .join(" - ")}
                      </small>

                      {item.grade && <p>{item.grade}</p>}

                    </div>
                  ))}

                </div>
              )}

              {/* Work Experience */}
              {experience.some(
                (item) => item.jobTitle || item.company
              ) && (
                <div className="preview-section">

                  <h3>WORK EXPERIENCE</h3>

                  {experience.map((item, index) => (
                    <div className="preview-education" key={index}>

                      <strong>{item.jobTitle}</strong>

                      <p>{item.company}</p>

                      <small>
                        {[item.startDate, item.endDate]
                          .filter(Boolean)
                          .join(" - ")}
                      </small>

                      {item.description && (
                        <p>{item.description}</p>
                      )}

                    </div>
                  ))}

                </div>
              )}

              {/* Skills */}
              {formData.skills.trim() && (
                <div className="preview-section">
                  <h3>SKILLS</h3>
                  <p>{formData.skills}</p>
                </div>
              )}

              {/* Projects */}
              {projects.some(
                (item) => item.name || item.description
              ) && (
                <div className="preview-section">

                  <h3>PROJECTS</h3>

                  {projects.map((item, index) => (
                    <div className="preview-education" key={index}>

                      <strong>{item.name}</strong>

                      {item.technologies && (
                        <small>{item.technologies}</small>
                      )}

                      {item.description && (
                        <p>{item.description}</p>
                      )}

                    </div>
                  ))}

                </div>
              )}

              {/* Empty Preview */}
              {!formData.fullName &&
                !formData.summary &&
                !formData.skills &&
                !education.some(
                  (item) => item.degree || item.institution
                ) &&
                !experience.some(
                  (item) => item.jobTitle || item.company
                ) &&
                !projects.some(
                  (item) => item.name || item.description
                ) && (
                  <div className="preview-placeholder">

                    <FileText size={35} />

                    <p>Your resume preview will appear here.</p>

                    <span>
                      Start filling in your information.
                    </span>

                  </div>
                )}

            </div>
          </aside>

        </div>
      </main>
    </div>
  );
}

export default CreateResume;