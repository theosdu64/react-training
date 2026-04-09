import { useEffect, useState } from "react"
import { useParams, useLocation, useNavigate } from "react-router-dom"

const UserDetail = () => {
  const { id } = useParams()
  const { state } = useLocation()
  const navigate = useNavigate()
  const [user, setUser] = useState<any | null>(state?.user || null)
  const [loading, setLoading] = useState(!state?.user)
  const [error, setError] = useState("")

  useEffect(() => {
    if (user) return

    const fetchUser = async () => {
      try {
        const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
        if (!res.ok) throw new Error("Erreur fetch")
        const data = await res.json()
        setUser(data)
      } catch (err) {
        console.log(err);
        setError("Utilisateur introuvable")
      } finally {
        setLoading(false)
      }
    }
    fetchUser()
  }, [id, user])

  if (loading) return <p>Chargement...</p>
  if (error) return <p>{error}</p>
  if (!user) return <p>Aucun utilisateur</p>

  return (
    <div>
      <button onClick={() => navigate("/users")}>Retour</button>
      <h1>{user.name}</h1>
      <p>Email : {user.email}</p>
      <p>Téléphone : {user.phone}</p>
      <p>Site : {user.website}</p>
    </div>
  )
}

export default UserDetail