import React, { useEffect, useRef, useState } from "react";
import { RiMenu3Fill, RiCloseFill } from "react-icons/ri";
import { Link } from "react-router-dom";

import "./topnavbar.scss";
function TopNavBar() {
  const [isActive, setIsActive] = useState(false);
  const menuRef = useRef(null);
  const toggleButtonRef = useRef(null);

  const toggleMenu = () => setIsActive((v) => !v);
  const closeMenu = () => setIsActive(false);

  useEffect(() => {
    if (!isActive) return;
    const handleOutsideClick = (event) => {
      const menu = menuRef.current;
      const btn = toggleButtonRef.current;
      if (!menu || !btn) return;
      if (!menu.contains(event.target) && !btn.contains(event.target)) {
        setIsActive(false);
      }
    };
    const handleEsc = (event) => {
      if (event.key === "Escape") setIsActive(false);
    };
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [isActive]);

  const handleNavClick = () => closeMenu();

  return (
    <div className="container d-flex align-items-center justify-content-between top-nav-bar">
      <span className="brand">DIGI-M</span>

      {/* Desktop navigation */}
      <nav className="desktop-nav">
        <Link className="nav-link" to="/">Home</Link>
        <Link className="nav-link" to="/about">About</Link>
        <Link className="nav-link" to="/service">Services</Link>
        <Link className="nav-link" to="/work">Our Work</Link>
        <Link className="nav-link" to="/contact">Contact</Link>
        <Link className="nav-link" to="/login">Login</Link>
      </nav>
      {/* Mobile toggle */}
      <button
        ref={toggleButtonRef}
        onClick={toggleMenu}
        className={`mobile-toggle ${isActive ? "open" : ""}`}
        aria-label={isActive ? "Close navigation" : "Open navigation"}
        aria-expanded={isActive}
        aria-controls="mobileNav"
      >
        {isActive ? (
          <RiCloseFill className="menu-icon" />
        ) : (
          <RiMenu3Fill className="menu-icon" />
        )}
      </button>

      {/* Overlay */}
      <div className={`nav-overlay ${isActive ? "show" : ""}`} onClick={closeMenu} />

      {/* Mobile side menu */}
      <div
        id="mobileNav"
        ref={menuRef}
        className={`side-menu ${isActive ? "active-nav" : ""}`}
        role="dialog"
        aria-modal="true"
      >
        <div className="menu-items">
          <Link className="nav-link" to="/" onClick={handleNavClick}>Home</Link>
          <Link className="nav-link" to="/about" onClick={handleNavClick}>About</Link>
          <Link className="nav-link" to="/service" onClick={handleNavClick}>Services</Link>
          <Link className="nav-link" to="/work" onClick={handleNavClick}>Our Work</Link>
          <Link className="nav-link" to="/contact" onClick={handleNavClick}>Contact</Link>
          <Link className="nav-link" to="/login" onClick={handleNavClick}>Login</Link>
        </div>
      </div>
    </div>
  );
}

export default TopNavBar;
