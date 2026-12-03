
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  Plus,
  Settings,
  LogOut,
  User,
  BriefcaseBusiness,
  Sparkles,
  Trash2,
  RefreshCw,
  CalendarDays,
  Pencil,
} from "lucide-react";

import API from "../Services/api";

function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // FETCH RESUMES
  const fetchResumes = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/resumes");
      setResumes(response.data.resumes || []);
    } catch (err) {
      console.error("Fetch resumes error:", err);

      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
        return;
      }

      setError(
        err.response?.data?.message ||
          "Unable to load resumes. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResumes();
  }, []);

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  // CREATE RESUME
  const handleCreateResume = () => {
    navigate("/create-resume");
  };

  // EDIT RESUME
  const handleEditResume = (id) => {
    navigate(`/create-resume/${id}`);
  };

  // DELETE RESUME
  const handleDeleteResume = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this resume?"
    );

    if (!confirmed) return;

    try {
      await API.delete(`/resumes/${id}`);

      setResumes((prev) =>
        prev.filter((resume) => resume._id !== id)
      );

      alert("Resume deleted successfully!");
    } catch (err) {
      console.error("Delete resume error:", err);

      alert(
        err.response?.data?.message ||
          "Unable to delete resume."
      );
    }
  };

  // FORMAT DATE
  const formatDate = (date) => {
    if (!date) return "Recently created";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="dashboard-container">

      {/* SIDEBAR */}
      <aside className="sidebar">

        <div className="dashboard-logo">
          <FileText size={28} />
          <span>
            Resume<span className="green">Flow</span>
          </span>
        </div>

        <p className="sidebar-heading">MENU</p>

        <nav className="sidebar-nav">

          <button
            className="nav-item active"
            onClick={() => navigate("/dashboard")}
          >
            <LayoutDashboard size={19} />
            Dashboard
          </button>

          <button
            className="nav-item"
            onClick={() =>
              document
                .getElementById("resumes")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            <FileText size={19} />
            My Resumes
          </button>

      

          <button
            className="nav-item"
          onClick={() => navigate("/settings")}
          >
            <Settings size={19} />
            Settings
          </button>

        </nav>

        <div className="sidebar-bottom">

          <div className="user-profile">

            <div className="user-avatar">
              <User size={20} />
            </div>

            <div>
              <h4>{user.name || "User"}</h4>
              <p>Free Plan</p>
            </div>

          </div>

          <button
            className="logout-button"
            onClick={handleLogout}
          >
            <LogOut size={18} />
            Logout
          </button>

        </div>
      </aside>

      {/* MAIN DASHBOARD */}
      <main className="dashboard-main">

        {/* HEADER */}
        <header className="dashboard-header">

          <div>
            <p className="header-date">YOUR WORKSPACE</p>
            <h2>Dashboard</h2>
          </div>

          <div className="header-user">
            <div className="online-dot"></div>
            <span>Welcome back!</span>
          </div>

        </header>

        {/* WELCOME BANNER */}
        <section className="welcome-banner">

          <div>

            <span className="welcome-tag">
              <Sparkles size={14} />
              YOUR CAREER STARTS HERE
            </span>

            <h1>
              Welcome back,{" "}
              <span>
                {user.name?.split(" ")[0] || "Creator"}
              </span>
              !
            </h1>

            <p>
              Ready to create a resume that opens new opportunities?
            </p>

            <button
              className="create-button"
              onClick={handleCreateResume}
            >
              <Plus size={19} />
              Create New Resume
            </button>

          </div>

          <div className="banner-icon">
            <FileText size={110} />
          </div>

        </section>

        {/* STATISTICS */}
        <section className="stats-grid">

          <div className="stat-card">

            <div className="stat-icon">
              <FileText size={22} />
            </div>

            <p>Total Resumes</p>

            <h2>{loading ? "..." : resumes.length}</h2>

            <span>
              {resumes.length === 1
                ? "1 resume created"
                : `${resumes.length} resumes created`}
            </span>

          </div>

          <div className="stat-card">

            <div className="stat-icon">
              <BriefcaseBusiness size={22} />
            </div>

            <p>Applications Ready</p>

            <h2>0</h2>

            <span>
              Prepare for your next opportunity
            </span>

          </div>

          <div className="stat-card">

            <div className="stat-icon">
              <Sparkles size={22} />
            </div>

            <p>Resume Score</p>

            <h2>--</h2>

            <span>
              Resume scoring coming soon
            </span>

          </div>

        </section>

        {/* MY RESUMES */}
        <section className="recent-section" id="resumes">

          <div className="section-heading">

            <div>
              <h2>My Resumes</h2>
              <p>Manage your saved resumes.</p>
            </div>

            <button
              className="view-all-button"
              onClick={fetchResumes}
              disabled={loading}
            >
              <RefreshCw size={15} />
              Refresh
            </button>

          </div>

          {/* LOADING */}
          {loading ? (

            <div className="empty-state">
              <RefreshCw size={30} />
              <h3>Loading your resumes...</h3>
            </div>

          ) : error ? (

            /* ERROR */
            <div className="empty-state">

              <h3>Something went wrong</h3>

              <p>{error}</p>

              <button
                className="empty-create-button"
                onClick={fetchResumes}
              >
                Try Again
              </button>

            </div>

          ) : resumes.length === 0 ? (

            /* EMPTY STATE */
            <div className="empty-state">

              <div className="empty-icon">
                <FileText size={35} />
              </div>

              <h3>No resumes yet</h3>

              <p>
                You haven't created any resumes.
                Start building your professional profile today.
              </p>

              <button
                className="empty-create-button"
                onClick={handleCreateResume}
              >
                <Plus size={18} />
                Create Your First Resume
              </button>

            </div>

          ) : (

            /* RESUME LIST */
            <div className="resume-list">

              {resumes.map((resume) => (

                <div
                  className="resume-card"
                  key={resume._id}
                >

                  <div className="resume-card-icon">
                    <FileText size={25} />
                  </div>

                  <div className="resume-card-info">

                    <h3>
                      {resume.personalInfo?.fullName ||
                        "Untitled Resume"}
                    </h3>

                    <p>
                      {resume.personalInfo?.jobTitle ||
                        "Professional Resume"}
                    </p>

                    <span>
                      <CalendarDays size={14} />
                      Created {formatDate(resume.createdAt)}
                    </span>

                  </div>

                  {/* EDIT AND DELETE BUTTONS */}
                  <div className="resume-card-actions">

                    <button
                      type="button"
                      className="resume-edit-button"
                      onClick={() =>
                        handleEditResume(resume._id)
                      }
                      title="Edit Resume"
                    >
                      <Pencil size={17} />
                    </button>

                    <button
                      type="button"
                      className="resume-delete-button"
                      onClick={() =>
                        handleDeleteResume(resume._id)
                      }
                      title="Delete Resume"
                    >
                      <Trash2 size={17} />
                    </button>

                  </div>

                </div>

              ))}

            </div>

          )}

        </section>

      </main>

    </div>
  );
}

export default Dashboard;
