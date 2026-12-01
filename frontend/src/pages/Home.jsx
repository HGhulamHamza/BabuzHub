import React, { useState, useEffect } from "react";
import { FiChevronLeft, FiChevronRight, FiArrowRight } from "react-icons/fi";
import { Link } from "react-router-dom";

const slides = [
  { src: "/two.png", alt: "BabyzHub Banner 1" },
  { src: "/BABY.png", alt: "BabyzHub Banner 2" },
];

function Home() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 4200);
    return () => clearInterval(interval);
  }, [paused]);

  const prevSlide = () =>
    setActiveIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  const nextSlide = () =>
    setActiveIndex((prev) => (prev + 1) % slides.length);

  return (
    <>
      <section
        className="home-container"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div
          className="slider-track"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {slides.map((slide, idx) => (
            <div
              key={slide.src}
              className={`slide-item ${idx === activeIndex ? "is-active" : ""}`}
            >
              <img src={slide.src} alt={slide.alt} />
            </div>
          ))}
        </div>

        <button
          type="button"
          className="slider-arrow left"
          onClick={prevSlide}
          aria-label="Previous banner"
        >
          <FiChevronLeft />
        </button>

        <button
          type="button"
          className="slider-arrow right"
          onClick={nextSlide}
          aria-label="Next banner"
        >
          <FiChevronRight />
        </button>

        <div className="hero-bottom-bar">
          <div className="slider-dots" role="tablist" aria-label="Banner slides">
            {slides.map((slide, idx) => (
              <button
                key={slide.src}
                type="button"
                aria-label={`Go to slide ${idx + 1}`}
                className={`slider-dot ${idx === activeIndex ? "active" : ""}`}
                onClick={() => setActiveIndex(idx)}
              />
            ))}
          </div>

          <Link to="/product" className="hero-cta-pill">
            Shop All Essentials <FiArrowRight className="cta-arrow" />
          </Link>
        </div>
      </section>

      <style>{`
        .home-container {
          position: relative;
          width: 100%;
          overflow: hidden;
          background: #f8fafa;
          box-sizing: border-box;
        }

        .slider-track {
          display: flex;
          width: 100%;
          transition: transform 0.75s cubic-bezier(0.22, 1, 0.36, 1);
          will-change: transform;
        }

        .slide-item {
          min-width: 100%;
          overflow: hidden;
          position: relative;
        }

        .slide-item img {
          width: 100%;
          display: block;
          object-fit: cover;
          transform: scale(1.03);
          transition: transform 4.5s ease;
        }

        .slide-item.is-active img {
          transform: scale(1);
        }

        .slider-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%) scale(0.95);
          width: 44px;
          height: 44px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.55);
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(8px);
          color: #008f8b;
          font-size: 22px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          opacity: 0;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
          transition: opacity 0.3s ease, transform 0.3s ease, background 0.25s ease, color 0.25s ease;
          z-index: 5;
        }

        .home-container:hover .slider-arrow {
          opacity: 1;
          transform: translateY(-50%) scale(1);
        }

        .slider-arrow:hover {
          background: #00a9a5;
          color: #fff;
          transform: translateY(-50%) scale(1.08);
        }

        .slider-arrow.left {
          left: 20px;
        }

        .slider-arrow.right {
          right: 20px;
        }

        .hero-bottom-bar {
          position: absolute;
          bottom: 18px;
          left: 0;
          right: 0;
          padding: 0 28px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          pointer-events: none;
          z-index: 5;
        }

        .slider-dots {
          display: flex;
          gap: 8px;
          background: rgba(255, 255, 255, 0.82);
          backdrop-filter: blur(8px);
          padding: 7px 12px;
          border-radius: 999px;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
          pointer-events: auto;
        }

        .slider-dot {
          width: 9px;
          height: 9px;
          border-radius: 999px;
          border: none;
          background: rgba(0, 169, 165, 0.3);
          cursor: pointer;
          padding: 0;
          transition: width 0.35s ease, background 0.3s ease;
        }

        .slider-dot.active {
          width: 26px;
          background: #00a9a5;
        }

        .hero-cta-pill {
          pointer-events: auto;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 20px;
          border-radius: 999px;
          background: linear-gradient(135deg, #00a9a5, #07B5B8);
          color: #fff;
          font-size: 13.5px;
          font-weight: 600;
          text-decoration: none;
          box-shadow: 0 10px 24px rgba(0, 169, 165, 0.35);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }

        .hero-cta-pill:hover {
          transform: translateY(-2px);
          box-shadow: 0 14px 30px rgba(0, 169, 165, 0.45);
        }

        .hero-cta-pill .cta-arrow {
          transition: transform 0.25s ease;
        }

        .hero-cta-pill:hover .cta-arrow {
          transform: translateX(4px);
        }

        @media (max-width: 768px) {
          .slider-arrow {
            opacity: 0.9;
            width: 36px;
            height: 36px;
            font-size: 18px;
          }
          .slider-arrow.left {
            left: 10px;
          }
          .slider-arrow.right {
            right: 10px;
          }
          .hero-bottom-bar {
            bottom: 10px;
            padding: 0 14px;
          }
          .hero-cta-pill {
            padding: 7px 14px;
            font-size: 12px;
          }
        }
      `}</style>
    </>
  );
}

export default Home;
