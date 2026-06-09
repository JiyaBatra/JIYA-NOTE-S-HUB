import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../index.css";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <h2 className="nav-logo">Jiya Notes Hub</h2>

        <ul className={`nav-links ${open ? "active" : ""}`}>
          <li>
            <Link to="/" onClick={() => setOpen(false)}>Home</Link>
          </li>

          <li>
            <Link to="/notes" onClick={() => setOpen(false)}>Notes</Link>
          </li>

          <li>
            <Link to="/about" onClick={() => setOpen(false)}>About</Link>
          </li>

          <li>
            <Link to="/contact" onClick={() => setOpen(false)}>Contact</Link>
          </li>

          <li>
            <Link to="/feedback" onClick={() => setOpen(false)}>Feedback</Link>
          </li>

          <li>
            <Link to="/login" onClick={() => setOpen(false)}>Login</Link>
          </li>

          <li>
            <Link to="/register" onClick={() => setOpen(false)}>Register</Link>
          </li>
        </ul>

        <div className="hamburger" onClick={() => setOpen(!open)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>

      <div className={`side-menu ${open ? "open" : ""}`}>
        <ul>
          <li><Link to="/" onClick={() => setOpen(false)}>Home</Link></li>
          <li><Link to="/notes" onClick={() => setOpen(false)}>Notes</Link></li>
          <li><Link to="/about" onClick={() => setOpen(false)}>About</Link></li>
          <li><Link to="/contact" onClick={() => setOpen(false)}>Contact</Link></li>
          <li><Link to="/feedback" onClick={() => setOpen(false)}>Feedback</Link></li>
          <li><Link to="/login" onClick={() => setOpen(false)}>Login</Link></li>
          <li><Link to="/register" onClick={() => setOpen(false)}>Register</Link></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;