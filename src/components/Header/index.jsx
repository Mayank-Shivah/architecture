import React, { useState, useRef, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { FaHome, FaShoppingCart, FaBars, FaTimes, FaUser } from "react-icons/fa";
import "./style.scss";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);

  // Close when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (
        menuOpen &&
        navRef.current &&
        !navRef.current.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [menuOpen]);

  // Lock body scroll when menu open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header>
        <div className="container">
          <div className="row align-items-center justify-content-between">

            {/* Logo */}
            <div className="col-lg-4 col-4">
              <Link to="/" className="logo">
                <img src="/images/logobgremove.png" alt="Logo" />
              </Link>
            </div>

            <div className="col-lg-8 col-4 d-flex justify-content-end">

              {/* Navigation */}
              <nav
                ref={navRef}
                className={`nav-links ${menuOpen ? "active" : ""}`}
              >
                <Link to="/" className="logo" onClick={closeMenu}>
                  <img src="/images/logobgremove.png" alt="Logo" />
                </Link>

                <NavLink to="/" end onClick={closeMenu}>
                  Floor Plans
                </NavLink>

                <NavLink to="/signal-property" onClick={closeMenu}>
                  Signal Properties
                </NavLink>

                <NavLink to="/about" onClick={closeMenu}>
                  About Us
                </NavLink>
                <NavLink to="/property-listing" onClick={closeMenu}>
                  Property Listing
                </NavLink>
                <NavLink to="/contact" onClick={closeMenu}>
                  Contact
                </NavLink>
                 <NavLink to="/my-account" onClick={closeMenu}>
                 My Account
                </NavLink>
                <NavLink to="/login" onClick={closeMenu}>
                  Login
                </NavLink>
                <div className="social-icons header-social-icons">
                  <a href="#facebook">
                    <img src="./images/facebook-icon.png" alt="Facebook" />
                  </a>
                  <a href="#instagram">
                    <img src="./images/instagram-icon.png" alt="Instagram" />
                  </a>
                  <a href="#linkedin">
                    <img src="./images/linkedin.png" alt="LinkedIn" />
                  </a>
                </div>
              </nav>

              {/* Right Section */}
              <div className="right-section">


                <FaShoppingCart className="cart-icon" />

                {/* Toggle Icon Switch */}
                {menuOpen ? (
                  <FaTimes
                    className="menu-toggle"
                    onClick={() => setMenuOpen(false)}
                  />
                ) : (
                  <FaBars
                    className="menu-toggle"
                    onClick={() => setMenuOpen(true)}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Overlay */}
      <div
        className={`overlay ${menuOpen ? "show" : ""}`}
        onClick={closeMenu}
      ></div>
    </>
  );
}
