import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, FileText, ArrowRight } from "lucide-react";
import API from "../Services/api";

function Register() {

    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (formData.password.length < 8) {
            setError("Password must contain at least 8 characters.");
            return;
        }

        setLoading(true);

        try {
            const response = await API.post("/auth/register", formData);

            localStorage.setItem("token", response.data.token);
            localStorage.setItem("user", JSON.stringify(response.data.user));

            navigate("/dashboard");

        } catch (err) {
            setError(
                err.response?.data?.message || "Registration failed."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">

            <div className="auth-left">

                <Link to="/login" className="brand">
                    <FileText size={28} />
                    <span>Resume<span className="green">Flow</span></span>
                </Link>

                <div className="auth-content">

                    <div className="tagline">
                        START YOUR JOURNEY
                    </div>

                    <h1>
                        Your next chapter
                        <br />
                        starts <span className="green">here.</span>
                    </h1>

                    <p>
                        Create your account and start building
                        resumes that open doors.
                    </p>

                </div>

                <div className="auth-footer">
                    © 2026 ResumeFlow. All rights reserved.
                </div>

            </div>

            <div className="auth-right">

                <div className="auth-card">

                    <h2>Create Account</h2>

                    <p className="auth-subtitle">
                        Join ResumeFlow and build your future.
                    </p>

                    {error && <div className="error-message">{error}</div>}

                    <form onSubmit={handleSubmit}>

                        <label>Full Name</label>

                        <input
                            type="text"
                            name="name"
                            placeholder="Enter your full name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />

                        <label>Email Address</label>

                        <input
                            type="email"
                            name="email"
                            placeholder="you@example.com"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />

                        <label>Password</label>

                        <div className="password-wrapper">

                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                placeholder="Minimum 8 characters"
                                value={formData.password}
                                onChange={handleChange}
                                minLength={8}
                                required
                            />

                            <button
                                type="button"
                                className="eye-button"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? <EyeOff /> : <Eye />}
                            </button>

                        </div>

                        <button
                            type="submit"
                            className="auth-button"
                            disabled={loading}
                        >
                            {loading ? "Creating account..." : "Create Account"}
                            {!loading && <ArrowRight size={19} />}
                        </button>

                    </form>

                    <div className="auth-switch">
                        Already have an account?
                        <Link to="/login"> Sign In</Link>
                    </div>

                </div>

            </div>

        </div>
    );
}

export default Register;