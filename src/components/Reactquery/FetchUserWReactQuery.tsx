/* eslint-disable @typescript-eslint/no-explicit-any */
import { useQuery } from "@tanstack/react-query"
import { Link } from "react-router-dom"

const FetchUserWReactQuery = () => {
  const { data: users, isLoading, error } = useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      const res = await fetch("https://jsonplaceholder.typicode.com/users")
      if (!res.ok) throw new Error("Erreur fetch")
      return res.json()
    },
  })

  if (isLoading) return <p>Chargement...</p>
  if (error) return <p>Erreur</p>

  return (
  <div>
    <h1>Utilisateurs</h1>
    {users.map((user: any) => (
      <Link key={user.id} to={`/users/${user.id}`}>
        <p>{user.name} — {user.email}</p>
      </Link>
    ))}
  </div>
)
}

export default FetchUserWReactQuery;