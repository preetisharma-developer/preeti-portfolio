import React from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg custom-navbar">
      <div className="container">
        <a className="navbar-brand brand-name" href="/">
          Preeti<span>.</span>
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#myNavbar"
          aria-controls="myNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse"
          id="myNavbar"
        >
          <ul className="navbar-nav ms-auto align-items-lg-center">
            <li className="nav-item">
              <Link className="nav-link" to='/home'>Home</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to='/about'>About</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to='/contact'>Contact</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to='/service'>Service</Link>
            </li>

            <li className="nav-item ms-lg-3">
              <a className="navbar-contact-btn" href="/contact">
                Let's Talk ↗
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;