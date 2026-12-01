import React, { useState, useEffect } from "react";
import { FiSearch, FiShoppingBag, FiMenu, FiX } from "react-icons/fi";
import { Link, useNavigate, useLocation } from "react-router-dom";

function Navbar({ cartItems = [] }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const totalItems = cartItems.reduce(
    (sum, item) => sum + (item.quantity || 1),
    0
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    navigate(trimmed ? `/product?q=${encodeURIComponent(trimmed)}` : "/product");
    setSearchOpen(false);
    setMenuOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <div className="announcement-bar">
        <span className="announcement-dot" />
        <p>
          Trusted Baby Care Essentials • Fast Delivery Across Pakistan • 14-Day
          Easy Returns
        </p>
      </div>

      <nav className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
        <div className="nav-left">
          <Link
            to="/"
            className={`nav-link ${isActive("/") ? "active" : ""}`}
          >
            Home
          </Link>
          <Link
            to="/why-us"
            className={`nav-link ${isActive("/why-us") ? "active" : ""}`}
          >
            Why Us?
          </Link>
          <Link
            to="/product"
            className={`nav-link ${
              location.pathname.startsWith("/product") ? "active" : ""
            }`}
          >
            Products
          </Link>
        </div>

        <Link to="/" className="nav-center" aria-label="BabyzHub Home">
          <img src="/logo.png" alt="BabyzHub Logo" className="nav-logo" />
        </Link>

        <div className="nav-right">
          <form
            className={`nav-search-form ${searchOpen ? "open" : ""}`}
            onSubmit={handleSearchSubmit}
          >
            <input
              type="text"
              placeholder="Search baby essentials..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search products"
            />
          </form>

          <button
            type="button"
            className="nav-icon-btn"
            aria-label="Toggle search"
            onClick={() => setSearchOpen((prev) => !prev)}
          >
            <FiSearch className="nav-icon" />
          </button>

          <button
            type="button"
            className="nav-icon-btn cart-icon-btn"
            aria-label="View cart"
            onClick={() => navigate("/cart")}
          >
            <FiShoppingBag className="nav-icon" />
            {totalItems > 0 && (
              <span className="cart-badge" key={totalItems}>
                {totalItems}
              </span>
            )}
          </button>

          <button
            type="button"
            className="menu-icon"
            aria-label="Toggle navigation menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>

        {menuOpen && (
          <div className="mobile-menu">
            <form className="mobile-search" onSubmit={handleSearchSubmit}>
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit">Go</button>
            </form>
            <Link
              to="/"
              className={`mobile-link ${isActive("/") ? "active" : ""}`}
              onClick={() => setMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/why-us"
              className={`mobile-link ${isActive("/why-us") ? "active" : ""}`}
              onClick={() => setMenuOpen(false)}
            >
              Why Us?
            </Link>
            <Link
              to="/product"
              className={`mobile-link ${
                location.pathname.startsWith("/product") ? "active" : ""
              }`}
              onClick={() => setMenuOpen(false)}
            >
              Products
            </Link>
          </div>
        )}
      </nav>

      <style>{`
        .announcement-bar {
          background: linear-gradient(90deg, #008f8b, #00a9a5, #07B5B8, #00a9a5);
          background-size: 200% 100%;
          animation: announceShift 8s ease infinite;
          color: #fff;
          font-size: 12.5px;
          font-weight: 500;
          padding: 7px 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          text-align: center;
          letter-spacing: 0.3px;
        }

        .announcement-bar p {
          margin: 0;
        }

        .announcement-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #fff;
          box-shadow: 0 0 8px rgba(255,255,255,0.9);
          animation: dotPulse 1.8s ease-in-out infinite;
          flex-shrink: 0;
        }

        @keyframes announceShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        @keyframes dotPulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.4); opacity: 0.65; }
        }

        .navbar {
          width: 100%;
          height: 96px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px 50px;
          background: rgba(255, 255, 255, 0.92);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          position: sticky;
          top: 0;
          z-index: 1000;
          border-bottom: 1px solid rgba(0, 169, 165, 0.12);
          font-family: 'Poppins', sans-serif;
          box-sizing: border-box;
          transition: height 0.3s ease, box-shadow 0.3s ease, background 0.3s ease;
        }

        .navbar-scrolled {
          height: 82px;
          background: rgba(255, 255, 255, 0.97);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.07);
        }

        .nav-left {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .nav-link {
          text-decoration: none;
          font-size: 15px;
          color: #333;
          font-weight: 500;
          padding: 7px 15px;
          border-radius: 999px;
          position: relative;
          transition: color 0.25s ease, background 0.25s ease, transform 0.25s ease;
        }

        .nav-link:hover {
          color: #00a9a5;
          background: rgba(0, 169, 165, 0.08);
          transform: translateY(-1px);
        }

        .nav-link.active {
          background: linear-gradient(135deg, #00a9a5, #07B5B8);
          color: #fff;
          box-shadow: 0 6px 16px rgba(0, 169, 165, 0.28);
        }

        .nav-center {
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .nav-center .nav-logo {
          width: 112px;
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), width 0.3s ease;
        }

        .navbar-scrolled .nav-center .nav-logo {
          width: 96px;
        }

        .nav-center:hover .nav-logo {
          transform: scale(1.05);
        }

        .nav-right {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .nav-search-form {
          width: 0;
          opacity: 0;
          overflow: hidden;
          transition: width 0.35s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.25s ease;
        }

        .nav-search-form.open {
          width: 210px;
          opacity: 1;
        }

        .nav-search-form input {
          width: 100%;
          padding: 8px 14px;
          border-radius: 999px;
          border: 1.5px solid rgba(0, 169, 165, 0.45);
          outline: none;
          font-size: 13.5px;
          font-family: inherit;
          background: #f8fafa;
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }

        .nav-search-form input:focus {
          border-color: #00a9a5;
          background: #fff;
          box-shadow: 0 0 0 3px rgba(0, 169, 165, 0.14);
        }

        .nav-icon-btn {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          border: 1px solid rgba(0, 0, 0, 0.06);
          background: #f8fafa;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          position: relative;
          transition: background 0.25s ease, transform 0.25s ease, border-color 0.25s ease;
        }

        .nav-icon-btn:hover {
          background: rgba(0, 169, 165, 0.12);
          border-color: rgba(0, 169, 165, 0.3);
          transform: translateY(-2px);
        }

        .nav-icon {
          font-size: 19px;
          color: #333;
          transition: color 0.25s ease;
        }

        .nav-icon-btn:hover .nav-icon {
          color: #00a9a5;
        }

        .cart-badge {
          position: absolute;
          top: -4px;
          right: -4px;
          min-width: 20px;
          height: 20px;
          padding: 0 5px;
          border-radius: 999px;
          background: #00a9a5;
          color: #fff;
          font-size: 11px;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2px solid #fff;
          animation: badgePop 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        @keyframes badgePop {
          0% { transform: scale(0.4); }
          100% { transform: scale(1); }
        }

        .menu-icon {
          display: none;
          width: 42px;
          height: 42px;
          border-radius: 50%;
          border: 1px solid rgba(0,0,0,0.06);
          background: #f8fafa;
          font-size: 22px;
          color: #333;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }

        .mobile-menu {
          display: none;
          flex-direction: column;
          background: rgba(255, 255, 255, 0.98);
          backdrop-filter: blur(12px);
          position: absolute;
          top: 100%;
          left: 0;
          width: 100%;
          border-top: 1px solid #eee;
          box-shadow: 0 16px 32px rgba(0,0,0,0.08);
          padding: 16px 20px;
          gap: 6px;
          animation: bhSlideDown 0.25s ease;
        }

        .mobile-search {
          display: flex;
          gap: 8px;
          margin-bottom: 8px;
        }

        .mobile-search input {
          flex: 1;
          padding: 10px 14px;
          border-radius: 10px;
          border: 1px solid #d7eaea;
          font-family: inherit;
          outline: none;
        }

        .mobile-search button {
          padding: 10px 16px;
          border-radius: 10px;
          border: none;
          background: #00a9a5;
          color: #fff;
          font-weight: 600;
          cursor: pointer;
        }

        .mobile-link {
          padding: 12px 16px;
          border-radius: 10px;
          text-decoration: none;
          color: #333;
          font-weight: 500;
          transition: 0.25s;
        }

        .mobile-link:hover,
        .mobile-link.active {
          background: rgba(0, 169, 165, 0.1);
          color: #00a9a5;
          font-weight: 600;
        }

        @media (max-width: 900px) {
          .navbar {
            padding: 12px 24px;
            height: 82px;
          }
          .nav-left,
          .nav-search-form {
            display: none;
          }
          .menu-icon {
            display: flex;
          }
          .mobile-menu {
            display: flex;
          }
        }

        @media (max-width: 500px) {
          .navbar {
            padding: 10px 16px;
            height: 76px;
          }
          .nav-center .nav-logo {
            width: 88px;
          }
          .announcement-bar {
            font-size: 11px;
            padding: 6px 10px;
          }
        }
      `}</style>
    </>
  );
}

export default Navbar;
