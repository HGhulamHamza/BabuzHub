import React, { useState, useEffect } from "react";
import {
  FiShoppingBag,
  FiCreditCard,
  FiMapPin,
  FiHome,
  FiArrowLeft,
  FiArrowRight,
  FiCopy,
  FiCheck,
  FiShield,
} from "react-icons/fi";
import { useNavigate, useLocation, Link } from "react-router-dom";

const API_BASE =
  import.meta.env.VITE_BACKEND_URL || "https://babuz-hub.vercel.app";

const BuyNow = ({ cartItems, user }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const buyNowItems = location.state?.items || null;
  const itemsToCheckout =
    buyNowItems && buyNowItems.length > 0 ? buyNowItems : cartItems;

  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [copiedIban, setCopiedIban] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (!itemsToCheckout) return;
    const totalPrice = itemsToCheckout.reduce((sum, item) => {
      return (
        sum +
        item.quantity *
          (item.selectedOption ? item.selectedOption.price : item.price)
      );
    }, 0);
    setTotal(totalPrice);
  }, [itemsToCheckout]);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Full name is required.";
    if (!formData.email.trim()) newErrors.email = "Email is required.";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required.";
    if (!formData.address.trim()) newErrors.address = "Address is required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCopyIban = () => {
    navigator.clipboard?.writeText("PK18MEZN0001750106482578");
    setCopiedIban(true);
    setTimeout(() => setCopiedIban(false), 1800);
  };

  const handlePlaceOrder = async () => {
    if (!validateForm()) return;

    setLoading(true);
    try {
      const response = await fetch(`${API_BASE}/api/send-order`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userDetails: formData,
          cartItems: itemsToCheckout,
          total,
          user,
        }),
      });

      if (response.ok) {
        navigate("/order-success", {
          state: { userDetails: formData, items: itemsToCheckout, total },
        });
      } else {
        alert("❌ Failed to place order.");
      }
    } catch (error) {
      console.error("Order error:", error);
      alert("❌ Error sending order.");
    } finally {
      setLoading(false);
    }
  };

  if (!itemsToCheckout || itemsToCheckout.length === 0) {
    return (
      <div className="empty-state-wrapper">
        <div className="empty-state-box">
          <FiShoppingBag className="empty-icon" />
          <h2>No items selected</h2>
          <p>Please select a product before checkout.</p>
          <button type="button" onClick={() => navigate("/product")}>
            Continue Shopping
          </button>
        </div>

        <style>{emptyStateStyles}</style>
      </div>
    );
  }

  return (
    <div className="checkout-container">
      <div className="checkout-top">
        <Link to="/cart" className="checkout-back">
          <FiArrowLeft /> Back to Cart
        </Link>

        <div className="checkout-steps" aria-label="Checkout progress">
          <span className="step done">
            <FiCheck /> Cart
          </span>
          <span className="step-line done" />
          <span className="step active">2. Checkout</span>
          <span className="step-line" />
          <span className="step">3. Complete</span>
        </div>
      </div>

      <h2 className="checkout-title">
        <FiShoppingBag size={26} /> Secure Checkout
      </h2>

      <div className="checkout-content">
        <div className="checkout-left">
          <div className="checkout-section card-anim">
            <h3>
              <FiMapPin /> Customer Details
            </h3>

            <div className="form-grid">
              {[
                { key: "name", label: "Full Name", placeholder: "Ayesha Khan" },
                {
                  key: "email",
                  label: "Email Address",
                  placeholder: "you@example.com",
                },
                {
                  key: "phone",
                  label: "Phone Number",
                  placeholder: "03XX-XXXXXXX",
                },
              ].map((field) => (
                <div className="form-group" key={field.key}>
                  <label>{field.label}</label>
                  <input
                    type="text"
                    placeholder={field.placeholder}
                    value={formData[field.key]}
                    onChange={(e) =>
                      setFormData({ ...formData, [field.key]: e.target.value })
                    }
                  />
                  {errors[field.key] && (
                    <p className="error">{errors[field.key]}</p>
                  )}
                </div>
              ))}
            </div>

            <div className="form-group">
              <label>Delivery Address</label>
              <textarea
                rows={3}
                placeholder="House #, Street, Area, City"
                value={formData.address}
                onChange={(e) =>
                  setFormData({ ...formData, address: e.target.value })
                }
              />
              {errors.address && <p className="error">{errors.address}</p>}
            </div>
          </div>

          <div
            className="checkout-section card-anim"
            style={{ animationDelay: "90ms" }}
          >
            <h3>
              <FiHome /> Store Address
            </h3>
            <p className="fixed-address">
              216 Nissa Street Malir Halt Karachi
            </p>
          </div>

          <div
            className="checkout-section card-anim"
            style={{ animationDelay: "160ms" }}
          >
            <h3>
              <FiCreditCard /> Payment Method
            </h3>

            <div className="payment-options">
              <label
                className={`payment-card ${
                  paymentMethod === "cod" ? "active" : ""
                }`}
              >
                <input
                  type="radio"
                  checked={paymentMethod === "cod"}
                  onChange={() => setPaymentMethod("cod")}
                />
                <div>
                  <strong>Cash on Delivery</strong>
                  <span>Pay safely when your order arrives</span>
                </div>
              </label>

              <label
                className={`payment-card ${
                  paymentMethod === "bank" ? "active" : ""
                }`}
              >
                <input
                  type="radio"
                  checked={paymentMethod === "bank"}
                  onChange={() => setPaymentMethod("bank")}
                />
                <div>
                  <strong>Bank Transfer</strong>
                  <span>Direct transfer to BabyzHub Meezan account</span>
                </div>
              </label>
            </div>

            {paymentMethod === "bank" && (
              <div className="bank-details">
                <p>
                  <strong>Account:</strong> MUHAMMAD MOIZ KHAN
                </p>
                <p>
                  <strong>Bank:</strong> Meezan Bank
                </p>
                <div className="iban-row">
                  <p>
                    <strong>IBAN:</strong> PK18MEZN0001750106482578
                  </p>
                  <button
                    type="button"
                    className="copy-iban-btn"
                    onClick={handleCopyIban}
                  >
                    {copiedIban ? <FiCheck /> : <FiCopy />}
                    {copiedIban ? "Copied" : "Copy"}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        <aside className="checkout-right">
          <h3>Order Summary</h3>

          <div className="summary-items">
            {itemsToCheckout.map((item, idx) => (
              <div key={`${item.id}-${idx}`} className="order-item">
                <img src={item.img} alt={item.title} />
                <div className="order-item-meta">
                  <p className="order-item-title">
                    {item.title}
                    {item.selectedSize && (
                      <span className="variant-text">
                        {" "}
                        - {item.selectedSize}
                      </span>
                    )}
                  </p>
                  <p className="order-item-qty">Qty: {item.quantity}</p>
                </div>
                <p className="order-item-price">
                  Rs{" "}
                  {(item.selectedOption?.price || item.price) * item.quantity}
                </p>
              </div>
            ))}
          </div>

          <div className="order-total">
            <span>Total</span>
            <span className="total-val">Rs {total}</span>
          </div>

          <button
            type="button"
            className="place-order-btn"
            onClick={handlePlaceOrder}
            disabled={loading}
          >
            {loading ? (
              "Placing Order..."
            ) : (
              <>
                Place Order <FiArrowRight className="btn-arrow" />
              </>
            )}
          </button>

          <p className="checkout-guarantee">
            <FiShield /> Safe & Encrypted Order Confirmation
          </p>
        </aside>
      </div>

      <style>{`
        .checkout-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 36px 6% 70px;
          font-family: "Poppins", sans-serif;
          background: #fff;
          color: #333;
        }

        .checkout-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
          margin-bottom: 24px;
          animation: bhFadeIn 0.4s ease both;
        }

        .checkout-back {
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

        .checkout-back:hover {
          background: rgba(0, 169, 165, 0.16);
          transform: translateX(-3px);
        }

        .checkout-steps {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          font-weight: 600;
        }

        .step {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 5px 12px;
          border-radius: 999px;
          background: #f2f6f6;
          color: #777;
        }

        .step.done {
          background: rgba(0, 169, 165, 0.12);
          color: #008f8b;
        }

        .step.active {
          background: linear-gradient(135deg, #00a9a5, #07B5B8);
          color: #fff;
          box-shadow: 0 6px 16px rgba(0, 169, 165, 0.28);
        }

        .step-line {
          width: 24px;
          height: 2px;
          background: #dceaea;
        }

        .step-line.done {
          background: #00a9a5;
        }

        .checkout-title {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 28px;
          color: #222;
          margin: 0 0 26px;
          font-weight: 700;
          animation: bhFadeUp 0.5s ease both;
        }

        .checkout-title svg {
          color: #00a9a5;
        }

        .checkout-content {
          display: flex;
          gap: 36px;
          align-items: flex-start;
        }

        .checkout-left {
          flex: 1.65;
          display: flex;
          flex-direction: column;
          gap: 22px;
        }

        .checkout-section {
          background: #fff;
          border: 1px solid rgba(0, 169, 165, 0.14);
          border-radius: 18px;
          padding: 24px;
          box-shadow: 0 10px 28px rgba(0, 0, 0, 0.04);
          transition: box-shadow 0.3s ease, border-color 0.3s ease;
        }

        .checkout-section:hover {
          border-color: rgba(0, 169, 165, 0.28);
          box-shadow: 0 14px 32px rgba(0, 169, 165, 0.09);
        }

        .card-anim {
          animation: bhFadeUp 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .checkout-section h3 {
          font-size: 17px;
          color: #008f8b;
          display: flex;
          align-items: center;
          gap: 8px;
          margin: 0 0 16px;
        }

        .fixed-address {
          background: #f8fafa;
          border: 1px solid #d6efef;
          padding: 12px 16px;
          border-radius: 12px;
          font-size: 14.5px;
          margin: 0;
        }

        .form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
        }

        .form-grid .form-group:first-child {
          grid-column: 1 / -1;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          margin-bottom: 12px;
        }

        .form-group label {
          font-size: 13px;
          font-weight: 600;
          color: #444;
          margin-bottom: 6px;
        }

        .form-group input,
        .form-group textarea {
          padding: 11px 14px;
          border: 1.5px solid #dceaea;
          border-radius: 10px;
          font-size: 14.5px;
          font-family: inherit;
          outline: none;
          resize: none;
          background: #fbfdfd;
          transition: border-color 0.25s ease, box-shadow 0.25s ease, background 0.25s ease;
        }

        .form-group input:focus,
        .form-group textarea:focus {
          border-color: #00a9a5;
          background: #fff;
          box-shadow: 0 0 0 3px rgba(0, 169, 165, 0.14);
        }

        .error {
          color: #e63946;
          font-size: 12.5px;
          margin: 4px 0 0;
        }

        .payment-options {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }

        .payment-card {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          padding: 14px;
          border: 1.5px solid #dceaea;
          border-radius: 14px;
          cursor: pointer;
          background: #fbfdfd;
          transition: border-color 0.25s ease, background 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease;
        }

        .payment-card:hover {
          border-color: #00a9a5;
          transform: translateY(-2px);
        }

        .payment-card.active {
          border-color: #00a9a5;
          background: rgba(0, 169, 165, 0.07);
          box-shadow: 0 8px 18px rgba(0, 169, 165, 0.12);
        }

        .payment-card input {
          margin-top: 4px;
          accent-color: #00a9a5;
        }

        .payment-card strong {
          display: block;
          font-size: 14px;
          color: #222;
        }

        .payment-card span {
          font-size: 12px;
          color: #666;
        }

        .bank-details {
          margin-top: 14px;
          padding: 14px 16px;
          background: #f8fafa;
          border: 1px solid #d6efef;
          border-radius: 12px;
          font-size: 13.5px;
          color: #444;
          animation: bhSlideDown 0.28s ease both;
        }

        .bank-details p {
          margin: 4px 0;
        }

        .iban-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          flex-wrap: wrap;
        }

        .copy-iban-btn {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 5px 12px;
          border-radius: 8px;
          border: none;
          background: #00a9a5;
          color: #fff;
          font-size: 12px;
          font-weight: 600;
          font-family: inherit;
          cursor: pointer;
          transition: background 0.2s ease;
        }

        .copy-iban-btn:hover {
          background: #008f8b;
        }

        .checkout-right {
          flex: 1;
          position: sticky;
          top: 108px;
          background: #f8fafa;
          border: 1px solid rgba(0, 169, 165, 0.16);
          padding: 26px;
          border-radius: 20px;
          box-shadow: 0 14px 36px rgba(0, 169, 165, 0.08);
          animation: bhFadeUp 0.6s cubic-bezier(0.22, 1, 0.36, 1) 120ms both;
        }

        .checkout-right h3 {
          margin: 0 0 16px;
          font-size: 19px;
          color: #222;
        }

        .summary-items {
          max-height: 320px;
          overflow-y: auto;
        }

        .order-item {
          display: flex;
          align-items: center;
          gap: 12px;
          border-bottom: 1px solid #e6efef;
          padding: 12px 0;
        }

        .order-item img {
          width: 62px;
          height: 62px;
          object-fit: cover;
          border-radius: 10px;
          flex-shrink: 0;
        }

        .order-item-meta {
          flex: 1;
        }

        .order-item-title {
          font-size: 14px;
          font-weight: 600;
          color: #222;
          margin: 0 0 3px;
        }

        .order-item-qty {
          font-size: 12.5px;
          color: #666;
          margin: 0;
        }

        .order-item-price {
          font-weight: 700;
          color: #008f8b;
          font-size: 14px;
          margin: 0;
        }

        .order-total {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 18px;
          font-weight: 600;
          margin-top: 16px;
          border-top: 1.5px solid #d6efef;
          padding-top: 14px;
        }

        .total-val {
          color: #00a9a5;
          font-size: 22px;
          font-weight: 700;
        }

        .place-order-btn {
          width: 100%;
          background: linear-gradient(135deg, #00a9a5, #07B5B8);
          color: #fff;
          border: none;
          padding: 14px 20px;
          font-size: 15.5px;
          font-weight: 600;
          font-family: inherit;
          border-radius: 12px;
          cursor: pointer;
          margin-top: 18px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          box-shadow: 0 10px 24px rgba(0, 169, 165, 0.3);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }

        .place-order-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 14px 30px rgba(0, 169, 165, 0.42);
        }

        .place-order-btn .btn-arrow {
          transition: transform 0.25s ease;
        }

        .place-order-btn:hover:not(:disabled) .btn-arrow {
          transform: translateX(4px);
        }

        .place-order-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .checkout-guarantee {
          margin: 14px 0 0;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          font-size: 12.5px;
          color: #666;
        }

        .checkout-guarantee svg {
          color: #00a9a5;
        }

        .variant-text {
          font-size: 12.5px;
          color: #666;
          font-weight: 500;
        }

        @media (max-width: 900px) {
          .checkout-content {
            flex-direction: column;
          }
          .checkout-right {
            position: static;
            width: 100%;
          }
          .form-grid,
          .payment-options {
            grid-template-columns: 1fr;
          }
          .checkout-container {
            padding: 24px 18px 50px;
          }
        }
      `}</style>
    </div>
  );
};

const emptyStateStyles = `
.empty-state-wrapper {
  min-height: 70vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f8fafa;
  padding: 20px;
  font-family: "Poppins", sans-serif;
}

.empty-state-box {
  background: #fff;
  padding: 40px 35px;
  border-radius: 20px;
  border: 1px solid rgba(0, 169, 165, 0.14);
  text-align: center;
  max-width: 420px;
  width: 100%;
  box-shadow: 0 14px 34px rgba(0, 169, 165, 0.1);
  animation: bhFadeUp 0.45s ease;
}

.empty-icon {
  font-size: 52px;
  color: #00a9a5;
  margin-bottom: 15px;
}

.empty-state-box h2 {
  font-size: 22px;
  margin-bottom: 8px;
  color: #222;
}

.empty-state-box p {
  font-size: 14px;
  color: #666;
  margin-bottom: 22px;
}

.empty-state-box button {
  background: linear-gradient(135deg, #00a9a5, #07B5B8);
  color: #fff;
  border: none;
  padding: 14px 36px;
  border-radius: 30px;
  font-size: 15px;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 8px 18px rgba(0, 169, 165, 0.35);
}

.empty-state-box button:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 26px rgba(0, 169, 165, 0.45);
}
`;

export default BuyNow;
