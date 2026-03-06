import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Mi Aplicación</h2>

      <div>
        <Link to="/">Login</Link>
        <Link to="/register">Register</Link>
        <Link to="/users">Usuarios</Link>
      </div>
    </nav>
  );
}

export default Navbar;