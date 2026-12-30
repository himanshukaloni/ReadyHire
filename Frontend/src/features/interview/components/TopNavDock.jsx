import { NavLink, useLocation } from 'react-router'
import { motion } from 'framer-motion'
import { useAuth } from '../../auth/Hooks/useAuth'
import MagneticButton from './MagneticButton'
const links = [['/', 'Dashboard'], ['/report', 'Report'], ['/roadmap', 'Prep Plan'], ['/about', 'About']]
export default function TopNavDock() {
  const { user, signOut } = useAuth()
  const { pathname } = useLocation()
  return (
    <header className="dock">
      <strong className="brand"><i>R</i>ReadyHire</strong>
      <nav>{links.map(([to, label]) => (
        <NavLink key={to} to={to}>
          {pathname === to && <motion.span layoutId="activePill" className="pill" />}
          <span>{label}</span>
        </NavLink>
      ))}</nav>
      <div className="who"><span>{user.username}</span><MagneticButton tone="terra" onClick={signOut}>Logout</MagneticButton></div>
    </header>
  )
}
