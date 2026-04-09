import { Link } from "react-router-dom"
import useFetch from "./useFetch"

export const UserFetchWHook = () => {
  const { data: users, loading, error } = useFetch<any[]>(
    "https://jsonplaceholder.typicode.com/users"
  )

  if (loading) return <p>Chargement...</p>
  if (error) return <p>{error}</p>

  return (
    <div>
      {users?.map((user) => (
        <Link key={user.id} to={`/users/${user.id}`} state={{ user }}>
          <p>{user.name}</p>
        </Link>
      ))}
    </div>
  )
}