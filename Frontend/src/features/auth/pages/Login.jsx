
import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../Hooks/useAuth.jsx";

export function Login() {
    const { user, loading, handlelogin } = useAuth();

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            await handlelogin({ email, password });

            navigate("/", { replace: true });

        } catch (error) {
            console.log("Login Error:", error);
            setError(
                error.response?.data?.message || "Login failed"
            );
        }
    };

    if (loading) {
        return <main><p>Loading...</p></main>;
    }

    if (user) {
        return <Navigate to="/" replace />;
    }

    return (
        <main>
            <form onSubmit={handleSubmit}>
                <h1>Login</h1>

                <div className="inputfield">
                    <label htmlFor="email">Email</label>
                    <input
                    
                        id="email"
                        type="email"
                        className="inputbox"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter email"
                        required
                    />
                </div>

                <div className="inputfield">
                    <label htmlFor="password">Password</label>
                    <input
                        id="password"
                        type="password"
                        className="inputbox"

                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter password"
                        required
                    />
                </div>

                {error && <p className="error">{error}</p>}

                <button type="submit" disabled={loading}>
                    {loading ? "Logging in..." : "Submit"}
                </button>

                <p>
                    Don't have an account?
                    <Link to="/register"> Register</Link>
                </p>
            </form>
        </main>
    );
}
