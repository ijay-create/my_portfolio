import { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="container nav-inner">

        {/* BRAND */}
        <div className="brand">
          <span className="brand-name">Ijay</span>
          <span className="brand-tagline">Full Stack Developer</span>
        </div>

        {/* BURGER MENU */}
        <div className="burger" onClick={() => setIsOpen(!isOpen)}>
          <div className={isOpen ? "line line1 open" : "line line1"}></div>
          <div className={isOpen ? "line line2 open" : "line line2"}></div>
          <div className={isOpen ? "line line3 open" : "line line3"}></div>
        </div>

        {/* NAV LINKS */}
        <div className={isOpen ? "nav-links open" : "nav-links"}>
          <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
          <Link to="/projects" onClick={() => setIsOpen(false)}>Projects</Link>
          <Link to="/about" onClick={() => setIsOpen(false)}>About</Link>
          <Link to="/contact" onClick={() => setIsOpen(false)}>Contact</Link>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;