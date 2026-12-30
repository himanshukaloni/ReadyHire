import { useContext } from "react";
import { Authcontext } from "../services/auth.context.jsx";
import { login, register, logout } from "../services/auth.api.js";

export function useAuth() {
    const context = useContext(Authcontext);

    if (!context) {
        throw new Error("useAuth must be used inside Authprovider");
    }

    const { user, loading, setLoading, setUser } = context;

  const handlelogin = async ({ email, password }) => {
    try {
        setLoading(true);

        const data = await login({ email, password });

        console.log("Full Login Response:", data);
        console.log("User:", data.user);

        setUser(data.user);

        return data;
    } finally {
        setLoading(false);
    }
};

    const handleregister = async ({ username, email, password }) => {
        try {
            setLoading(true);

            const data = await register({ username, email, password });
            setUser(data.user);

            return data;
        } finally {
            setLoading(false);
        }
    };

const handlelogout = async () => {
    try {
        console.log("Logout started");
        setLoading(true);

        await logout();

        console.log("Logout API completed");
        setUser(null);

    } catch (error) {
        console.log("Logout error:", error);
    } finally {
        console.log("Finally executed");
        setLoading(false);
    }
};

    return {
        user,
        loading,
        handlelogin,
        handleregister,
        handlelogout
    };
}
