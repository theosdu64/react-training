import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

const Users = () => {
  const [users, setUsers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users")
        if (!res.ok) throw new Error("Erreur fetch")
        const data = await res.json()
        setUsers(data)
      } catch (err) {
        console.log(err);
        setError("Impossible de charger les utilisateurs")
      } finally {
        setLoading(false)
      }
    }
    fetchUsers()
  }, [])

  if (loading) return <p>Chargement...</p>
  if (error) return <p>{error}</p>

  return (
    <div>
      <h1>Utilisateurs</h1>
      {users.map((user) => (
        <Link key={user.id} to={`/users/${user.id}`} state={{ user }}>
          <div style={{ padding: "8px 0" }}>
            <p>{user.name}</p>
            <p>{user.email}</p>
          </div>
        </Link>
      ))}
    </div>
  )
}

export default Users