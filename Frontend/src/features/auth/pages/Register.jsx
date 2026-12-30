
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from '../Hooks/useAuth.jsx';

export function Register() {
    const { loading, user, handleregister } = useAuth();

    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handlesubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            await handleregister({ username, email, password });

            navigate("/", { replace: true });

        } catch (error) {
            console.log("Register Error:", error);

            setError(
                error.response?.data?.message || "Registration failed"
            );
        }
    };

    if (loading) {
        return <main><p>Loading...</p></main>;
    }

    return (
        <main>
            <form onSubmit={handlesubmit}>
                <h1>Register</h1>

                <div className="inputfield">
                    <label htmlFor="username">Name</label>
                    <input
                        id="username"
                        type="text"
                        className="inputbox"

                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Enter name"
                        required
                    />
                </div>

                <div className="inputfield">
                    <label htmlFor="email">Email</label>
                    <input
                        id="email"
                        type="email"
                        value={email}
                        className="inputbox"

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
                    {loading ? "Registering..." : "Submit"}
                </button>

                <p>
                    Already have an account?
                    <Link to="/login"> Login</Link>
                </p>
            </form>
        </main>
    );
}
