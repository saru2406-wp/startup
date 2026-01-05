import React from "react";
import LogoMark from "./LogoMark";

const Navbar = () => {
  return (
    <header className="nav">
      <div className="nav-inner">
        <a href="#hero" className="brand">
          <LogoMark compact />
          <span className="brand-text">HasswebX</span>
        </a>

        <nav className="nav-links">
          <a href="#hero">Studio</a>
          <a href="#mission">Mission</a>
          <a href="#stages">Approach</a>
          <a href="#services">Services</a>
          <a href="#portfolio">Work</a>
          <a href="#team">Team</a>
          <a href="#contact" className="nav-cta">
            Start a project
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
