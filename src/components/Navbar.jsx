import styles from "./Navbar.module.css";

import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav>
      <NavLink to={"/"}>Upload</NavLink>
      <NavLink to={"/folders"}>Pastas</NavLink>
    </nav>
  );
};

export default Navbar;
