import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">

      {/* =========================
          FOOTER MAIN
      ========================= */}
      <div className="footer__main">

        {/* Contact */}
        <div className="footer__title">
          Contact Me
        </div>


        {/* My Blog */}
        <div className="footer__item">
          <div className="footer__label">
            My Blog
          </div>

          <div className="footer__link">
            Wedding Stories →
          </div>
        </div>


        {/* Booking */}
        <div className="footer__item">
          <div className="footer__label">
            Booking
          </div>

          <a
            href="https://wa.me/919944463204"
            className="footer__link"
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp →
          </a>
        </div>


        {/* New Works */}
        <div className="footer__item">
          <div className="footer__label">
            New Works
          </div>

          <a
            href="https://www.instagram.com/jeevan_wedding"
            className="footer__link"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram →
          </a>
        </div>

      </div>


      {/* =========================
          FOOTER BOTTOM
      ========================= */}
      <div className="footer__bottom">
        © 2026 Jeevan Fine Art Photography.
        All Rights Reserved.
      </div>

    </footer>
  );
}