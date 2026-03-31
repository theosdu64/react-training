import { Link } from "react-router-dom"

function Navbar() {
  return (
    <div>
        <ul>
            <Link to="/">Home</Link>
            <Link to="/users">User</Link>
        </ul>
    </div>
  )
}

export default Navbar