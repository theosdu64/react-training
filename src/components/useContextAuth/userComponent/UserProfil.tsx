import { useContext } from "react"
import { AuthContext } from "../AuthContext"

const UserProfil = () => {
    const {user,logout} = useContext(AuthContext)

    if(user === null) {
        return (
            <div>
                <p>Veillez vous connecter</p>
            </div>
        )
    } else {
    return (
        <div>
        <div>Bienvenue {user.email}, {user.email}</div>
        <button onClick={() => logout()} >Se deco</button>
        </div>
        
    )
    }


}

export default UserProfil