
import { createContext, useEffect, useState } from "react";
import { getme } from "./auth.api";

export const Authcontext = createContext(null);

export function Authprovider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const data = await getme();
                setUser(data.user);
            } catch (error) {
                console.log("User not authenticated");
                setUser(null);
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, []);

    return (
        <Authcontext.Provider
            value={{ user, setUser, loading, setLoading }}
        >
            {children}
        </Authcontext.Provider>
    );
}
