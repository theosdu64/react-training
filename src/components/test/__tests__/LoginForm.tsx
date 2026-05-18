import { useState } from "react"

type Props = {
  onLogin: (email: string, password: string) => void
}

const LoginForm = ({ onLogin }: Props) => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) { setError("Email requis"); return }
    if (!password) { setError("Mot de passe requis"); return }
    if (password.length < 6) { setError("Minimum 6 caractères"); return }
    setError("")
    onLogin(email, password)
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="email">Email</label>
      <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />

      <label htmlFor="password">Mot de passe</label>
      <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />

      {error && <p role="alert">{error}</p>}

      <button type="submit">Se connecter</button>
    </form>
  )
}

export default LoginForm