import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>BrainyBeam</h2>

      <div>
        <Link to="/">Login</Link>
        <Link to="/register">Register</Link>
      </div>
    </nav>
  );
}

export default Navbar;