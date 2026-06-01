import { NavLink } from "react-router-dom";
import { useState } from "react";
import { FaTimes, FaBars } from "react-icons/fa";

export function Navbar (){
   const [menuOpen, setMenuOpen] = useState(false);
    return(
      <nav className="navbar">
      <div className="logo">Roshni Lakhani</div>
       <div
        className="menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>

      <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
        <li>
          <NavLink to="/" className={({ isActive }) => (isActive ? "active" : "")}>
            Home
          </NavLink>
        </li>

        <li>
          <NavLink to="/about" className={({ isActive }) => (isActive ? "active" : "")}>
            About
          </NavLink>
        </li>

        <li>
          <NavLink to="/skills" className={({ isActive }) => (isActive ? "active" : "")}>
            Skills
          </NavLink>
        </li>

        <li>
          <NavLink to="/projects" className={({ isActive }) => (isActive ? "active" : "")}>
            Projects
          </NavLink>
        </li>

        <li>
          <NavLink to="/education" className={({ isActive }) => (isActive ? "active" : "")}>
            Education
          </NavLink>
        </li>

        <li>
          <NavLink to="/contact" className={({ isActive }) => (isActive ? "active" : "")}>
            Contact
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}
    
