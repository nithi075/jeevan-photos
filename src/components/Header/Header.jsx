import React, { useState } from "react";
import { NAV } from "../../data/content";
import "./Header.css";

export default function Header({ page, setPage }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavigation = (id) => {
    setPage(id);
    setMenuOpen(false);
  };

  return (
    <>
      {/* =========================
          HEADER
      ========================= */}
      <header
        className={`site-header ${
          menuOpen ? "site-header--menu-open" : ""
        }`}
      >
        {/* Logo */}
        <button
          type="button"
          onClick={() => handleNavigation("home")}
          className="site-header__logo"
        >
          Jeevan Fine Art Photography
        </button>

        {/* =========================
            DESKTOP NAVIGATION
        ========================= */}
        <nav className="site-header__nav">
          {NAV.map((n) => (
            <button
              type="button"
              key={n.id}
              onClick={() => handleNavigation(n.id)}
              className={
                "site-header__link" +
                (page === n.id
                  ? " site-header__link--active"
                  : "")
              }
            >
              {n.label}
            </button>
          ))}
        </nav>

        {/* =========================
            MOBILE HAMBURGER
        ========================= */}
        <button
          type="button"
          className="site-header__hamburger"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </header>


      {/* =================================================
          MOBILE MENU
      ================================================= */}
      <div
        className={`mobile-menu ${
          menuOpen ? "mobile-menu--open" : ""
        }`}
        aria-hidden={!menuOpen}
      >

        {/* =========================
            CLOSE BUTTON
        ========================= */}
        <button
          type="button"
          className="mobile-menu__close"
          onClick={() => setMenuOpen(false)}
          aria-label="Close menu"
        >
          ×
        </button>


        {/* =========================
            MOBILE NAVIGATION
        ========================= */}
        <nav className="mobile-menu__nav">
          {NAV.map((n) => (
            <button
              type="button"
              key={n.id}
              onClick={() => handleNavigation(n.id)}
              className={
                page === n.id
                  ? "mobile-menu__link mobile-menu__link--active"
                  : "mobile-menu__link"
              }
            >
              {n.label}
            </button>
          ))}
        </nav>


        {/* =================================================
            SOCIAL ICONS
        ================================================= */}
        <div className="mobile-menu__socials">

          {/* =========================
              WHATSAPP
          ========================= */}
          <a
            href="https://wa.me/919944463204"
            aria-label="WhatsApp"
            className="mobile-menu__social mobile-menu__social--whatsapp"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                d="M20.5 3.5A11.7 11.7 0 0 0 12.1 0C5.6 0 .3 5.3.3 11.8c0 2.1.6 4.1 1.6 5.9L.2 24l6.5-1.7a11.8 11.8 0 0 0 5.4 1.3h.1c6.5 0 11.8-5.3 11.8-11.8 0-3.1-1.2-6.1-3.5-8.3ZM12.1 21.6c-1.7 0-3.4-.5-4.9-1.3l-.4-.2-3.9 1 1-3.8-.3-.4a9.7 9.7 0 0 1-1.5-5.2c0-5.4 4.4-9.8 9.8-9.8 2.6 0 5.1 1 6.9 2.9a9.7 9.7 0 0 1 2.9 6.9c0 5.5-4.4 9.9-9.8 9.9Zm5.4-7.4c-.3-.2-1.7-.9-2-.9-.3-.1-.5-.1-.7.2-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-1.7-.8-2.8-1.5-3.9-3.4-.3-.5.3-.5.8-1.6.1-.2.1-.4 0-.6-.1-.2-.7-1.7-.9-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.2-1.2 2.9s1.2 3.4 1.4 3.6c.2.2 2.3 3.5 5.6 4.9 2 .9 2.8 1 3.8.8.6-.1 1.7-.7 1.9-1.3.2-.6.2-1.1.1-1.3-.2-.2-.4-.3-.7-.4Z"
              />
            </svg>
          </a>


          {/* =========================
              INSTAGRAM
          ========================= */}
          <a
            href="https://www.instagram.com/jeevan_wedding"
            aria-label="Instagram"
            className="mobile-menu__social mobile-menu__social--instagram"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <rect
                x="3"
                y="3"
                width="18"
                height="18"
                rx="5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />

              <circle
                cx="12"
                cy="12"
                r="4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />

              <circle
                cx="17.5"
                cy="6.5"
                r="1"
                fill="currentColor"
              />
            </svg>
          </a>


          {/* =========================
              YOUTUBE
          ========================= */}
          <a
            href="#youtube"
            aria-label="YouTube"
            className="mobile-menu__social mobile-menu__social--youtube"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.9V8.1l6.3 3.9-6.3 3.9Z"
                fill="currentColor"
              />
            </svg>
          </a>


          {/* =========================
              PINTEREST
          ========================= */}
          <a
            href="#pinterest"
            aria-label="Pinterest"
            className="mobile-menu__social mobile-menu__social--pinterest"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                d="M12 2a10 10 0 0 0-3.6 19.3c-.1-1.6 0-3.5.4-5.1l1.1-4.6s-.3-.7-.3-1.7c0-1.6.9-2.8 2.1-2.8 1 0 1.5.8 1.5 1.7 0 1-.6 2.4-.9 3.7-.3 1.1.5 2 1.6 2 1.9 0 3.2-2 3.2-4.9 0-2.6-1.9-4.4-4.6-4.4-3.1 0-4.9 2.3-4.9 4.7 0 .9.3 1.9.8 2.4.1.1.1.2.1.4l-.3 1.1c-.1.4-.4.5-.7.3-1.3-.6-2.1-2.5-2.1-4.1 0-3.4 2.5-6.6 7.3-6.6 3.8 0 6.8 2.7 6.8 6.3 0 3.8-2.4 6.8-5.7 6.8-1.1 0-2.2-.6-2.6-1.3l-.7 2.6c-.3 1.1-1 2.5-1.5 3.4.9.3 1.8.5 2.8.5A10 10 0 1 0 12 2Z"
                fill="currentColor"
              />
            </svg>
          </a>

        </div>
      </div>
    </>
  );
}