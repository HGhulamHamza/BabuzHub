import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import ReviewsSection from "../components/ReviewSection";

const statsData = [
  {
    id: 1,
    label: "Fast Shipping",
    sub: "Orders delivered quickly across Pakistan",
    pct: 97,
  },
  {
    id: 2,
    label: "Trusted Quality Products",
    sub: "Carefully chosen and safety-tested products",
    pct: 93,
  },
  {
    id: 3,
    label: "Secure Payments",
    sub: "Safe and seamless checkout experience",
    pct: 100,
  },
];

const WhyUs = () => {
  const radius = 45;
  const circumference = 2 * Math.PI * radius;

  const statsSectionRef = useRef(null);
  const heroRef = useRef(null);
  const cardsRef = useRef(null);

  const [statsVisible, setStatsVisible] = useState(false);
  const [heroVisible, setHeroVisible] = useState(false);
  const [cardsVisible, setCardsVisible] = useState(false);
  const [counts, setCounts] = useState(statsData.map(() => 0));

  useEffect(() => {
    const observe = (el, setter, threshold = 0.2) => {
      if (!el) return null;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setter(true);
            observer.disconnect();
          }
        },
        { threshold }
      );
      observer.observe(el);
      return observer;
    };

    const obsHero = observe(heroRef.current, setHeroVisible, 0.15);
    const obsStats = observe(statsSectionRef.current, setStatsVisible, 0.25);
    const obsCards = observe(cardsRef.current, setCardsVisible, 0.2);

    return () => {
      obsHero?.disconnect();
      obsStats?.disconnect();
      obsCards?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!statsVisible) return;
    const duration = 900;
    const start = performance.now();
    let frameId;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCounts(statsData.map((s) => Math.round(s.pct * eased)));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [statsVisible]);

  const dashOffsetFor = (pct) => circumference * (1 - pct / 100);

  return (
    <>
      {/* ===== Section 1: Hero / Top ===== */}
      <section
        ref={heroRef}
        className={`why-section top-section bh-reveal ${
          heroVisible ? "is-visible" : ""
        }`}
        id="whyus"
      >
        <div className="why-left">
          <div className="why-img-frame">
            <img
              src="/WhyUS.jpg"
              alt="BabyzHub Products"
              className="first-img"
            />
          </div>
        </div>

        <div className="why-right">
          <span className="why-pill">Why Parents Love Us</span>
          <h2>Trusted Baby Care Essentials for Every Little Step</h2>
          <p>
            At <strong>BabyzHub</strong>, we care about your baby’s safety,
            comfort, and happiness. That’s why we bring you high-quality baby
            products that are soft, safe, and loved by parents.
          </p>
          <Link to="/product" className="shop-link">
            Shop Now <span className="arrow">→</span>
          </Link>
        </div>
      </section>

      {/* ===== Section 2: Stats (circles) ===== */}
      <section
        ref={statsSectionRef}
        className={`why-section stats-section bh-reveal ${
          statsVisible ? "is-visible" : ""
        }`}
      >
        <div className="stats-left">
          <h2>What makes BabyzHub different from others</h2>
          <p>
            We combine trusted product quality, lightning-fast delivery, and
            secure payment methods to make parenting easier. Our products are
            carefully selected, safety-checked, and delivered with love to
            thousands of happy parents.
          </p>
        </div>

        <div className="stats-right">
          {statsData.map((s, i) => (
            <div className="circle-item-row" key={s.id}>
              <div className="circle-item" aria-hidden>
                <svg
                  className="progress-ring"
                  viewBox="0 0 110 110"
                  role="img"
                  aria-label={`${s.pct} percent`}
                >
                  <circle className="ring-bg" cx="55" cy="55" r={radius} />
                  <circle
                    className="ring"
                    cx="55"
                    cy="55"
                    r={radius}
                    style={{
                      strokeDasharray: circumference,
                      strokeDashoffset: statsVisible
                        ? dashOffsetFor(s.pct)
                        : dashOffsetFor(0),
                    }}
                  />
                  <text x="50%" y="52%" textAnchor="middle" className="percent-text">
                    {counts[i]}%
                  </text>
                </svg>
              </div>

              <div className="circle-text">
                <h4>{s.label}</h4>
                <p>{s.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== Section 3: Feature Cards ===== */}
      <section
        ref={cardsRef}
        className={`cards-section bh-reveal ${cardsVisible ? "is-visible" : ""}`}
      >
        <div className="cards-inner">
          <article className="feature-card card-shadow">
            <div className="card-icon" aria-hidden>
              <svg viewBox="0 0 24 24" className="icon-svg">
                <path
                  d="M3 7h13v7h-1.5a3.5 3.5 0 0 0-7 0H3V7z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M16 10h4l1 2v3"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="7.5" cy="17.5" r="1.6" fill="currentColor" />
                <circle cx="18.5" cy="17.5" r="1.6" fill="currentColor" />
              </svg>
            </div>
            <div className="card-body">
              <h4>Fast Shipping</h4>
              <p>Fast shipping all over Pakistan.</p>
            </div>
          </article>

          <article className="feature-card card-shadow">
            <div className="card-icon" aria-hidden>
              <svg viewBox="0 0 24 24" className="icon-svg">
                <path
                  d="M21 15v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1h4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M7 13l4-4 4 4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M11 9v8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="card-body">
              <h4>Easy Returns</h4>
              <p>Hassle-free 14 days return policy.</p>
            </div>
          </article>

          <article className="feature-card card-shadow">
            <div className="card-icon" aria-hidden>
              <svg viewBox="0 0 24 24" className="icon-svg">
                <path
                  d="M3 13v-1a9 9 0 0 1 18 0v1"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M5 13v4a2 2 0 0 0 2 2h.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M19 13v4a2 2 0 0 1-2 2h-.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="card-body">
              <h4>24/7 Support</h4>
              <p>We are always here to help you.</p>
            </div>
          </article>
        </div>
      </section>

      <ReviewsSection />

      {/* ===== Footer ===== */}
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
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <a href="#whyus">Why Us</a>
              </li>
              <li>
                <Link to="/product">Products</Link>
              </li>
              <li>
                <Link to="/cart">Cart</Link>
              </li>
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
          --muted: #6b6b6b;
          --bg-soft: #f8f9fa;
          --max-width: 1200px;
        }

        .top-section {
          display: flex;
          gap: 36px;
          align-items: center;
          padding: 56px 6%;
          max-width: var(--max-width);
          margin: 0 auto;
        }

        .why-left {
          flex: 0 0 54%;
        }

        .why-img-frame {
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 14px 36px rgba(0, 0, 0, 0.08);
        }

        .first-img {
          width: 100%;
          height: 520px;
          object-fit: cover;
          display: block;
          transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .why-img-frame:hover .first-img {
          transform: scale(1.04);
        }

        .why-right {
          flex: 1;
        }

        .why-pill {
          display: inline-block;
          background: rgba(7, 181, 184, 0.12);
          color: var(--accent-2);
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.8px;
          text-transform: uppercase;
          padding: 6px 14px;
          border-radius: 999px;
          margin-bottom: 12px;
        }

        .why-right h2 {
          font-size: 31px;
          color: #222;
          margin: 0 0 14px;
          line-height: 1.2;
        }

        .why-right p {
          color: var(--muted);
          line-height: 1.75;
          margin-bottom: 22px;
        }

        .shop-link {
          color: #fff;
          background: linear-gradient(135deg, #00a9a5, var(--accent));
          text-decoration: none;
          font-weight: 600;
          padding: 12px 24px;
          border-radius: 999px;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          box-shadow: 0 10px 22px rgba(7, 181, 184, 0.28);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }

        .shop-link .arrow {
          transition: transform 0.25s ease;
        }

        .shop-link:hover {
          transform: translateY(-2px);
          box-shadow: 0 14px 28px rgba(7, 181, 184, 0.38);
        }

        .shop-link:hover .arrow {
          transform: translateX(4px);
        }

        /* ===== Stats Section ===== */
        .stats-section {
          display: flex;
          gap: 36px;
          align-items: center;
          padding: 46px 6%;
          max-width: var(--max-width);
          margin: 0 auto;
          background: #fff;
        }

        .stats-left {
          flex: 1;
          padding-right: 24px;
        }

        .stats-left h2 {
          font-size: 27px;
          color: #222;
          margin: 0 0 12px;
        }

        .stats-left p {
          color: var(--muted);
          line-height: 1.75;
        }

        .stats-right {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .circle-item-row {
          display: flex;
          align-items: center;
          gap: 18px;
          padding: 12px 14px;
          border-radius: 14px;
          border: 1px solid transparent;
          transition: background 0.25s ease, border-color 0.25s ease, transform 0.25s ease;
        }

        .circle-item-row:hover {
          background: rgba(7, 181, 184, 0.05);
          border-color: rgba(7, 181, 184, 0.16);
          transform: translateX(4px);
        }

        .circle-item {
          width: 106px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .circle-text {
          text-align: left;
        }

        .progress-ring {
          width: 106px;
          height: 106px;
          display: block;
        }

        .progress-ring .ring-bg {
          fill: none;
          stroke: #eaf3f3;
          stroke-width: 8;
        }

        .progress-ring .ring {
          fill: none;
          stroke: var(--accent);
          stroke-width: 8;
          stroke-linecap: round;
          transform: rotate(-90deg);
          transform-origin: 55px 55px;
          transition: stroke-dashoffset 1s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .percent-text {
          font-size: 16px;
          fill: var(--accent-2);
          font-weight: 700;
          dominant-baseline: middle;
        }

        .circle-text h4 {
          font-size: 15.5px;
          margin: 0 0 4px;
          color: #222;
        }

        .circle-text p {
          margin: 0;
          font-size: 13.5px;
          color: var(--muted);
        }

        /* ===== Cards Section ===== */
        .cards-section {
          padding: 42px 6%;
          background: var(--bg-soft);
        }

        .cards-inner {
          max-width: var(--max-width);
          margin: 0 auto;
          display: flex;
          gap: 22px;
          justify-content: center;
          align-items: stretch;
          flex-wrap: wrap;
        }

        .feature-card {
          background: #fff;
          border-radius: 16px;
          padding: 22px;
          display: flex;
          gap: 16px;
          align-items: center;
          width: 340px;
          transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1),
                      box-shadow 0.3s ease,
                      border-color 0.3s ease;
          border: 1px solid rgba(7, 181, 184, 0.08);
        }

        .card-shadow {
          box-shadow: 0 10px 28px rgba(2, 14, 24, 0.05);
        }

        .feature-card:hover {
          transform: translateY(-8px);
          border-color: rgba(7, 181, 184, 0.28);
          box-shadow: 0 18px 38px rgba(7, 181, 184, 0.14);
        }

        .card-icon {
          width: 64px;
          height: 64px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, rgba(7, 181, 184, 0.14), rgba(6, 164, 166, 0.05));
          flex-shrink: 0;
          transition: transform 0.3s ease, background 0.3s ease;
        }

        .feature-card:hover .card-icon {
          transform: scale(1.08) rotate(-3deg);
          background: linear-gradient(135deg, rgba(7, 181, 184, 0.22), rgba(6, 164, 166, 0.1));
        }

        .icon-svg {
          width: 34px;
          height: 34px;
          color: var(--accent);
        }

        .card-body h4 {
          margin: 0;
          font-size: 16px;
          color: #111;
        }

        .card-body p {
          margin: 5px 0 0;
          color: var(--muted);
          font-size: 14px;
        }

        /* ===== Footer ===== */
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

        .footer-center {
          flex: 0 0 260px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .footer-right {
          flex: 1;
        }

        .footer-left h3 {
          margin: 0 0 12px;
          font-size: 20px;
          color: rgba(255, 255, 255, 0.96);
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
          color: rgba(255, 255, 255, 0.95);
          text-decoration: none;
          font-size: 15px;
          transition: opacity 0.2s ease, padding-left 0.2s ease;
        }

        .quick-links a:hover {
          text-decoration: underline;
          padding-left: 4px;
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

        .footer-bottom {
          text-align: center;
          color: rgba(255, 255, 255, 0.92);
          padding: 18px 6% 32px;
          border-top: 1px solid rgba(255, 255, 255, 0.15);
          font-size: 14px;
        }

        @media (max-width: 1000px) {
          .top-section {
            padding: 36px 5%;
            flex-direction: column;
            gap: 22px;
          }
          .first-img {
            height: 320px;
          }
          .stats-section {
            flex-direction: column;
            padding: 28px 5%;
          }
          .stats-right {
            width: 100%;
          }
          .cards-inner {
            flex-direction: column;
            align-items: center;
            gap: 16px;
          }
          .footer-main {
            flex-direction: column;
            text-align: center;
            padding: 0 5%;
            gap: 18px;
          }
          .footer-right {
            display: none;
          }
        }

        @media (max-width: 480px) {
          .progress-ring {
            width: 88px;
            height: 88px;
          }
          .circle-item {
            width: 88px;
          }
          .percent-text {
            font-size: 14px;
          }
          .why-right h2 {
            font-size: 22px;
          }
          .feature-card {
            width: 100%;
          }
          .card-icon {
            width: 56px;
            height: 56px;
          }
        }
      `}</style>
    </>
  );
};

export default WhyUs;
