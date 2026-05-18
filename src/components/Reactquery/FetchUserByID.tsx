/* eslint-disable @typescript-eslint/no-explicit-any */
import { useQuery } from "@tanstack/react-query"
import { useParams, useNavigate } from "react-router-dom"
// import type { UserType } from "../types/User"

const UserDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const { data: user, isLoading, error } = useQuery<any>({
    queryKey: ["users", id],
    queryFn: async () => {
      const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      if (!res.ok) throw new Error("Erreur fetch")
      return res.json()
    },
  })

  if (isLoading) return <p>Chargement...</p>
  if (error) return <p>Erreur</p>
  if (!user) return <p>Utilisateur introuvable</p>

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