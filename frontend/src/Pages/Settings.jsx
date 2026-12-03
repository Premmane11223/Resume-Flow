import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  User,
  Lock,
  Save,
  ShieldCheck,
  Settings as SettingsIcon,
} from "lucide-react";

import API from "../Services/api";

function Settings() {
  const navigate = useNavigate();

  const [profile, setProfile] = useState({
    name: "",
    email: "",
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [profileLoading, setProfileLoading] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);

  const [profileMessage, setProfileMessage] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");
  const [profileError, setProfileError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  // Load logged-in user
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await API.get("/auth/me");

        setProfile({
          name: response.data.user.name || "",
          email: response.data.user.email || "",
        });
      } catch (error) {
        console.error("Profile loading error:", error);
      }
    };

    fetchProfile();
  }, []);

  // Update profile input
  const handleProfileChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  // Update password input
  const handlePasswordChange = (e) => {
    setPasswordData({
      ...passwordData,
      [e.target.name]: e.target.value,
    });
  };

  // Save Profile
  const handleProfileSubmit = async (e) => {
    e.preventDefault();

    setProfileLoading(true);
    setProfileMessage("");
    setProfileError("");

    try {
      const response = await API.put("/auth/update-profile", profile);

      setProfile({
        name: response.data.user.name,
        email: response.data.user.email,
      });

      // Update locally stored user details
      const storedUser = JSON.parse(
        localStorage.getItem("user") || "{}"
      );

      localStorage.setItem(
        "user",
        JSON.stringify({
          ...storedUser,
          ...response.data.user,
        })
      );

      setProfileMessage("Profile updated successfully!");
    } catch (error) {
      setProfileError(
        error.response?.data?.message || "Unable to update profile."
      );
    } finally {
      setProfileLoading(false);
    }
  };

  // Change Password
  const handlePasswordSubmit = async (e) => {
    e.preventDefault();

    setPasswordMessage("");
    setPasswordError("");

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setPasswordError("New passwords do not match.");
      return;
    }

    if (passwordData.newPassword.length < 8) {
      setPasswordError("Password must contain at least 8 characters.");
      return;
    }

    setPasswordLoading(true);

    try {
      const response = await API.put("/auth/change-password", {
        currentPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword,
      });

      setPasswordMessage(
        response.data.message || "Password changed successfully!"
      );

      setPasswordData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (error) {
      setPasswordError(
        error.response?.data?.message || "Unable to change password."
      );
    } finally {
      setPasswordLoading(false);
    }
  };

  return (
    <div className="settings-page">

      {/* Header */}
      <header className="settings-header">
        <button
          className="settings-back-button"
          onClick={() => navigate("/dashboard")}
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </button>

        <div className="settings-brand">
          <span className="settings-brand-icon">
            <SettingsIcon size={20} />
          </span>
          Resume<span>Flow</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="settings-container">

        <div className="settings-heading">
          <div>
            <p className="settings-eyebrow">ACCOUNT MANAGEMENT</p>
            <h1>Settings</h1>
            <p>Manage your profile and account security.</p>
          </div>
        </div>

        {/* Profile Settings */}
        <section className="settings-card">

          <div className="settings-card-heading">
            <div className="settings-icon-box">
              <User size={21} />
            </div>

            <div>
              <h2>Profile Settings</h2>
              <p>Update your personal information.</p>
            </div>
          </div>

          <form onSubmit={handleProfileSubmit}>

            <div className="settings-form-group">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                value={profile.name}
                onChange={handleProfileChange}
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="settings-form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={profile.email}
                onChange={handleProfileChange}
                placeholder="Enter your email"
                required
              />
            </div>

            {profileMessage && (
              <p className="settings-success">{profileMessage}</p>
            )}

            {profileError && (
              <p className="settings-error">{profileError}</p>
            )}

            <button
              type="submit"
              className="settings-save-button"
              disabled={profileLoading}
            >
              <Save size={17} />
              {profileLoading ? "Saving..." : "Save Changes"}
            </button>

          </form>
        </section>

        {/* Password Settings */}
        <section className="settings-card">

          <div className="settings-card-heading">
            <div className="settings-icon-box">
              <Lock size={21} />
            </div>

            <div>
              <h2>Change Password</h2>
              <p>Keep your account secure with a strong password.</p>
            </div>
          </div>

          <form onSubmit={handlePasswordSubmit}>

            <div className="settings-form-group">
              <label>Current Password</label>
              <input
                type="password"
                name="currentPassword"
                value={passwordData.currentPassword}
                onChange={handlePasswordChange}
                placeholder="Enter current password"
                required
              />
            </div>

            <div className="settings-form-group">
              <label>New Password</label>
              <input
                type="password"
                name="newPassword"
                value={passwordData.newPassword}
                onChange={handlePasswordChange}
                placeholder="Enter new password"
                minLength={8}
                required
              />
            </div>

            <div className="settings-form-group">
              <label>Confirm New Password</label>
              <input
                type="password"
                name="confirmPassword"
                value={passwordData.confirmPassword}
                onChange={handlePasswordChange}
                placeholder="Confirm new password"
                required
              />
            </div>

            {passwordMessage && (
              <p className="settings-success">{passwordMessage}</p>
            )}

            {passwordError && (
              <p className="settings-error">{passwordError}</p>
            )}

            <button
              type="submit"
              className="settings-save-button"
              disabled={passwordLoading}
            >
              <ShieldCheck size={17} />
              {passwordLoading ? "Updating..." : "Update Password"}
            </button>

          </form>
        </section>

        <p className="settings-footer">
          ResumeFlow · Your career, beautifully organised.
        </p>

      </main>
    </div>
  );
}

export default Settings;