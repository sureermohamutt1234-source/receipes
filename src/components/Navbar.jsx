
import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>
        <NavLink to="/">Recipe Book</NavLink>
      </h2>

      <div className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/recipes">Recipes</NavLink>
        <NavLink to="/categories">Categories</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
