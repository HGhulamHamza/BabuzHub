import React from "react";
import { FaWhatsapp } from "react-icons/fa";

function WhatsAppButton() {
  const phoneNumber = "923136672464"; // client number WITHOUT + or spaces
  const message = "Hello! I have a question about a product.";

  const handleClick = () => {
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <div
      className="whatsapp-container"
      onClick={handleClick}
      role="button"
      tabIndex={0}
      aria-label="Chat with us on WhatsApp"
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") handleClick();
      }}
    >
      <span className="whatsapp-pulse" aria-hidden />
      <FaWhatsapp className="whatsapp-icon" />
      <span className="whatsapp-tooltip">Chat with us</span>
      <style>{`
        .whatsapp-container {
          position: fixed;
          bottom: 22px;
          right: 22px;
          background-color: #25D366;
          width: 60px;
          height: 60px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 8px 22px rgba(37, 211, 102, 0.38);
          z-index: 1000;
          transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.25s ease;
        }

        .whatsapp-pulse {
          position: absolute;
          inset: 0;
          border-radius: 50%;
          background: rgba(37, 211, 102, 0.45);
          animation: bhPulseRing 2.2s cubic-bezier(0.22, 1, 0.36, 1) infinite;
          pointer-events: none;
        }

        .whatsapp-container:hover {
          transform: scale(1.1) translateY(-2px);
          box-shadow: 0 12px 28px rgba(37, 211, 102, 0.48);
        }

        .whatsapp-icon {
          color: white;
          font-size: 32px;
          position: relative;
          z-index: 1;
        }

        .whatsapp-tooltip {
          position: absolute;
          right: 72px;
          background: #222;
          color: #fff;
          padding: 7px 12px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 500;
          opacity: 0;
          transform: translateX(8px);
          pointer-events: none;
          white-space: nowrap;
          box-shadow: 0 6px 16px rgba(0,0,0,0.16);
          transition: opacity 0.25s ease, transform 0.25s ease;
        }

        .whatsapp-container:hover .whatsapp-tooltip {
          opacity: 1;
          transform: translateX(0);
        }
      `}</style>
    </div>
  );
}

export default WhatsAppButton;
