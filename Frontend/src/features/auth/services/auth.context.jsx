import { createContext, useEffect, useState } from 'react'
import * as auth from './auth.service'
export const AuthContext = createContext(null)
export function Authprovider({ children }) {
  const [user, setUser] = useState(null)
  const [checking, setChecking] = useState(true)
  useEffect(() => {
    auth.getMe().then((r) => setUser(r.data.user)).catch(() => {}).finally(() => setChecking(false))
  }, [])
  const signIn = async (mode, body) => setUser((await auth[mode](body)).data.user)
  const signOut = async () => {
    await auth.logout()
    sessionStorage.clear()
    setUser(null)
  }
  return <AuthContext.Provider value={{ user, checking, signIn, signOut }}>{children}</AuthContext.Provider>
}
