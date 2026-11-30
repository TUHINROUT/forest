import { useState } from "react";
import { cabins } from "../data/content.js";

export default function Cabins() {
  const [selectedCabin, setSelectedCabin] = useState(null);

  const fallbackImages = [
    "https://a0.muscache.com/im/pictures/hosting/Hosting-1696362849183573147/original/9e32e72c-5f0a-4199-b667-7d62692415de.jpeg?im_w=1200",
    "https://photos.zillowstatic.com/fp/d7df4db94b986a88c6fa05a894d1cccb-d_d.webp",
    "https://photos.zillowstatic.com/fp/1dda05e99efae71b16fbc449f39b6d3b-uncropped_scaled_within_1344_1008.jpg",
  ];

  const defaultCabins = [
    {
      name: "Standard Cabin",
      price: "$129",
      badge: "Cozy Retreat",
      specs: "2 Guests • 1 Bedroom • Forest View",
      img: fallbackImages[0],
      summary: "Cozy timber retreat ideal for couples and solo nature escapes.",
    },
    {
      name: "Deluxe Cabin",
      price: "$179",
      badge: "Most Popular",
      specs: "4 Guests • 2 Bedrooms • Private Deck",
      img: fallbackImages[1],
      summary:
        "Spacious log cabin with panoramic views, deck seating, and extra comfort.",
    },
    {
      name: "Luxury Cabin",
      price: "$249",
      badge: "Signature Suite",
      specs: "6 Guests • 3 Bedrooms • Hot Tub & Fireplace",
      img: fallbackImages[2],
      summary:
        "Our flagship cabin featuring warm interior lighting, privacy, and forest views.",
    },
  ];

  const cabinList =
    Array.isArray(cabins) && cabins.length > 0
      ? cabins.map((c, idx) => ({
          ...c,
          img: c.img || fallbackImages[idx % fallbackImages.length],
          badge:
            c.badge ||
            defaultCabins[idx % defaultCabins.length]?.badge ||
            "Retreat",
          specs:
            c.specs ||
            defaultCabins[idx % defaultCabins.length]?.specs ||
            "Forest Sanctuary • Modern Comfort",
          summary:
            c.summary ||
            "Rustic charm paired with modern comfort in the heart of Red Deer, Alberta.",
        }))
      : defaultCabins;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

        .rd-cabins-section {
          position: relative;
          width: 100%;
          padding: 88px 64px 104px;
          background:
            radial-gradient(circle at 12% 18%, rgba(232, 184, 102, 0.14) 0%, transparent 42%),
            radial-gradient(circle at 88% 82%, rgba(23, 53, 33, 0.08) 0%, transparent 45%),
            linear-gradient(180deg, #FCF8F2 0%, #F5EFE3 100%);
          box-sizing: border-box;
          font-family: 'Plus Jakarta Sans', sans-serif;
          overflow: hidden;
        }

        /* Subtle Top Gold Hairline Divider */
        .rd-cabins-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: min(1360px, calc(100% - 128px));
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(200, 138, 43, 0.28), transparent);
        }

        /* Ambient Corner Pine Silhouette Accents */
        .rd-pine-left,
        .rd-pine-right {
          position: absolute;
          bottom: 0;
          pointer-events: none;
          opacity: 0.09;
          color: #142619;
          z-index: 1;
        }

        .rd-pine-left {
          left: -12px;
          width: 160px;
          height: 220px;
        }

        .rd-pine-right {
          right: -12px;
          width: 180px;
          height: 250px;
        }

        .rd-cabins-split {
          position: relative;
          z-index: 2;
          max-width: 1360px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 330px minmax(0, 1fr);
          gap: 44px;
          align-items: center;
        }

        .rd-cabins-intro {
          padding-right: 6px;
        }

        .rd-cabins-eyebrow-wrap {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 14px;
        }

        .rd-cabins-eyebrow-line {
          width: 26px;
          height: 1.5px;
          background: linear-gradient(90deg, #C88A2B, #E8B866);
          border-radius: 2px;
        }

        .rd-cabins-eyebrow {
          font-size: 11.5px;
          font-weight: 700;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #B8791E;
        }

        .rd-cabins-intro h2 {
          margin: 0 0 18px;
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: clamp(40px, 3.8vw, 52px);
          font-weight: 700;
          line-height: 1.04;
          color: #132518;
          letter-spacing: -0.01em;
        }

        .rd-cabins-intro h2 em {
          font-style: italic;
          color: #B8791E;
          font-weight: 600;
        }

        .rd-cabins-intro p {
          margin: 0 0 30px;
          font-size: 14.5px;
          line-height: 1.72;
          color: #4A564D;
        }

        .rd-cabins-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 13px 26px;
          border-radius: 999px;
          background: linear-gradient(135deg, #F6CE82 0%, #E3A857 52%, #CF8E38 100%);
          color: #141913;
          font-size: 13.5px;
          font-weight: 700;
          letter-spacing: 0.01em;
          text-decoration: none;
          border: 1px solid rgba(255, 255, 255, 0.45);
          box-shadow:
            0 10px 24px rgba(207, 142, 56, 0.28),
            inset 0 1px 1px rgba(255, 255, 255, 0.65);
          transition: all 0.3s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .rd-cabins-btn:hover {
          transform: translateY(-2px);
          box-shadow:
            0 14px 30px rgba(207, 142, 56, 0.4),
            inset 0 1px 1px rgba(255, 255, 255, 0.8);
          background: linear-gradient(135deg, #F9D896 0%, #E8B161 52%, #D7963F 100%);
        }

        .rd-cabins-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 24px;
        }

        .rd-cabin-card {
          position: relative;
          background: #FFFFFF;
          border-radius: 20px;
          overflow: hidden;
          border: 1px solid rgba(200, 138, 43, 0.16);
          box-shadow:
            0 14px 34px rgba(19, 37, 24, 0.07),
            0 2px 6px rgba(19, 37, 24, 0.03);
          transition: transform 0.38s cubic-bezier(0.22, 1, 0.36, 1),
            box-shadow 0.38s cubic-bezier(0.22, 1, 0.36, 1),
            border-color 0.35s ease;
          cursor: pointer;
          display: flex;
          flex-direction: column;
        }

        .rd-cabin-card:hover {
          transform: translateY(-7px);
          border-color: rgba(200, 138, 43, 0.48);
          box-shadow:
            0 24px 48px rgba(19, 37, 24, 0.14),
            0 6px 16px rgba(200, 138, 43, 0.12);
        }

        .rd-cabin-media {
          position: relative;
          width: 100%;
          height: 235px;
          overflow: hidden;
          background-color: #162B1C;
        }

        .rd-cabin-media::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(
            180deg,
            rgba(12, 24, 15, 0.18) 0%,
            rgba(12, 24, 15, 0.02) 52%,
            rgba(12, 24, 15, 0.46) 100%
          );
          pointer-events: none;
        }

        .rd-cabin-media img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
          transition: transform 0.75s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .rd-cabin-card:hover .rd-cabin-media img {
          transform: scale(1.08);
        }

        /* Frosted Glass Tier Pill */
        .rd-cabin-badge {
          position: absolute;
          top: 14px;
          left: 14px;
          z-index: 2;
          padding: 5px 12px;
          border-radius: 999px;
          background: rgba(14, 29, 19, 0.72);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          border: 1px solid rgba(244, 196, 110, 0.38);
          color: #F7D48C;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }

        /* Subtle Bottom Spec Caption Inside Image */
        .rd-cabin-spec-bar {
          position: absolute;
          bottom: 11px;
          left: 14px;
          right: 14px;
          z-index: 2;
          display: flex;
          align-items: center;
          justify-content: space-between;
          color: rgba(255, 255, 255, 0.92);
          font-size: 11.5px;
          font-weight: 500;
          letter-spacing: 0.01em;
          text-shadow: 0 1px 6px rgba(0, 0, 0, 0.55);
        }

        .rd-cabin-foot {
          padding: 18px 20px 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          background: linear-gradient(180deg, #FFFFFF 0%, #FDFBF7 100%);
        }

        .rd-cabin-meta {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .rd-cabin-meta b {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 22px;
          font-weight: 700;
          line-height: 1.15;
          color: #132518;
          transition: color 0.25s ease;
        }

        .rd-cabin-card:hover .rd-cabin-meta b {
          color: #B8791E;
        }

        .rd-cabin-price {
          font-size: 13px;
          color: #5D6960;
          font-weight: 500;
        }

        .rd-cabin-price strong {
          color: #163320;
          font-weight: 700;
        }

        .rd-cabin-circle {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: #15311E;
          color: #F6CE82;
          border: 1px solid rgba(232, 184, 102, 0.25);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 15px;
          flex-shrink: 0;
          box-shadow: 0 4px 12px rgba(21, 49, 30, 0.18);
          transition: all 0.3s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .rd-cabin-card:hover .rd-cabin-circle {
          background: linear-gradient(135deg, #F5CA7B 0%, #D99B42 100%);
          color: #141913;
          border-color: transparent;
          transform: translateX(3px);
          box-shadow: 0 6px 16px rgba(217, 155, 66, 0.38);
        }

        /* Luxury Cabin Detail Modal */
        .rd-cabin-modal-backdrop {
          position: fixed;
          inset: 0;
          z-index: 2000;
          background: rgba(8, 18, 11, 0.8);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .rd-cabin-modal {
          width: 100%;
          max-width: 560px;
          background: #FFFDF9;
          border-radius: 22px;
          overflow: hidden;
          border: 1px solid rgba(232, 184, 102, 0.35);
          box-shadow: 0 28px 64px rgba(0, 0, 0, 0.5);
          color: #142619;
        }

        .rd-cabin-modal img {
          width: 100%;
          height: 270px;
          object-fit: cover;
          display: block;
        }

        .rd-cabin-modal-body {
          padding: 24px 28px 28px;
        }

        @media (max-width: 1160px) {
          .rd-cabins-split {
            grid-template-columns: 1fr;
            gap: 32px;
          }

          .rd-cabins-intro {
            max-width: 640px;
          }
        }

        @media (max-width: 820px) {
          .rd-cabins-section {
            padding: 64px 24px 80px;
          }

          .rd-cabins-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <section id="cabins" className="rd-cabins-section">
        {/* Decorative Forest Pine Silhouettes */}
        <svg
          className="rd-pine-left"
          viewBox="0 0 120 180"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M60 10L25 65h22L18 115h26L12 165h96L76 115h26L73 65h22L60 10z" />
        </svg>
        <svg
          className="rd-pine-right"
          viewBox="0 0 120 180"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M60 6L20 68h24L14 122h28L8 174h104L78 122h28L76 68h24L60 6z" />
        </svg>

        <div className="rd-cabins-split">
          <div className="rd-cabins-intro">
            <div className="rd-cabins-eyebrow-wrap">
              <span className="rd-cabins-eyebrow-line" />
              <small className="rd-cabins-eyebrow">OUR CABINS</small>
            </div>
            <h2>
              A Home Away from <em>Home</em>
            </h2>
            <p>
              Experience the perfect blend of rustic charm and modern comfort.
              Our cabins offer a serene retreat surrounded by forests, rivers
              and wildlife.
            </p>
            <a className="rd-cabins-btn" href="#contact">
              <span>View All Cabins</span>
              <span>→</span>
            </a>
          </div>

          <div className="rd-cabins-grid">
            {cabinList.map((c, idx) => (
              <article
                key={c.name || idx}
                className="rd-cabin-card"
                onClick={() => setSelectedCabin(c)}
              >
                <div className="rd-cabin-media">
                  <span className="rd-cabin-badge">{c.badge}</span>
                  <img
                    src={c.img}
                    alt={c.name}
                    onError={(e) => {
                      e.currentTarget.src =
                        fallbackImages[idx % fallbackImages.length];
                    }}
                  />
                  <div className="rd-cabin-spec-bar">
                    <span>{c.specs}</span>
                  </div>
                </div>
                <div className="rd-cabin-foot">
                  <div className="rd-cabin-meta">
                    <b>{c.name}</b>
                    <span className="rd-cabin-price">
                      From <strong>{c.price}</strong>/night
                    </span>
                  </div>
                  <span className="rd-cabin-circle">→</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {selectedCabin && (
        <div
          className="rd-cabin-modal-backdrop"
          onClick={() => setSelectedCabin(null)}
        >
          <div className="rd-cabin-modal" onClick={(e) => e.stopPropagation()}>
            <img src={selectedCabin.img} alt={selectedCabin.name} />
            <div className="rd-cabin-modal-body">
              <span
                style={{
                  display: "inline-block",
                  fontSize: "11px",
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "#B8791E",
                  marginBottom: "6px",
                }}
              >
                {selectedCabin.badge} • {selectedCabin.specs}
              </span>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "10px",
                }}
              >
                <h3
                  style={{
                    margin: 0,
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "32px",
                    color: "#142619",
                  }}
                >
                  {selectedCabin.name}
                </h3>
                <span
                  style={{
                    fontWeight: 700,
                    fontSize: "16px",
                    color: "#B8791E",
                  }}
                >
                  From {selectedCabin.price}/night
                </span>
              </div>
              <p
                style={{
                  margin: "0 0 22px",
                  fontSize: "14.5px",
                  color: "#4A554D",
                  lineHeight: 1.65,
                }}
              >
                {selectedCabin.summary}
              </p>
              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: "12px",
                }}
              >
                <button
                  type="button"
                  onClick={() => setSelectedCabin(null)}
                  style={{
                    padding: "10px 18px",
                    borderRadius: "999px",
                    border: "1px solid #CBD3CD",
                    background: "transparent",
                    cursor: "pointer",
                    fontWeight: 600,
                    color: "#2B3A2F",
                  }}
                >
                  Close
                </button>
                <a
                  href="#contact"
                  className="rd-cabins-btn"
                  onClick={() => setSelectedCabin(null)}
                >
                  Book This Cabin →
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
