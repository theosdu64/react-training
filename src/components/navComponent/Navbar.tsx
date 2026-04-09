import { Link } from "react-router-dom"

function Navbar() {
  return (
    <div>
        <ul>
            <Link to="/">Home</Link>
            <span> </span>
            <Link to="/users">User</Link>
            <Link to="/cback">UseCallBack</Link>
        </ul>
    </div>
  )
}

export default Navbar