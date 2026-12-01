import { useState, useEffect } from "react";

const reviews = [
  {
    name: "Ayesha Khan",
    product: "Cotton Bibs Pack",
    text: "The quality is amazing. Very soft and safe for my baby. Delivery was super fast.",
    rating: 5,
  },
  {
    name: "Hassan Ali",
    product: "Baby Feeding Pillow",
    text: "This pillow made feeding so much easier. Highly recommended for new parents.",
    rating: 5,
  },
  {
    name: "Fatima Noor",
    product: "Sleeping Support Pillow",
    text: "My baby sleeps comfortably now. Fabric feels premium and gentle.",
    rating: 4,
  },
  {
    name: "Usman Raza",
    product: "Baby Toddler Walker",
    text: "Very sturdy and safe. My son loves using it every day.",
    rating: 5,
  },
  {
    name: "Sara Ahmed",
    product: "Cloth Diaper Set",
    text: "Eco-friendly and easy to wash. Totally worth the price.",
    rating: 4,
  },
  {
    name: "Bilal Sheikh",
    product: "Feeding Pillow",
    text: "Excellent quality and quick delivery. Customer support was helpful too.",
    rating: 5,
  },
  {
    name: "Hira Malik",
    product: "Cotton Bibs",
    text: "Beautiful colors and very absorbent. Loved the packaging as well.",
    rating: 5,
  },
  {
    name: "Ali Zain",
    product: "Sleeping Pillow",
    text: "Good support and soft fabric. My baby feels relaxed.",
    rating: 4,
  },
];

const ReviewsSection = () => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, [paused]);

  const prev = () =>
    setIndex((prevIdx) => (prevIdx === 0 ? reviews.length - 1 : prevIdx - 1));

  const next = () =>
    setIndex((prevIdx) => (prevIdx === reviews.length - 1 ? 0 : prevIdx + 1));

  return (
    <>
      <section
        className="reviews-section"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <span className="reviews-badge">Parent Reviews</span>
        <h2>What Parents Say About BabyzHub</h2>
        <p className="reviews-sub">Trusted by parents all across Pakistan</p>

        <div className="review-slider">
          <button
            type="button"
            className="nav-btn left"
            onClick={prev}
            aria-label="Previous review"
          >
            ‹
          </button>

          <div className="review-card" key={index}>
            <div className="quote-mark" aria-hidden>
              “
            </div>
            <div className="stars">
              {"★".repeat(reviews[index].rating)}
              {"☆".repeat(5 - reviews[index].rating)}
            </div>

            <p className="review-text">“{reviews[index].text}”</p>

            <div className="review-footer">
              <strong>{reviews[index].name}</strong>
              <span>{reviews[index].product} • Verified Parent</span>
            </div>
          </div>

          <button
            type="button"
            className="nav-btn right"
            onClick={next}
            aria-label="Next review"
          >
            ›
          </button>
        </div>

        <div className="review-dots">
          {reviews.map((r, i) => (
            <button
              key={r.name}
              type="button"
              aria-label={`View review by ${r.name}`}
              className={`review-dot ${i === index ? "active" : ""}`}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      </section>

      <style>{`
        .reviews-section {
          padding: 70px 6%;
          background: #ffffff;
          text-align: center;
          font-family: 'Poppins', sans-serif;
        }

        .reviews-badge {
          display: inline-block;
          background: rgba(7, 181, 184, 0.1);
          color: #06a4a6;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.8px;
          text-transform: uppercase;
          padding: 6px 14px;
          border-radius: 999px;
          margin-bottom: 10px;
        }

        .reviews-section h2 {
          font-size: 30px;
          margin: 0 0 8px;
          color: #222;
        }

        .reviews-sub {
          color: #6b6b6b;
          margin: 0 0 36px;
        }

        .review-slider {
          max-width: 760px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .review-card {
          position: relative;
          background: #fff;
          border: 1px solid rgba(7, 181, 184, 0.14);
          border-radius: 20px;
          padding: 36px 32px;
          box-shadow: 0 16px 42px rgba(7, 181, 184, 0.08);
          flex: 1;
          animation: reviewFade 0.45s cubic-bezier(0.22, 1, 0.36, 1);
          overflow: hidden;
        }

        .quote-mark {
          position: absolute;
          top: -8px;
          left: 20px;
          font-size: 76px;
          line-height: 1;
          color: rgba(7, 181, 184, 0.12);
          font-family: Georgia, serif;
          pointer-events: none;
        }

        @keyframes reviewFade {
          from {
            opacity: 0;
            transform: translateY(10px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .stars {
          font-size: 20px;
          color: #07B5B8;
          margin-bottom: 14px;
          letter-spacing: 2px;
        }

        .review-text {
          font-size: 16.5px;
          line-height: 1.75;
          color: #444;
          margin-bottom: 20px;
        }

        .review-footer strong {
          display: block;
          color: #111;
          font-size: 15.5px;
        }

        .review-footer span {
          font-size: 13px;
          color: #06a4a6;
          font-weight: 500;
        }

        .nav-btn {
          width: 46px;
          height: 46px;
          border-radius: 50%;
          border: none;
          background: linear-gradient(135deg, #00a9a5, #07B5B8);
          color: #fff;
          font-size: 26px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 8px 18px rgba(7, 181, 184, 0.28);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
          flex-shrink: 0;
        }

        .nav-btn:hover {
          transform: scale(1.1);
          box-shadow: 0 12px 24px rgba(7, 181, 184, 0.38);
        }

        .review-dots {
          display: flex;
          justify-content: center;
          gap: 8px;
          margin-top: 24px;
        }

        .review-dot {
          width: 8px;
          height: 8px;
          border-radius: 999px;
          border: none;
          background: rgba(7, 181, 184, 0.25);
          padding: 0;
          cursor: pointer;
          transition: width 0.3s ease, background 0.3s ease;
        }

        .review-dot.active {
          width: 24px;
          background: #07B5B8;
        }

        @media (max-width: 600px) {
          .reviews-section h2 {
            font-size: 22px;
          }
          .review-slider {
            gap: 10px;
          }
          .nav-btn {
            width: 38px;
            height: 38px;
            font-size: 22px;
          }
          .review-card {
            padding: 26px 18px;
          }
        }
      `}</style>
    </>
  );
};

export default ReviewsSection;
