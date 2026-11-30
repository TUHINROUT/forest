import { useState, useEffect } from "react";
import { gallery } from "../data/content.js";

export default function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const defaultShots = [
    {
      id: "shot-1",
      title: "Golden Hour Over Red Deer",
      category: "Sunset & Horizon",
      img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80",
      fallbackGrad: "linear-gradient(160deg, #b87b56 0%, #3d4856 100%)",
      caption: "Warm amber dusk reflections across the valley ridge.",
    },
    {
      id: "shot-2",
      title: "Emerald Pine Sanctuary",
      category: "Forest Trails",
      img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1000&q=80",
      fallbackGrad: "linear-gradient(160deg, #4b7856 0%, #1c3523 100%)",
      caption: "Sunbeams filtering through tall Alberta evergreens.",
    },
    {
      id: "shot-3",
      title: "Glacial River & Peaks",
      category: "Alpine Waters",
      img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80",
      fallbackGrad: "linear-gradient(160deg, #4c7ba0 0%, #1c3144 100%)",
      caption: "Crystal-clear mountain waters minutes from the cabins.",
    },
    {
      id: "shot-4",
      title: "Cozy Timber Evenings",
      category: "Cabin Life",
      img: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1000&q=80",
      fallbackGrad: "linear-gradient(160deg, #3c5875 0%, #1b2838 100%)",
      caption: "Warm lantern-lit decks nestled deep in quiet woods.",
    },
    {
      id: "shot-5",
      title: "Starlight & Mist",
      category: "Night & Dawn",
      img: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1000&q=80",
      fallbackGrad: "linear-gradient(160deg, #5d82a6 0%, #24394d 100%)",
      caption: "Early morning mist drifting gently above the meadow.",
    },
  ];

  // Map existing `gallery` entries from content.js if present, enriched with images & names
  const frames =
    Array.isArray(gallery) && gallery.length > 0
      ? gallery.map((item, idx) => {
          const base = defaultShots[idx % defaultShots.length];
          if (typeof item === "string") {
            const formattedName = item
              .replace(/[-_]+/g, " ")
              .replace(/\b\w/g, (ch) => ch.toUpperCase());
            return {
              ...base,
              id: item,
              title: formattedName || base.title,
            };
          }
          return {
            ...base,
            ...item,
            title: item.title || item.name || base.title,
            img: item.img || base.img,
          };
        })
      : defaultShots;

  // Close on Escape and navigate with Left/Right arrow keys when lightbox is open
  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (e) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) => (prev + 1) % frames.length);
      }
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) => (prev - 1 + frames.length) % frames.length);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedIndex, frames.length]);

  const activeFrame = selectedIndex !== null ? frames[selectedIndex] : null;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

        .rd-gallery-section {
          position: relative;
          width: 100%;
          padding: 84px 48px 96px;
          background:
            radial-gradient(circle at 86% 18%, rgba(232, 184, 102, 0.14) 0%, transparent 42%),
            linear-gradient(180deg, #FBF7F0 0%, #F5EFE3 100%);
          box-sizing: border-box;
          font-family: 'Plus Jakarta Sans', sans-serif;
          overflow: hidden;
        }

        .rd-gallery-split {
          max-width: 1420px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 295px minmax(0, 1fr);
          gap: 32px;
          align-items: center;
        }

        .rd-gallery-intro {
          padding-right: 4px;
        }

        .rd-gallery-eyebrow-row {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 12px;
        }

        .rd-gallery-eyebrow-line {
          width: 24px;
          height: 1.5px;
          background: linear-gradient(90deg, #C88A2B, #E8B866);
          border-radius: 2px;
        }

        .rd-gallery-eyebrow {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #B8791E;
        }

        .rd-gallery-intro h2 {
          margin: 0 0 14px;
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: clamp(36px, 3.5vw, 46px);
          font-weight: 700;
          line-height: 1.06;
          color: #132518;
        }

        .rd-gallery-intro p {
          margin: 0 0 26px;
          font-size: 14px;
          line-height: 1.65;
          color: #4A564D;
        }

        .rd-gallery-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 22px;
          border-radius: 999px;
          border: none;
          cursor: pointer;
          background: linear-gradient(135deg, #F6CE82 0%, #E3A857 55%, #CF8E38 100%);
          color: #151913;
          font-size: 13px;
          font-weight: 700;
          text-decoration: none;
          box-shadow:
            0 8px 20px rgba(207, 142, 56, 0.26),
            inset 0 1px 1px rgba(255, 255, 255, 0.6);
          transition: all 0.28s ease;
        }

        .rd-gallery-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 26px rgba(207, 142, 56, 0.38);
        }

        /* 5-Card Horizontal Strip */
        .rd-gallery-strip {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 16px;
        }

        .rd-shot-card {
          position: relative;
          height: 220px;
          border-radius: 18px;
          overflow: hidden;
          cursor: pointer;
          border: 1px solid rgba(200, 138, 43, 0.2);
          box-shadow: 0 12px 28px rgba(19, 37, 24, 0.1);
          transition: transform 0.38s cubic-bezier(0.22, 1, 0.36, 1),
            box-shadow 0.38s cubic-bezier(0.22, 1, 0.36, 1),
            border-color 0.3s ease;
        }

        .rd-shot-card:hover {
          transform: translateY(-6px);
          border-color: rgba(200, 138, 43, 0.65);
          box-shadow: 0 20px 38px rgba(19, 37, 24, 0.18);
        }

        .rd-shot-card img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          transition: transform 0.75s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .rd-shot-card:hover img {
          transform: scale(1.1);
        }

        /* Dark Gradient Scrim Appearing Smoothly on Hover */
        .rd-shot-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            180deg,
            rgba(10, 22, 14, 0.08) 0%,
            rgba(10, 22, 14, 0.28) 45%,
            rgba(10, 22, 14, 0.9) 100%
          );
          opacity: 0;
          transition: opacity 0.32s ease;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 14px;
          box-sizing: border-box;
        }

        .rd-shot-card:hover .rd-shot-overlay {
          opacity: 1;
        }

        .rd-shot-expand-badge {
          align-self: flex-end;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: rgba(15, 32, 20, 0.75);
          backdrop-filter: blur(6px);
          border: 1px solid rgba(244, 196, 110, 0.45);
          color: #F6CE82;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 13px;
          transform: translateY(-6px);
          transition: transform 0.32s ease;
        }

        .rd-shot-card:hover .rd-shot-expand-badge {
          transform: translateY(0);
        }

        .rd-shot-info {
          transform: translateY(10px);
          transition: transform 0.34s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .rd-shot-card:hover .rd-shot-info {
          transform: translateY(0);
        }

        .rd-shot-cat {
          display: block;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #F4C46E;
          margin-bottom: 4px;
        }

        .rd-shot-name {
          display: block;
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 19px;
          font-weight: 700;
          line-height: 1.15;
          color: #FFFFFF;
          text-shadow: 0 2px 8px rgba(0, 0, 0, 0.65);
        }

        /* Full-Screen Lightbox Modal */
        .rd-lightbox-backdrop {
          position: fixed;
          inset: 0;
          z-index: 2500;
          background: rgba(6, 14, 9, 0.88);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          box-sizing: border-box;
        }

        .rd-lightbox-box {
          position: relative;
          width: 100%;
          max-width: 920px;
          background: #102116;
          border: 1px solid rgba(232, 184, 102, 0.38);
          border-radius: 22px;
          overflow: hidden;
          box-shadow: 0 28px 70px rgba(0, 0, 0, 0.72);
          color: #FFFFFF;
        }

        /* Crisp Close Icon Button */
        .rd-lightbox-close {
          position: absolute;
          top: 16px;
          right: 16px;
          z-index: 10;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: rgba(11, 24, 16, 0.82);
          backdrop-filter: blur(6px);
          border: 1px solid rgba(244, 196, 110, 0.45);
          color: #F6CE82;
          font-size: 18px;
          line-height: 1;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .rd-lightbox-close:hover {
          background: #E3A857;
          color: #141913;
          transform: rotate(90deg) scale(1.06);
        }

        .rd-lightbox-media {
          position: relative;
          width: 100%;
          height: clamp(300px, 56vh, 520px);
          background: #0B1910;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .rd-lightbox-media img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .rd-lightbox-nav {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          width: 42px;
          height: 42px;
          border-radius: 50%;
          background: rgba(11, 24, 16, 0.78);
          border: 1px solid rgba(255, 255, 255, 0.22);
          color: #FFFFFF;
          font-size: 18px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.22s ease;
        }

        .rd-lightbox-nav:hover {
          background: #E3A857;
          color: #141913;
          border-color: transparent;
        }

        .rd-lightbox-prev { left: 16px; }
        .rd-lightbox-next { right: 16px; }

        .rd-lightbox-footer {
          padding: 18px 24px 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          background: linear-gradient(180deg, #112418 0%, #0C1A11 100%);
        }

        .rd-lightbox-title {
          margin: 2px 0 4px;
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 26px;
          font-weight: 700;
          color: #FFFFFF;
        }

        .rd-lightbox-caption {
          margin: 0;
          font-size: 13.5px;
          color: rgba(236, 242, 237, 0.8);
        }

        .rd-lightbox-counter {
          font-size: 12.5px;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: #E8B866;
          white-space: nowrap;
        }

        @media (max-width: 1180px) {
          .rd-gallery-split {
            grid-template-columns: 1fr;
            gap: 28px;
          }

          .rd-gallery-strip {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }

        @media (max-width: 680px) {
          .rd-gallery-section {
            padding: 64px 20px 76px;
          }

          .rd-gallery-strip {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .rd-shot-card {
            height: 185px;
          }
        }
      `}</style>

      <section id="gallery" className="rd-gallery-section">
        <div className="rd-gallery-split">
          <div className="rd-gallery-intro">
            <div className="rd-gallery-eyebrow-row">
              <span className="rd-gallery-eyebrow-line" />
              <small className="rd-gallery-eyebrow">GALLERY</small>
            </div>
            <h2>Nature’s Beauty in Every Frame</h2>
            <p>Take a look at the stunning views and memorable moments.</p>
            <button
              type="button"
              className="rd-gallery-btn"
              onClick={() => setSelectedIndex(0)}
            >
              <span>View Gallery</span>
              <span>→</span>
            </button>
          </div>

          <div className="rd-gallery-strip">
            {frames.map((frame, idx) => (
              <div
                key={frame.id || idx}
                className="rd-shot-card"
                style={{ background: frame.fallbackGrad }}
                onClick={() => setSelectedIndex(idx)}
              >
                <img
                  src={frame.img}
                  alt={frame.title}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
                <div className="rd-shot-overlay">
                  <span className="rd-shot-expand-badge" aria-hidden="true">
                    ⤢
                  </span>
                  <div className="rd-shot-info">
                    <span className="rd-shot-cat">{frame.category}</span>
                    <b className="rd-shot-name">{frame.title}</b>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {activeFrame && (
        <div
          className="rd-lightbox-backdrop"
          onClick={() => setSelectedIndex(null)}
        >
          <div className="rd-lightbox-box" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="rd-lightbox-close"
              aria-label="Close gallery preview"
              onClick={() => setSelectedIndex(null)}
            >
              ✕
            </button>

            <div
              className="rd-lightbox-media"
              style={{ background: activeFrame.fallbackGrad }}
            >
              <img
                src={activeFrame.img}
                alt={activeFrame.title}
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
              <button
                type="button"
                className="rd-lightbox-nav rd-lightbox-prev"
                aria-label="Previous photo"
                onClick={() =>
                  setSelectedIndex(
                    (selectedIndex - 1 + frames.length) % frames.length,
                  )
                }
              >
                ‹
              </button>
              <button
                type="button"
                className="rd-lightbox-nav rd-lightbox-next"
                aria-label="Next photo"
                onClick={() =>
                  setSelectedIndex((selectedIndex + 1) % frames.length)
                }
              >
                ›
              </button>
            </div>

            <div className="rd-lightbox-footer">
              <div>
                <span className="rd-shot-cat">{activeFrame.category}</span>
                <h3 className="rd-lightbox-title">{activeFrame.title}</h3>
                <p className="rd-lightbox-caption">{activeFrame.caption}</p>
              </div>
              <span className="rd-lightbox-counter">
                {selectedIndex + 1} / {frames.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
