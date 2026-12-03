import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, FileText, ArrowRight } from "lucide-react";
import API from "../Services/api";

function Login() {
    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [formData, setFormData] = useState({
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
        setLoading(true);

        try {
            const response = await API.post("/auth/login", formData);

            localStorage.setItem("token", response.data.token);
            localStorage.setItem("user", JSON.stringify(response.data.user));

            navigate("/dashboard");

        } catch (err) {
            setError(
                err.response?.data?.message || "Login failed. Try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">

            <div className="auth-left">

                <Link to="/" className="brand">
                    <FileText size={28} />
                    <span>Resume<span className="green">Flow</span></span>
                </Link>

                <div className="auth-content">

                    <div className="tagline">
                        YOUR CAREER. YOUR STORY.
                    </div>

                    <h1>
                        Build your future.
                        <br />
                        <span className="green">One resume</span> at a time.
                    </h1>

                    <p>
                        Create professional resumes that stand out.
                        Your next opportunity starts here.
                    </p>

                </div>

                <div className="auth-footer">
                    © 2026 ResumeFlow. All rights reserved.
                </div>

            </div>

            <div className="auth-right">

                <div className="auth-card">

                    <h2>Welcome back 👋</h2>

                    <p className="auth-subtitle">
                        Sign in to continue building your career.
                    </p>

                    {error && <div className="error-message">{error}</div>}

                    <form onSubmit={handleSubmit}>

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
                                placeholder="Enter your password"
                                value={formData.password}
                                onChange={handleChange}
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
                            {loading ? "Signing in..." : "Sign In"}
                            {!loading && <ArrowRight size={19} />}
                        </button>

                    </form>

                    <div className="auth-switch">
                        Don't have an account?
                        <Link to="/register"> Create Account</Link>
                    </div>

                </div>

            </div>

        </div>
    );
}

export default Login;