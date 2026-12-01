import React from "react";
import { Link } from "react-router-dom";
import firstImg from "../assets/first.jpeg";
import secondImg from "../assets/second.png";
import forthImg from "../assets/forth.png";
import fifthImg from "../assets/fifth.jpeg";

const TrendingProducts = () => {
  const products = [
    {
      id: "old-1",
      title: "Baby Toddler Walker",
      img: firstImg,
    },
    {
      id: "old-2",
      title: "Adjustable Cloth Diaper + Inner",
      img: secondImg,
    },
    {
      id: "new-1",
      title: "Premium Fabric Baby Diaper",
      img: forthImg,
      badge: "New",
    },
    {
      id: "new-2",
      title: "Soft Baby Liners",
      img: fifthImg,
      badge: "New",
    },
  ];

  return (
    <>
      <section className="trending-section">
        <div className="trending-header">
          <div>
            <h2>Parent’s Top Picks</h2>
            <p>Loved essentials parents are choosing right now</p>
          </div>

          <Link to="/product" className="explore-link">
            Explore more <span className="explore-arrow">→</span>
          </Link>
        </div>

        <div className="trending-grid">
          {products.map((p, idx) => (
            <Link
              key={p.id}
              to="/product"
              className="trending-card"
              style={{ animationDelay: `${idx * 90}ms` }}
            >
              {p.badge && <span className="badge">{p.badge}</span>}

              <div className="trending-img-wrap">
                <img src={p.img} alt={p.title} />
              </div>

              <div className="card-info">
                <h3 className="product-title">{p.title}</h3>
                <span className="trending-cta">View Product →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <style>{`
        .trending-section {
          padding: 70px 6%;
          background: #f8fafa;
          font-family: 'Poppins', sans-serif;
        }

        .trending-header {
          max-width: 1200px;
          margin: 0 auto 40px;
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 20px;
        }

        .trending-header h2 {
          font-size: 28px;
          font-weight: 700;
          color: #222;
          margin-bottom: 6px;
        }

        .trending-header p {
          color: #666;
          font-size: 15px;
        }

        .explore-link {
          font-weight: 700;
          color: #00a9a5;
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 6px;
          transition: color 0.3s ease;
        }

        .explore-arrow {
          transition: transform 0.3s ease;
        }

        .explore-link:hover {
          color: #008f8b;
        }

        .explore-link:hover .explore-arrow {
          transform: translateX(4px);
        }

        .trending-grid {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 28px;
        }

        .trending-card {
          background: #fff;
          border-radius: 16px;
          border: 1px solid rgba(0, 169, 165, 0.1);
          box-shadow: 0 8px 22px rgba(0, 0, 0, 0.06);
          overflow: hidden;
          position: relative;
          text-decoration: none;
          animation: bhFadeUp 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
                      box-shadow 0.35s ease,
                      border-color 0.35s ease;
        }

        .trending-card:hover {
          transform: translateY(-8px);
          border-color: rgba(0, 169, 165, 0.32);
          box-shadow: 0 18px 38px rgba(0, 169, 165, 0.15);
        }

        .trending-img-wrap {
          overflow: hidden;
        }

        .trending-card img {
          width: 100%;
          height: 240px;
          object-fit: cover;
          display: block;
          transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .trending-card:hover img {
          transform: scale(1.06);
        }

        .badge {
          position: absolute;
          top: 14px;
          left: 14px;
          z-index: 2;
          background: #00a9a5;
          color: #fff;
          font-size: 12px;
          padding: 5px 12px;
          border-radius: 20px;
          font-weight: 600;
          box-shadow: 0 4px 12px rgba(0, 169, 165, 0.3);
        }

        .card-info {
          padding: 20px 18px;
          text-align: center;
        }

        .product-title {
          font-size: 17px;
          font-weight: 700;
          background: linear-gradient(90deg, #00a9a5, #007f7c);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          letter-spacing: 0.2px;
          margin: 0 0 8px;
          transition: transform 0.3s ease;
        }

        .trending-card:hover .product-title {
          transform: translateY(-2px);
        }

        .trending-cta {
          font-size: 13px;
          font-weight: 600;
          color: #008f8b;
          opacity: 0.85;
          transition: opacity 0.25s ease;
        }

        .trending-card:hover .trending-cta {
          opacity: 1;
        }

        @media (max-width: 1024px) {
          .trending-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .trending-section {
            padding: 50px 20px;
          }

          .trending-header {
            flex-direction: column;
            align-items: flex-start;
          }

          .trending-grid {
            grid-template-columns: 1fr;
          }

          .trending-card img {
            height: 220px;
          }
        }
      `}</style>
    </>
  );
};

export default TrendingProducts;
