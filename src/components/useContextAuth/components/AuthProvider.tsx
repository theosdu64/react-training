import { useState } from "react"
import { AuthContext } from "../AuthContext"
type User =  {
    'name' : string,
    'email' : string
}

const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null)
  
    const login = (name: string, email: string) => {
        setUser({ name, email })
    }

    const logout = () => {
        setUser(null)
    }

      return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider