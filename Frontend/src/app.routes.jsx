import { createBrowserRouter, Navigate, useLocation, useOutlet } from 'react-router'
import { motion } from 'framer-motion'
import { useAuth } from './features/auth/Hooks/useAuth'
import { Login } from './features/auth/pages/Login'
import { Register } from './features/auth/pages/Register'
import LineNav from './features/interview/components/LineNav'
import Dashboard from './features/interview/pages/Dashboard'
import Report from './features/interview/pages/Report'
import Roadmap from './features/interview/pages/Roadmap'
import About from './features/interview/pages/About'
function Protected() {
  const { user, checking } = useAuth()
  const outlet = useOutlet()
  const { pathname } = useLocation()
  if (checking) return <p className="wrap">Checking your ticket…</p>
  if (!user) return <Navigate to="/login" replace />
  return <><LineNav /><motion.main key={pathname} className="wrap" initial={{ x: 60, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>{outlet}</motion.main></>
}
export const router = createBrowserRouter([
  { path: '/login', element: <Login /> },
  { path: '/register', element: <Register /> },
  { element: <Protected />, children: [
    { path: '/', element: <Dashboard /> }, { path: '/report', element: <Report /> },
    { path: '/roadmap', element: <Roadmap /> }, { path: '/about', element: <About /> },
  ] },
  { path: '*', element: <Navigate to="/" replace /> },
])
