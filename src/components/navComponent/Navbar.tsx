import { Link } from "react-router-dom"

function Navbar() {
  return (
    <div>
        <ul>
            <Link to="/">Home</Link>
            <span> </span>
            <Link to="/users">User</Link>
            <Link to="/cback">UseCallBack</Link>
            <Link to="/search">Search</Link>
            <Link to="/searchmul">SeveralFilter</Link>
            <Link to="/multipleconditionalcomp">ConditionalComp</Link>
            <Link to="/switchcomp">Switch</Link>
            <Link to="/form">Form</Link>
            <Link to="/restapi">Rest api</Link>
        </ul>
    </div>
  )
}

export default Navbar