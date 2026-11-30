import { useState } from "react";
import { activities } from "../data/content.js";

export default function Activities() {
  const [activeTile, setActiveTile] = useState(null);

  const defaultTiles = [
    {
      icon: "🥾",
      title: "Hiking Trails",
      img: "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=900&q=80",
      fallbackLocal: "/activity-1.jpg",
      fallbackGrad: "linear-gradient(155deg, #2b4c35 0%, #14291b 100%)",
      detail:
        "Scenic forest and ridge paths around Red Deer for morning treks.",
    },
    {
      icon: "🎣",
      title: "Fishing",
      img: "https://images.unsplash.com/photo-1504472478235-9bc48ba4d60f?auto=format&fit=crop&w=900&q=80",
      fallbackLocal: "/activity-2.jpg",
      fallbackGrad: "linear-gradient(155deg, #23495c 0%, #102430 100%)",
      detail:
        "Calm rivers and mountain waters ideal for peaceful catch-and-release days.",
    },
    {
      icon: "🛶",
      title: "Kayaking",
      img: "https://images.unsplash.com/photo-1472745942893-4b9f730b7668?auto=format&fit=crop&w=900&q=80",
      fallbackLocal: "/activity-3.jpg",
      fallbackGrad: "linear-gradient(155deg, #27524a 0%, #102622 100%)",
      detail:
        "Glide across mirror-still waters surrounded by evergreens and crisp air.",
    },
    {
      icon: "🦌",
      title: "Wildlife Watching",
      img: "https://images.unsplash.com/photo-1484406566174-9da000fda645?auto=format&fit=crop&w=900&q=80",
      fallbackLocal: "/activity-4.jpg",
      fallbackGrad: "linear-gradient(155deg, #4b3d26 0%, #1f1a11 100%)",
      detail:
        "Spot local woodland creatures and birds from quiet viewing points.",
    },
    {
      icon: "❄️",
      title: "Winter Sports",
      img: "https://images.unsplash.com/photo-1551524559-8e4e68315637?auto=format&fit=crop&w=900&q=80",
      fallbackLocal: "/activity-5.jpg",
      fallbackGrad: "linear-gradient(155deg, #273e54 0%, #111d29 100%)",
      detail:
        "Crisp snow runs, cross-country trails, and cold-weather adventure.",
    },
    {
      icon: "🔥",
      title: "Bonfire Nights",
      img: "https://images.unsplash.com/photo-1475738972911-5b44ce984c42?auto=format&fit=crop&w=900&q=80",
      fallbackLocal: "/activity-6.jpg",
      fallbackGrad: "linear-gradient(155deg, #592f17 0%, #241309 100%)",
      detail:
        "Gather under starry skies around warm crackling embers after sunset.",
    },
  ];

  const items =
    Array.isArray(activities) && activities.length > 0
      ? activities.map(([icon, title], idx) => {
          const base = defaultTiles[idx % defaultTiles.length];
          return {
            icon: icon || base.icon,
            title: title || base.title,
            img: base.img,
            fallbackLocal: base.fallbackLocal,
            fallbackGrad: base.fallbackGrad,
            detail:
              base.detail ||
              "Outdoor adventure in Red Deer surrounded by nature and fresh air.",
          };
        })
      : defaultTiles;

  const renderActivityGlyph = (title, emojiFallback) => {
    const key = (title || "").toLowerCase();
    if (key.includes("hik")) {
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="24" cy="10" r="3" />
          <path d="M18 39l5-12-4-4 5-7 5 5-3 7 4 13" />
          <path d="M32 20v19" />
        </svg>
      );
    }
    if (key.includes("fish")) {
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M10 24c5-7 13-10 22-8l6-4v16l-6-4c-9 2-17-1-22-8z" />
          <circle cx="17" cy="23" r="1.3" fill="currentColor" stroke="none" />
          <path d="M25 16l3 8-3 8" />
        </svg>
      );
    }
    if (key.includes("kayak")) {
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M8 29c9 5 23 5 32 0l-5 6H13l-5-6z" />
          <path d="M14 14l20 14" />
          <circle cx="13" cy="13" r="2.2" />
          <circle cx="35" cy="29" r="2.2" />
        </svg>
      );
    }
    if (key.includes("wild") || key.includes("deer")) {
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M18 16c-3-3-5-7-4-11M16 11l-4-2M20 12l2-4" />
          <path d="M30 16c3-3 5-7 4-11M32 11l4-2M28 12l-2-4" />
          <path d="M17 19h14l-2 13-5 7-5-7-2-13z" />
        </svg>
      );
    }
    if (key.includes("winter") || key.includes("ski") || key.includes("snow")) {
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="24" y1="8" x2="24" y2="40" />
          <line x1="10" y1="16" x2="38" y2="32" />
          <line x1="38" y1="16" x2="10" y2="32" />
          <path d="M20 11l4 4 4-4M20 37l4-4 4 4" />
        </svg>
      );
    }
    if (
      key.includes("bonfire") ||
      key.includes("fire") ||
      key.includes("camp")
    ) {
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M24 10c4 5 7 9 7 14a7 7 0 0 1-14 0c0-4 2-8 7-14z" />
          <line x1="13" y1="36" x2="35" y2="30" />
          <line x1="13" y1="30" x2="35" y2="36" />
        </svg>
      );
    }
    return <span style={{ fontSize: "28px" }}>{emojiFallback}</span>;
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

        .rd-activities-section {
          position: relative;
          width: 100%;
          padding: 76px 28px;
          background:
            radial-gradient(circle at 82% 20%, rgba(232, 184, 102, 0.14) 0%, transparent 40%),
            radial-gradient(circle at 18% 85%, rgba(45, 95, 62, 0.25) 0%, transparent 48%),
            linear-gradient(135deg, #0B1B11 0%, #122819 52%, #0A180F 100%);
          color: #FFFFFF;
          box-sizing: border-box;
          font-family: 'Plus Jakarta Sans', sans-serif;
          overflow: hidden;
        }

        .rd-activities-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(232, 184, 102, 0.35), transparent);
        }

        .rd-activities-split {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 100%;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 270px minmax(0, 1fr);
          gap: 24px;
          align-items: center;
        }

        .rd-activities-intro {
          padding-right: 4px;
        }

        .rd-activities-eyebrow-row {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 12px;
        }

        .rd-activities-eyebrow {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #E8B866;
        }

        .rd-activities-eyebrow-line {
          width: 28px;
          height: 1px;
          background: rgba(232, 184, 102, 0.55);
        }

        .rd-activities-intro h2 {
          margin: 0 0 12px;
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: clamp(36px, 3.4vw, 46px);
          font-weight: 700;
          line-height: 1.05;
          color: #FFFFFF;
        }

        .rd-activities-intro p {
          margin: 0 0 24px;
          font-size: 13.5px;
          line-height: 1.65;
          color: rgba(236, 242, 237, 0.82);
          max-width: 265px;
        }

        .rd-activities-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 11.5px 20px;
          border-radius: 999px;
          background: linear-gradient(135deg, #F6CE82 0%, #E3A857 55%, #D4943E 100%);
          color: #151913;
          font-size: 13px;
          font-weight: 700;
          text-decoration: none;
          box-shadow: 0 8px 22px rgba(212, 148, 62, 0.28),
            inset 0 1px 1px rgba(255, 255, 255, 0.55);
          transition: all 0.28s ease;
        }

        .rd-activities-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 28px rgba(212, 148, 62, 0.42);
        }

        .rd-tiles-grid {
          display: grid;
          grid-template-columns: repeat(6, minmax(0, 1fr));
          gap: 14px;
        }

        .rd-tile {
          position: relative;
          height: 204px;
          border-radius: 16px;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.16);
          box-shadow: 0 14px 28px rgba(0, 0, 0, 0.36);
          cursor: pointer;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 16px 10px 18px;
          box-sizing: border-box;
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
            border-color 0.3s ease,
            box-shadow 0.35s ease;
        }

        .rd-tile:hover {
          transform: translateY(-5px);
          border-color: rgba(232, 184, 102, 0.72);
          box-shadow: 0 20px 36px rgba(0, 0, 0, 0.48),
            0 0 0 1px rgba(232, 184, 102, 0.28);
        }

        .rd-tile img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          z-index: 0;
          transition: transform 0.7s ease;
        }

        .rd-tile:hover img {
          transform: scale(1.09);
        }

        .rd-tile::after {
          content: '';
          position: absolute;
          inset: 0;
          z-index: 1;
          background:
            radial-gradient(circle at 50% 42%, rgba(8, 19, 12, 0.38) 0%, rgba(7, 16, 10, 0.72) 100%),
            linear-gradient(180deg, rgba(8, 18, 11, 0.32) 0%, rgba(6, 14, 9, 0.82) 100%);
          pointer-events: none;
        }

        .rd-tile-icon {
          position: relative;
          z-index: 2;
          width: 42px;
          height: 42px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #FFFFFF;
          margin-bottom: 10px;
          filter: drop-shadow(0 2px 8px rgba(0, 0, 0, 0.7));
          transition: transform 0.3s ease, color 0.3s ease;
        }

        .rd-tile:hover .rd-tile-icon {
          transform: translateY(-2px) scale(1.05);
          color: #F6CE82;
        }

        .rd-tile-icon svg {
          width: 38px;
          height: 38px;
        }

        .rd-tile-title {
          position: relative;
          z-index: 2;
          font-size: 13px;
          font-weight: 600;
          line-height: 1.25;
          color: #FFFFFF;
          text-shadow: 0 2px 10px rgba(0, 0, 0, 0.88);
        }

        .rd-act-modal-backdrop {
          position: fixed;
          inset: 0;
          z-index: 2000;
          background: rgba(5, 12, 8, 0.82);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .rd-act-modal {
          width: 100%;
          max-width: 500px;
          background: #102116;
          border: 1px solid rgba(232, 184, 102, 0.35);
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.6);
          color: #FFFFFF;
        }

        .rd-act-modal img {
          width: 100%;
          height: 230px;
          object-fit: cover;
          display: block;
        }

        .rd-act-modal-body {
          padding: 22px 24px 24px;
        }

        @media (max-width: 1180px) {
          .rd-activities-split {
            grid-template-columns: 1fr;
            gap: 28px;
          }

          .rd-activities-intro p {
            max-width: 540px;
          }

          .rd-tiles-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }

        @media (max-width: 640px) {
          .rd-activities-section {
            padding: 60px 18px;
          }

          .rd-tiles-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
      `}</style>

      <section id="activities" className="rd-activities-section">
        <div className="rd-activities-split">
          <div className="rd-activities-intro">
            <div className="rd-activities-eyebrow-row">
              <small className="rd-activities-eyebrow">THINGS TO DO</small>
              <span className="rd-activities-eyebrow-line" />
            </div>
            <h2>Explore More</h2>
            <p>
              From hiking and fishing to winter sports, Red Deer has something
              for everyone.
            </p>
            <a className="rd-activities-btn" href="#contact">
              <span>Discover Activities</span>
              <span>→</span>
            </a>
          </div>

          <div className="rd-tiles-grid">
            {items.map((item, idx) => (
              <div
                key={item.title || idx}
                className="rd-tile"
                style={{ background: item.fallbackGrad }}
                onClick={() => setActiveTile(item)}
              >
                <img
                  src={item.img}
                  alt={item.title}
                  onError={(e) => {
                    if (!e.currentTarget.dataset.localTried) {
                      e.currentTarget.dataset.localTried = "1";
                      e.currentTarget.src = item.fallbackLocal;
                    } else {
                      e.currentTarget.style.display = "none";
                    }
                  }}
                />
                <span className="rd-tile-icon">
                  {renderActivityGlyph(item.title, item.icon)}
                </span>
                <b className="rd-tile-title">{item.title}</b>
              </div>
            ))}
          </div>
        </div>
      </section>

      {activeTile && (
        <div
          className="rd-act-modal-backdrop"
          onClick={() => setActiveTile(null)}
        >
          <div className="rd-act-modal" onClick={(e) => e.stopPropagation()}>
            <img
              src={activeTile.img}
              alt={activeTile.title}
              onError={(e) => {
                if (!e.currentTarget.dataset.localTried) {
                  e.currentTarget.dataset.localTried = "1";
                  e.currentTarget.src = activeTile.fallbackLocal;
                } else {
                  e.currentTarget.style.display = "none";
                }
              }}
            />
            <div className="rd-act-modal-body">
              <h3
                style={{
                  margin: "0 0 8px",
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "28px",
                  color: "#F6CE82",
                }}
              >
                {activeTile.title}
              </h3>
              <p
                style={{
                  margin: "0 0 20px",
                  fontSize: "14px",
                  lineHeight: 1.65,
                  color: "rgba(244, 246, 242, 0.86)",
                }}
              >
                {activeTile.detail}
              </p>
              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: "10px",
                }}
              >
                <button
                  type="button"
                  onClick={() => setActiveTile(null)}
                  style={{
                    padding: "9px 16px",
                    borderRadius: "999px",
                    border: "1px solid rgba(255,255,255,0.22)",
                    background: "transparent",
                    color: "#FFFFFF",
                    cursor: "pointer",
                    fontWeight: 600,
                  }}
                >
                  Close
                </button>
                <a
                  href="#contact"
                  className="rd-activities-btn"
                  onClick={() => setActiveTile(null)}
                >
                  Plan Your Stay →
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
