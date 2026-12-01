import React, { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import axios from "axios";
import { FiSearch, FiArrowRight, FiRefreshCw, FiTag } from "react-icons/fi";

function Product() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("q") || "");
  const [sortBy, setSortBy] = useState("featured");

  const API_BASE =
    import.meta.env.VITE_BACKEND_URL || "https://babuz-hub.vercel.app";

  useEffect(() => {
    setSearch(searchParams.get("q") || "");
  }, [searchParams]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setErrorMsg("");
      const res = await axios.get(`${API_BASE}/api/products`);
      const data = Array.isArray(res.data) ? res.data : [];
      setProducts(data);
    } catch (err) {
      console.error("Failed to fetch products:", err);
      if (err.code === "ERR_NETWORK") {
        setErrorMsg("Unable to connect to the server. Please try again.");
      } else if (err.response) {
        setErrorMsg(
          `Server error (${err.response.status}). Please retry in a moment.`
        );
      } else {
        setErrorMsg("Something went wrong while loading products.");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = products.filter(
      (p) =>
        !q ||
        p.title?.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q)
    );

    if (sortBy === "price-asc") {
      list = [...list].sort((a, b) => (a.price || 0) - (b.price || 0));
    } else if (sortBy === "price-desc") {
      list = [...list].sort((a, b) => (b.price || 0) - (a.price || 0));
    }
    return list;
  }, [products, search, sortBy]);

  const handleSearchChange = (val) => {
    setSearch(val);
    if (val.trim()) {
      setSearchParams({ q: val });
    } else {
      setSearchParams({});
    }
  };

  return (
    <>
      <section className="product-container" id="products">
        <div className="products-header">
          <span className="products-eyebrow">Curated Baby Essentials</span>
          <h2 className="section-title">All Products</h2>
          <p className="section-subtitle">
            Soft, safe, and parent-approved essentials crafted for everyday comfort
          </p>
        </div>

        <div className="products-toolbar">
          <div className="toolbar-search">
            <FiSearch className="toolbar-search-icon" />
            <input
              type="text"
              placeholder="Search diapers, pillows, bibs, walkers..."
              value={search}
              onChange={(e) => handleSearchChange(e.target.value)}
            />
            {search && (
              <button
                type="button"
                className="clear-search-btn"
                onClick={() => handleSearchChange("")}
              >
                Clear
              </button>
            )}
          </div>

          <div className="toolbar-right">
            {!loading && (
              <span className="product-count">
                {filteredProducts.length}{" "}
                {filteredProducts.length === 1 ? "item" : "items"}
              </span>
            )}
            <select
              className="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="product-grid" aria-busy="true">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div key={idx} className="skeleton-card">
                <div className="skeleton-img" />
                <div className="skeleton-line short" />
                <div className="skeleton-line price" />
                <div className="skeleton-btn" />
              </div>
            ))}
          </div>
        ) : errorMsg ? (
          <div className="products-empty">
            <p>{errorMsg}</p>
            <button type="button" className="retry-btn" onClick={fetchProducts}>
              <FiRefreshCw /> Retry
            </button>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="products-empty">
            <p>No products matched “{search}”.</p>
            <button
              type="button"
              className="retry-btn"
              onClick={() => handleSearchChange("")}
            >
              Show All Products
            </button>
          </div>
        ) : (
          <div className="product-grid">
            {filteredProducts.map((p, index) => (
              <article
                key={p._id}
                className="product-card"
                style={{ animationDelay: `${Math.min(index * 75, 450)}ms` }}
              >
                <Link to={`/product/${p._id}`} className="product-img-wrap">
                  <img src={p.img} alt={p.title} className="product-img" />
                  <span className="product-badge">
                    <FiTag /> Best Value
                  </span>
                </Link>

                <div className="product-card-body">
                  <h3 className="product-title">{p.title}</h3>
                  {p.description && (
                    <p className="product-desc">{p.description}</p>
                  )}

                  <div className="product-price-row">
                    <span className="product-price">Rs {p.price}</span>
                    {p.options?.length > 0 && (
                      <span className="variant-pill">
                        {p.options.length} options
                      </span>
                    )}
                  </div>

                  <Link to={`/product/${p._id}`} className="product-btn-link">
                    <button type="button" className="product-btn">
                      <span>Choose Options</span>
                      <FiArrowRight className="btn-arrow" />
                    </button>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <style>{`
        .product-container {
          padding: 64px 6%;
          max-width: 1280px;
          margin: 0 auto;
          font-family: 'Poppins', sans-serif;
          background: #fff;
        }

        .products-header {
          text-align: center;
          margin-bottom: 34px;
          animation: bhFadeUp 0.6s ease both;
        }

        .products-eyebrow {
          display: inline-block;
          background: rgba(0, 169, 165, 0.1);
          color: #008f8b;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.9px;
          text-transform: uppercase;
          padding: 6px 14px;
          border-radius: 999px;
          margin-bottom: 10px;
        }

        .section-title {
          font-size: 32px;
          font-weight: 700;
          margin: 0 0 8px;
          color: #222;
        }

        .section-subtitle {
          color: #666;
          font-size: 15px;
          margin: 0;
        }

        .products-toolbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          margin-bottom: 34px;
          padding: 14px 18px;
          background: #f8fafa;
          border: 1px solid rgba(0, 169, 165, 0.14);
          border-radius: 16px;
          flex-wrap: wrap;
        }

        .toolbar-search {
          flex: 1;
          min-width: 220px;
          display: flex;
          align-items: center;
          gap: 10px;
          background: #fff;
          border: 1px solid #dceaea;
          border-radius: 12px;
          padding: 8px 14px;
          transition: border-color 0.25s ease, box-shadow 0.25s ease;
        }

        .toolbar-search:focus-within {
          border-color: #00a9a5;
          box-shadow: 0 0 0 3px rgba(0, 169, 165, 0.14);
        }

        .toolbar-search-icon {
          color: #00a9a5;
          font-size: 18px;
          flex-shrink: 0;
        }

        .toolbar-search input {
          border: none;
          outline: none;
          width: 100%;
          font-size: 14px;
          font-family: inherit;
          color: #222;
          background: transparent;
        }

        .clear-search-btn {
          border: none;
          background: rgba(0, 169, 165, 0.1);
          color: #008f8b;
          font-size: 12px;
          font-weight: 600;
          padding: 4px 10px;
          border-radius: 8px;
          cursor: pointer;
        }

        .toolbar-right {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .product-count {
          font-size: 13px;
          color: #666;
          font-weight: 500;
        }

        .sort-select {
          padding: 9px 14px;
          border-radius: 10px;
          border: 1px solid #dceaea;
          background: #fff;
          color: #333;
          font-family: inherit;
          font-size: 13.5px;
          font-weight: 500;
          cursor: pointer;
          outline: none;
          transition: border-color 0.2s ease;
        }

        .sort-select:focus {
          border-color: #00a9a5;
        }

        .product-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 28px;
        }

        .product-card {
          background: #fff;
          border-radius: 18px;
          border: 1px solid rgba(0, 169, 165, 0.1);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.05);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          animation: bhFadeUp 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
                      box-shadow 0.35s ease,
                      border-color 0.35s ease;
        }

        .product-card:hover {
          transform: translateY(-8px);
          border-color: rgba(0, 169, 165, 0.35);
          box-shadow: 0 20px 40px rgba(0, 169, 165, 0.14);
        }

        .product-img-wrap {
          position: relative;
          display: block;
          overflow: hidden;
          background: #f8fafa;
        }

        .product-img {
          width: 100%;
          height: 240px;
          object-fit: cover;
          display: block;
          transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .product-card:hover .product-img {
          transform: scale(1.07);
        }

        .product-badge {
          position: absolute;
          top: 12px;
          left: 12px;
          display: inline-flex;
          align-items: center;
          gap: 5px;
          background: rgba(255, 255, 255, 0.92);
          backdrop-filter: blur(6px);
          color: #008f8b;
          font-size: 11.5px;
          font-weight: 600;
          padding: 5px 11px;
          border-radius: 999px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
        }

        .product-card-body {
          padding: 18px 20px 20px;
          display: flex;
          flex-direction: column;
          flex: 1;
          text-align: left;
        }

        .product-title {
          font-size: 17px;
          font-weight: 600;
          color: #222;
          margin: 0 0 6px;
          line-height: 1.35;
          transition: color 0.25s ease;
        }

        .product-card:hover .product-title {
          color: #008f8b;
        }

        .product-desc {
          font-size: 13px;
          color: #666;
          margin: 0 0 14px;
          line-height: 1.5;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .product-price-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: auto;
          margin-bottom: 14px;
        }

        .product-price {
          color: #00a9a5;
          font-size: 18px;
          font-weight: 700;
        }

        .variant-pill {
          font-size: 11.5px;
          font-weight: 600;
          color: #008f8b;
          background: rgba(0, 169, 165, 0.1);
          padding: 4px 10px;
          border-radius: 999px;
        }

        .product-btn-link {
          text-decoration: none;
        }

        .product-btn {
          background: linear-gradient(135deg, #00a9a5, #07B5B8);
          color: #fff;
          border: none;
          padding: 12px 18px;
          border-radius: 12px;
          font-weight: 600;
          font-size: 14px;
          font-family: inherit;
          cursor: pointer;
          width: 100%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          box-shadow: 0 8px 18px rgba(0, 169, 165, 0.25);
          transition: transform 0.25s ease, box-shadow 0.25s ease, filter 0.25s ease;
        }

        .product-btn:hover {
          filter: brightness(0.95);
          box-shadow: 0 12px 24px rgba(0, 169, 165, 0.36);
        }

        .product-btn .btn-arrow {
          transition: transform 0.25s ease;
        }

        .product-btn:hover .btn-arrow {
          transform: translateX(4px);
        }

        /* Skeleton Loading */
        .skeleton-card {
          background: #fff;
          border-radius: 18px;
          padding: 16px;
          border: 1px solid #eef5f5;
          box-shadow: 0 6px 18px rgba(0, 0, 0, 0.04);
        }

        .skeleton-img,
        .skeleton-line,
        .skeleton-btn {
          background: linear-gradient(90deg, #eef6f6 25%, #f7fbfb 50%, #eef6f6 75%);
          background-size: 800px 100%;
          animation: bhShimmer 1.4s infinite linear;
          border-radius: 12px;
        }

        .skeleton-img {
          height: 220px;
          margin-bottom: 16px;
        }

        .skeleton-line.short {
          height: 18px;
          width: 78%;
          margin-bottom: 10px;
        }

        .skeleton-line.price {
          height: 16px;
          width: 40%;
          margin-bottom: 16px;
        }

        .skeleton-btn {
          height: 42px;
          width: 100%;
        }

        .products-empty {
          text-align: center;
          padding: 50px 20px;
          background: #f8fafa;
          border-radius: 18px;
          color: #555;
        }

        .retry-btn {
          margin-top: 14px;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #00a9a5;
          color: #fff;
          border: none;
          padding: 10px 22px;
          border-radius: 999px;
          font-weight: 600;
          font-family: inherit;
          cursor: pointer;
          transition: background 0.25s ease, transform 0.25s ease;
        }

        .retry-btn:hover {
          background: #008f8b;
          transform: translateY(-2px);
        }

        @media (max-width: 600px) {
          .product-container {
            padding: 36px 18px;
          }
          .section-title {
            font-size: 26px;
          }
          .products-toolbar {
            padding: 12px;
          }
          .toolbar-right {
            width: 100%;
            justify-content: space-between;
          }
        }
      `}</style>
    </>
  );
}

export default Product;
