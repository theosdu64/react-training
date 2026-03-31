import { useContext } from "react"
import { AuthContext } from "../AuthContext"

const LoginForm = () => {
    const {user, login,logout } = useContext(AuthContext)

    if (user !== null) {
    return (
        <div>
        <p>Connecté en tant que {user.name}</p>
        <button onClick={() => logout()}>Se déco</button>
        </div>
    )
    } 

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formdata = new FormData(e.currentTarget)
    const name = formdata.get("name") as string
    const email = formdata.get("email") as string
    login(name, email)
    }

  return (
    <form onSubmit={handleSubmit}>
    <input name="name" placeholder="Nom" />
    <input name="email" placeholder="Email" />
    <button type="submit">Se connecter</button>
    </form>
    )
}

export default LoginForm