import { RouterProvider } from 'react-router'
import { MotionConfig } from 'framer-motion'
import { Authprovider } from './features/auth/services/auth.context'
import { router } from './app.routes'
export default function App() {
  return <MotionConfig reducedMotion="user"><Authprovider><RouterProvider router={router} /></Authprovider></MotionConfig>
}
