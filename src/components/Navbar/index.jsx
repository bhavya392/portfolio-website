import React from "react";
import "./styles.scss";

function NavBar() {
  return (
    <nav className="navbar">
      <div className="nav-container">
        {/* Logo / Name */}
        <div className="nav-logo">Bhavya Sri</div>

        {/* Navigation Links */}
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#services">My Services</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </div>
    </nav>
  );
}

export default NavBar;
