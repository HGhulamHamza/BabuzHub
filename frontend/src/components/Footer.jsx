import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <>
      <footer className="site-footer">
        <div className="footer-waves" aria-hidden>
          <svg
            className="wave wave-1"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path d="M0,48 C150,120 350,0 600,40 C850,80 1050,20 1200,48 L1200,120 L0,120 Z"></path>
          </svg>

          <svg
            className="wave wave-2"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path d="M0,70 C200,10 400,100 600,70 C800,40 1000,90 1200,50 L1200,120 L0,120 Z"></path>
          </svg>
        </div>

        <div className="footer-main">
          <div className="footer-left">
            <h3>Quick links</h3>
            <ul className="quick-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/why-us">Why Us</Link></li>
              <li><Link to="/product">Products</Link></li>
              <li><Link to="/cart">Cart</Link></li>
            </ul>
          </div>

          <div className="footer-center">
            <img
              src="/logo.png"
              alt="BabyzHub Logo"
              className="footer-logo"
            />
          </div>

          <div className="footer-right" />
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} BabyzHub. All rights reserved. | Created
            by Nuvayra
          </p>
        </div>
      </footer>

      <style>{`
        :root {
          --accent: #07B5B8;
          --accent-2: #06a4a6;
          --max-width: 1200px;
        }

        .site-footer {
          position: relative;
          background: linear-gradient(180deg, var(--accent) 0%, var(--accent-2) 100%);
          color: #fff;
          overflow: visible;
          margin-top: 90px;
          padding-top: 10px;
        }

        .footer-waves {
          position: absolute;
          top: -118px;
          left: 0;
          right: 0;
          height: 140px;
          pointer-events: none;
          overflow: hidden;
        }

        .wave {
          width: 100%;
          height: 140px;
          display: block;
        }

        .wave-1 path {
          fill: rgba(7, 181, 184, 0.16);
        }

        .wave-2 {
          position: absolute;
          top: 8px;
          left: 0;
          right: 0;
        }

        .wave-2 path {
          fill: rgba(7, 181, 184, 0.28);
        }

        .footer-main {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          max-width: var(--max-width);
          margin: 34px auto 12px;
          padding: 0 6%;
        }

        .footer-left {
          flex: 1;
        }

        .footer-left h3 {
          margin: 0 0 12px;
          font-size: 20px;
        }

        .quick-links {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .quick-links a {
          color: #fff;
          text-decoration: none;
          font-size: 15px;
          transition: padding-left 0.2s ease, opacity 0.2s ease;
        }

        .quick-links a:hover {
          text-decoration: underline;
          padding-left: 4px;
        }

        .footer-center {
          flex: 0 0 220px;
          display: flex;
          justify-content: center;
        }

        .footer-logo {
          max-width: 105px;
          width: 100%;
          height: auto;
          background: transparent;
          filter: brightness(0) invert(1) drop-shadow(0 6px 16px rgba(0, 0, 0, 0.16));
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease;
          opacity: 0.95;
        }

        .footer-logo:hover {
          transform: translateY(-4px) scale(1.05);
          opacity: 1;
        }

        .footer-right {
          flex: 1;
        }

        .footer-bottom {
          text-align: center;
          padding: 18px 6% 32px;
          border-top: 1px solid rgba(255, 255, 255, 0.15);
          font-size: 14px;
        }

        @media (max-width: 1000px) {
          .footer-main {
            flex-direction: column;
            text-align: center;
            gap: 18px;
          }

          .footer-right {
            display: none;
          }
        }
      `}</style>
    </>
  );
};

export default Footer;
