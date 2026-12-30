import { NavLink, useLocation } from 'react-router'
import { motion } from 'framer-motion'
import { useAuth } from '../../auth/Hooks/useAuth'
import { saveReport } from '../services/interview.service'
const stops = [['/', 'Start', '🚉'], ['/report', 'Report', '📊'], ['/roadmap', 'Plan', '🗺️'], ['/about', 'About', 'ℹ️']]
export default function LineNav() {
  const { user, signOut } = useAuth()
  const { pathname } = useLocation()
  const leave = async () => { try { await signOut(); saveReport(null); localStorage.removeItem('rh_done') } catch { window.alert('Logout failed. Try again.') } }
  return (
    <header className="bar">
      <b className="logo">ReadyHire</b>
      <nav>{stops.map(([to, name, icon]) => (
        <NavLink key={to} to={to}><i>{pathname === to && <motion.span layoutId="train" />}<em aria-hidden="true">{icon}</em></i>{name}</NavLink>
      ))}</nav>
      <div className="user">{user.username}<button onClick={leave}>Log out</button></div>
    </header>
  )
}
