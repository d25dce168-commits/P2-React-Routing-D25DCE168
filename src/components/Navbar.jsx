import { NavLink } from "react-router-dom";

function NavBar() {

  return (

    <nav>

      <ul className="navbar">

        <li>
          <NavLink to="/">Home</NavLink>
        </li>

        <li>
          <NavLink to="/projects">Projects</NavLink>
        </li>

        <li>
          <NavLink to="/contact">Contact</NavLink>
        </li>

      </ul>

    </nav>

  );
}

export default NavBar;