import { NavLink, useLocation } from "react-router";
import { motion } from "framer-motion";
import { TrainFront, BarChart3, Map, Info } from "lucide-react";
import { useAuth } from "../../auth/Hooks/useAuth";
import { saveReport } from "../services/interview.service";

const stops = [
  ["/", "Start", TrainFront],
  ["/report", "Report", BarChart3],
  ["/roadmap", "Plan", Map],
  ["/about", "About", Info],
];

export default function LineNav() {
  const { user, signOut } = useAuth();
  const { pathname } = useLocation();

  const leave = async () => {
    try {
      await signOut();
      saveReport(null);
      localStorage.removeItem("rh_done");
    } catch {
      window.alert("Logout failed. Try again.");
    }
  };

  return (
    <header className="bar">
      <b className="logo">ReadyHire</b>
      <nav>
        {stops.map(([to, name, Icon]) => (
          <NavLink key={to} to={to}>
            <i>
              {pathname === to && <motion.span layoutId="train" />}
              <em aria-hidden="true">
                <Icon size={18} strokeWidth={2.2} />
              </em>
            </i>
            {name}
          </NavLink>
        ))}
      </nav>
      <div className="user">
        {user?.username}
        <button onClick={leave}>Log out</button>
      </div>
    </header>
  );
}
