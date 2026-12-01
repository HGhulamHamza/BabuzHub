import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  FiShoppingCart,
  FiCreditCard,
  FiPlus,
  FiMinus,
  FiClock,
  FiTag,
  FiArrowLeft,
  FiTruck,
  FiShield,
  FiRefreshCw,
  FiCheck,
} from "react-icons/fi";
import { BsStarFill, BsEyeFill, BsGraphUpArrow } from "react-icons/bs";
import axios from "axios";
import TrendingProducts from "../components/TrendingProducts";
import ReviewSection from "../components/ReviewSection";
import Footer from "../components/Footer";

const API_BASE =
  import.meta.env.VITE_BACKEND_URL || "https://babuz-hub.vercel.app";
const DISCOUNT_PERCENT = 40;
const SALE_DURATION = 10 * 60 * 60 * 1000;

function SingleProduct({ cartItems, setCartItems }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedOption, setSelectedOption] = useState(null);
  const [mainImage, setMainImage] = useState("");
  const [selectedSize, setSelectedSize] = useState(null);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const [marketing, setMarketing] = useState(null);
  const [timeLeft, setTimeLeft] = useState({ hours: 9, mins: 59, secs: 59 });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await axios.get(`${API_BASE}/api/products/${id}`);
        const data = res.data;

        const normalizedOptions = data.options?.length
          ? data.options
          : data.variants || [];

        if (data.sizes?.length) {
          setSelectedSize(data.sizes[0]);
        } else {
          setSelectedSize(null);
        }

        setProduct({ ...data, normalizedOptions });
        setMainImage(data.images?.[0] || data.img);
        if (normalizedOptions.length) {
          setSelectedOption(normalizedOptions[0]);
        } else {
          setSelectedOption(null);
        }
      } catch (err) {
        console.error("Error fetching product:", err);
        setError(
          "Failed to load product. It might not exist or the server is down."
        );
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchProduct();
  }, [id]);

  const getMarketingStats = (pid) => {
    const key = `marketing_${pid}`;
    const saved = localStorage.getItem(key);
    if (saved) return JSON.parse(saved);

    const data = {
      rating: (Math.random() * (5 - 4.4) + 4.4).toFixed(1),
      reviews: Math.floor(Math.random() * 40) + 20,
      watching: Math.floor(Math.random() * 30) + 10,
      sold: Math.floor(Math.random() * 120) + 30,
    };

    localStorage.setItem(key, JSON.stringify(data));
    return data;
  };

  useEffect(() => {
    if (!product) return;

    setMarketing(getMarketingStats(product._id));
    const end = Date.now() + SALE_DURATION;

    const timer = setInterval(() => {
      const diff = end - Date.now();
      setTimeLeft({
        hours: Math.max(0, Math.floor(diff / 3600000)),
        mins: Math.max(0, Math.floor((diff / 60000) % 60)),
        secs: Math.max(0, Math.floor((diff / 1000) % 60)),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [product]);

  if (loading) {
    return (
      <>
        <div className="sp-skeleton-wrap">
          <div className="sp-skel-img" />
          <div className="sp-skel-info">
            <div className="sp-skel-line lg" />
            <div className="sp-skel-line md" />
            <div className="sp-skel-line sm" />
            <div className="sp-skel-box" />
            <div className="sp-skel-btns">
              <div className="sp-skel-btn" />
              <div className="sp-skel-btn" />
            </div>
          </div>
        </div>
        <style>{`
          .sp-skeleton-wrap {
            max-width: 1200px;
            margin: 50px auto;
            padding: 0 6%;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 50px;
          }
          .sp-skel-img,
          .sp-skel-line,
          .sp-skel-box,
          .sp-skel-btn {
            background: linear-gradient(90deg, #eef6f6 25%, #f7fbfb 50%, #eef6f6 75%);
            background-size: 800px 100%;
            animation: bhShimmer 1.4s infinite linear;
            border-radius: 16px;
          }
          .sp-skel-img { height: 430px; }
          .sp-skel-info { display: flex; flex-direction: column; gap: 16px; justify-content: center; }
          .sp-skel-line.lg { height: 34px; width: 80%; }
          .sp-skel-line.md { height: 22px; width: 45%; }
          .sp-skel-line.sm { height: 18px; width: 65%; }
          .sp-skel-box { height: 90px; width: 100%; }
          .sp-skel-btns { display: flex; gap: 16px; }
          .sp-skel-btn { height: 48px; flex: 1; }
          @media (max-width: 768px) {
            .sp-skeleton-wrap { grid-template-columns: 1fr; gap: 24px; }
            .sp-skel-img { height: 300px; }
          }
        `}</style>
      </>
    );
  }

  if (error) {
    return (
      <div
        style={{
          textAlign: "center",
          margin: "80px auto",
          maxWidth: "460px",
          padding: "32px 24px",
          borderRadius: "18px",
          background: "#f8fafa",
          border: "1px solid rgba(0,169,165,0.2)",
        }}
      >
        <p style={{ color: "#d63031", fontWeight: 500, marginBottom: "18px" }}>
          {error}
        </p>
        <Link
          to="/product"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            background: "#00a9a5",
            color: "#fff",
            padding: "10px 22px",
            borderRadius: "999px",
            textDecoration: "none",
            fontWeight: 600,
          }}
        >
          <FiArrowLeft /> Back to Products
        </Link>
      </div>
    );
  }

  if (!product) return null;

  const REAL_PRICE = selectedOption ? selectedOption.price : product.price;
  const OLD_PRICE = Math.round(REAL_PRICE / 0.6);

  const handleAddToCart = () => {
    const newItem = {
      id: product._id,
      title: product.title,
      img: mainImage,
      price: REAL_PRICE,
      selectedOption,
      selectedSize,
      quantity,
    };

    const updated = [...cartItems, newItem];
    setCartItems(updated);
    localStorage.setItem("cartItems_guest", JSON.stringify(updated));
    setAddedFeedback(true);
    setTimeout(() => navigate("/cart"), 450);
  };

  const handleBuyNow = () => {
    navigate("/buy-now", {
      state: {
        items: [
          {
            id: product._id,
            title: product.title,
            img: mainImage,
            price: REAL_PRICE,
            selectedOption,
            selectedSize,
            quantity,
          },
        ],
      },
    });
  };

  const galleryImages = [product.img, ...(product.images || [])].filter(
    (img, idx, arr) => img && arr.indexOf(img) === idx
  );

  const pad = (n) => String(n ?? 0).padStart(2, "0");

  return (
    <>
      <div className="single-page-wrap">
        <div className="single-breadcrumb">
          <Link to="/product" className="back-link">
            <FiArrowLeft /> Back to All Products
          </Link>
        </div>

        <div className="single-container">
          {/* Left Gallery */}
          <div className="single-image">
            <div className="main-img-frame">
              <span className="img-discount-ribbon">
                <FiTag /> {DISCOUNT_PERCENT}% OFF
              </span>
              <img key={mainImage} src={mainImage} alt={product.title} />
            </div>

            {galleryImages.length > 1 && (
              <div className="thumb-row">
                {galleryImages.map((imgUrl) => (
                  <button
                    key={imgUrl}
                    type="button"
                    className={`thumb-btn ${
                      mainImage === imgUrl ? "active" : ""
                    }`}
                    onClick={() => setMainImage(imgUrl)}
                    aria-label="Preview product angle"
                  >
                    <img src={imgUrl} alt={product.title} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Details */}
          <div className="single-details">
            {marketing && (
              <div className="rating-row">
                <span className="rating-pill">
                  <BsStarFill /> {marketing.rating}
                </span>
                <span className="reviews-count">
                  ({marketing.reviews} verified parent reviews)
                </span>
              </div>
            )}

            <h1 className="sp-title">{product.title}</h1>

            {/* Price Card */}
            <div className="price-box">
              <span className="new-price">Rs {REAL_PRICE}</span>
              <span className="old-price">Rs {OLD_PRICE}</span>
              <span className="discount">Save {DISCOUNT_PERCENT}%</span>
            </div>

            {/* Social Proof */}
            {marketing && (
              <div className="social-proof">
                <span className="proof-chip">
                  <span className="live-dot" />
                  <BsEyeFill /> {marketing.watching} viewing now
                </span>
                <span className="proof-chip sold">
                  <BsGraphUpArrow /> {marketing.sold} sold recently
                </span>
              </div>
            )}

            {/* Variants */}
            {product.normalizedOptions?.length > 0 && (
              <div className="sp-group">
                <h4>Choose Option:</h4>
                <div className="options">
                  {product.normalizedOptions.map((opt) => {
                    const active = selectedOption?._id === opt._id;
                    return (
                      <button
                        type="button"
                        key={opt._id}
                        className={`option-btn ${active ? "active" : ""}`}
                        onClick={() => setSelectedOption(opt)}
                      >
                        {active && <FiCheck className="check-ic" />}
                        {opt.name} — Rs {opt.price}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Sizes */}
            {product.sizes?.length > 0 && (
              <div className="sp-group">
                <h4>Select Size:</h4>
                <div className="size-options">
                  {product.sizes.map((size, i) => {
                    const active = selectedSize === size;
                    return (
                      <button
                        type="button"
                        key={i}
                        className={`size-btn ${active ? "active" : ""}`}
                        onClick={() => setSelectedSize(size)}
                      >
                        {active && <FiCheck className="check-ic" />}
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Countdown */}
            <div className="countdown">
              <div className="countdown-label">
                <FiClock className="clock-spin" />
                <span>
                  <b>Hurry Up!</b> Flash offer ends in
                </span>
              </div>
              <div className="countdown-boxes">
                <span className="time-box">
                  <b>{pad(timeLeft.hours)}</b>h
                </span>
                <span className="time-box">
                  <b>{pad(timeLeft.mins)}</b>m
                </span>
                <span className="time-box">
                  <b>{pad(timeLeft.secs)}</b>s
                </span>
              </div>
            </div>

            <p className="desc">{product.description}</p>

            {/* Quantity + Actions */}
            <div className="purchase-row">
              <div className="quantity-box">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity(quantity > 1 ? quantity - 1 : 1)}
                >
                  <FiMinus />
                </button>
                <span>{quantity}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  <FiPlus />
                </button>
              </div>

              <div className="action-btns">
                <button
                  type="button"
                  className={`cart-btn ${addedFeedback ? "added" : ""}`}
                  onClick={handleAddToCart}
                >
                  {addedFeedback ? <FiCheck /> : <FiShoppingCart />}
                  {addedFeedback ? "Added to Cart!" : "Add to Cart"}
                </button>

                <button
                  type="button"
                  className="buy-btn"
                  onClick={handleBuyNow}
                >
                  <FiCreditCard /> Buy Now
                </button>
              </div>
            </div>

            {/* Trust Strip */}
            <div className="sp-trust-strip">
              <div>
                <FiTruck /> Fast Pakistan Delivery
              </div>
              <div>
                <FiRefreshCw /> 14-Day Easy Returns
              </div>
              <div>
                <FiShield /> Cash on Delivery
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .single-page-wrap {
          max-width: 1240px;
          margin: 0 auto;
          padding: 28px 6% 40px;
          font-family: 'Poppins', sans-serif;
        }

        .single-breadcrumb {
          margin-bottom: 22px;
          animation: bhFadeIn 0.4s ease both;
        }

        .back-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #008f8b;
          font-size: 14px;
          font-weight: 600;
          text-decoration: none;
          padding: 7px 14px;
          border-radius: 999px;
          background: rgba(0, 169, 165, 0.08);
          transition: background 0.25s ease, transform 0.25s ease;
        }

        .back-link:hover {
          background: rgba(0, 169, 165, 0.16);
          transform: translateX(-3px);
        }

        .single-container {
          display: flex;
          justify-content: center;
          align-items: flex-start;
          gap: 56px;
        }

        .single-image {
          flex: 0 0 460px;
          display: flex;
          flex-direction: column;
          gap: 14px;
          animation: bhFadeUp 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .main-img-frame {
          position: relative;
          border-radius: 22px;
          overflow: hidden;
          border: 1px solid rgba(0, 169, 165, 0.14);
          box-shadow: 0 18px 42px rgba(0, 169, 165, 0.12);
          background: #f8fafa;
        }

        .img-discount-ribbon {
          position: absolute;
          top: 14px;
          left: 14px;
          z-index: 2;
          display: inline-flex;
          align-items: center;
          gap: 5px;
          background: #e63946;
          color: #fff;
          font-size: 12px;
          font-weight: 700;
          padding: 6px 13px;
          border-radius: 999px;
          box-shadow: 0 6px 16px rgba(230, 57, 70, 0.32);
          animation: bhFloat 3s ease-in-out infinite;
        }

        .main-img-frame img {
          width: 100%;
          height: 450px;
          display: block;
          object-fit: cover;
          animation: bhFadeIn 0.35s ease;
          transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .main-img-frame:hover img {
          transform: scale(1.06);
        }

        .thumb-row {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }

        .thumb-btn {
          border: 2px solid transparent;
          border-radius: 12px;
          padding: 3px;
          background: #fff;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
          transition: border-color 0.25s ease, transform 0.25s ease;
        }

        .thumb-btn.active,
        .thumb-btn:hover {
          border-color: #00a9a5;
          transform: translateY(-3px);
        }

        .thumb-btn img {
          width: 68px;
          height: 68px;
          object-fit: cover;
          border-radius: 8px;
          display: block;
        }

        .single-details {
          flex: 1;
          animation: bhFadeUp 0.65s cubic-bezier(0.22, 1, 0.36, 1) 80ms both;
        }

        .rating-row {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 10px;
        }

        .rating-pill {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          background: rgba(244, 180, 0, 0.14);
          color: #c98a00;
          font-weight: 700;
          font-size: 13.5px;
          padding: 4px 10px;
          border-radius: 999px;
        }

        .reviews-count {
          font-size: 13px;
          color: #666;
        }

        .sp-title {
          font-size: 30px;
          font-weight: 700;
          color: #222;
          margin: 0 0 14px;
          line-height: 1.25;
        }

        .price-box {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          padding: 10px 16px;
          background: #f8fafa;
          border: 1px solid rgba(0, 169, 165, 0.16);
          border-radius: 14px;
          margin-bottom: 16px;
        }

        .new-price {
          font-size: 26px;
          font-weight: 700;
          color: #00a9a5;
        }

        .old-price {
          text-decoration: line-through;
          color: #999;
          font-size: 16px;
        }

        .discount {
          background: rgba(230, 57, 70, 0.12);
          color: #e63946;
          padding: 4px 10px;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 700;
        }

        .social-proof {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          margin-bottom: 18px;
        }

        .proof-chip {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 13px;
          font-weight: 500;
          color: #444;
          background: #f8fafa;
          border: 1px solid #e6efef;
          padding: 6px 12px;
          border-radius: 999px;
        }

        .proof-chip.sold {
          color: #008f8b;
          background: rgba(0, 169, 165, 0.08);
          border-color: rgba(0, 169, 165, 0.2);
        }

        .live-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #00a9a5;
          animation: bhPulseRing 1.6s infinite;
        }

        .sp-group {
          margin: 16px 0;
        }

        .sp-group h4 {
          font-size: 13.5px;
          font-weight: 600;
          color: #444;
          margin: 0 0 8px;
        }

        .options,
        .size-options {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }

        .option-btn,
        .size-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          border: 1.5px solid #dceaea;
          padding: 9px 15px;
          border-radius: 10px;
          cursor: pointer;
          background: #fff;
          color: #333;
          font-family: inherit;
          font-size: 13.5px;
          font-weight: 500;
          transition: all 0.25s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .option-btn:hover,
        .size-btn:hover {
          border-color: #00a9a5;
          color: #008f8b;
          transform: translateY(-2px);
        }

        .option-btn.active,
        .size-btn.active {
          background: linear-gradient(135deg, #00a9a5, #07B5B8);
          color: #fff;
          border-color: transparent;
          box-shadow: 0 8px 18px rgba(0, 169, 165, 0.28);
          transform: translateY(-2px);
        }

        .check-ic {
          font-size: 14px;
        }

        .countdown {
          margin: 18px 0;
          padding: 12px 16px;
          border-radius: 14px;
          background: linear-gradient(135deg, rgba(0, 169, 165, 0.08), rgba(7, 181, 184, 0.14));
          border: 1px solid rgba(0, 169, 165, 0.22);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
        }

        .countdown-label {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13.5px;
          color: #007f7c;
        }

        .countdown-boxes {
          display: flex;
          gap: 6px;
        }

        .time-box {
          background: #fff;
          color: #008f8b;
          padding: 4px 9px;
          border-radius: 8px;
          font-size: 12.5px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
        }

        .desc {
          color: #555;
          line-height: 1.7;
          font-size: 14.5px;
          margin: 16px 0 22px;
        }

        .purchase-row {
          display: flex;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
        }

        .quantity-box {
          display: inline-flex;
          align-items: center;
          gap: 14px;
          background: #f8fafa;
          border: 1.5px solid #dceaea;
          padding: 6px 10px;
          border-radius: 12px;
        }

        .quantity-box span {
          font-weight: 700;
          min-width: 22px;
          text-align: center;
          font-size: 15px;
        }

        .quantity-box button {
          border: none;
          background: #fff;
          color: #333;
          border-radius: 8px;
          width: 34px;
          height: 34px;
          cursor: pointer;
          display: flex;
          justify-content: center;
          align-items: center;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.06);
          transition: background 0.2s ease, color 0.2s ease, transform 0.2s ease;
        }

        .quantity-box button:hover {
          background: #00a9a5;
          color: #fff;
          transform: scale(1.06);
        }

        .action-btns {
          flex: 1;
          display: flex;
          gap: 12px;
          min-width: 240px;
        }

        .cart-btn,
        .buy-btn {
          flex: 1;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 14px 20px;
          border: none;
          border-radius: 12px;
          font-weight: 600;
          cursor: pointer;
          font-size: 15px;
          font-family: inherit;
          transition: transform 0.25s ease, box-shadow 0.25s ease, filter 0.25s ease;
        }

        .cart-btn {
          background: linear-gradient(135deg, #00a9a5, #07B5B8);
          color: #fff;
          box-shadow: 0 10px 22px rgba(0, 169, 165, 0.3);
        }

        .cart-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 14px 28px rgba(0, 169, 165, 0.42);
        }

        .cart-btn.added {
          background: linear-gradient(135deg, #008f8b, #00a9a5);
          transform: scale(0.98);
        }

        .buy-btn {
          background: #222;
          color: #fff;
          box-shadow: 0 10px 22px rgba(0, 0, 0, 0.16);
        }

        .buy-btn:hover {
          background: #000;
          transform: translateY(-2px);
          box-shadow: 0 14px 28px rgba(0, 0, 0, 0.24);
        }

        .sp-trust-strip {
          margin-top: 22px;
          padding-top: 16px;
          border-top: 1px solid #eef5f5;
          display: flex;
          gap: 18px;
          flex-wrap: wrap;
          font-size: 12.5px;
          color: #555;
        }

        .sp-trust-strip div {
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }

        .sp-trust-strip svg {
          color: #00a9a5;
          font-size: 15px;
        }

        @media (max-width: 920px) {
          .single-container {
            flex-direction: column;
            gap: 28px;
          }
          .single-image {
            flex: none;
            width: 100%;
          }
          .main-img-frame img {
            height: 340px;
          }
        }

        @media (max-width: 600px) {
          .single-page-wrap {
            padding: 20px 16px 32px;
          }
          .sp-title {
            font-size: 24px;
          }
          .purchase-row,
          .action-btns {
            flex-direction: column;
            width: 100%;
          }
          .cart-btn,
          .buy-btn {
            width: 100%;
          }
        }
      `}</style>
      <TrendingProducts />
      <ReviewSection />
      <Footer />
    </>
  );
}

export default SingleProduct;
