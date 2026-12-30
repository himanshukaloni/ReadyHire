
import { useAuth } from "../Hooks/useAuth";
import { useNavigate } from "react-router-dom";

export function Home() {
    const { loading, handlelogout } = useAuth();
    const navigate = useNavigate();

    const handlesubmit = async () => {
        try {
            await handlelogout();
            navigate("/login", { replace: true });
        } catch (error) {
            console.log("Logout failed:", error);
        }
    };

    return (
        <main>
            <div>HOME</div>
            <br />
            <button onClick={handlesubmit} disabled={loading}>
                {loading ? "Logging out..." : "Logout"}
            </button>
        </main>
    );
}
