import { useContext } from 'react'
import { AuthContext } from '../services/auth.context'
export const useAuth = () => useContext(AuthContext)
