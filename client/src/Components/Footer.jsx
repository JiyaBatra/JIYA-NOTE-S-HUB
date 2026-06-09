import React from "react";
import { Link } from "react-router-dom";
import "../index.css";
import { FaLinkedinIn, FaInstagram, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-logo">
          <h2>Jiya Notes</h2>
          <p>Smart notes & resources for your learning journey.</p>
        </div>

        <div className="footer-links">
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/notes">Notes</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-social">
          <a href="https://www.linkedin.com/in/jiya-batra-12b02b289" target="_blank">
            <FaLinkedinIn />
          </a>
          <a href="https://www.instagram.com/jiya_the_coolartist/" target="_blank">
            <FaInstagram />
          </a>
          <a href="mailto:jiyabatra0007@gmail.com">
            <FaEnvelope />
          </a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 Jiya Notes</p>
      </div>
    </footer>
  );
};

export default Footer;