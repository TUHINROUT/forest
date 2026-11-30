import { useState, useEffect } from "react";

export default function Hero() {
  const [videoOpen, setVideoOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  // Direct Pixabay CDN assets for all 4 scenes
  const heroSlides = [
    "https://cdn.pixabay.com/photo/2022/04/15/07/58/sunset-7133867_1280.jpg", // Sunset sand beach islands leaf (7133867)

    "https://cdn.pixabay.com/photo/2017/01/20/00/30/maldives-1993704_1280.jpg", // Maldives tropics tropical (1993704)
  ];

  // Auto-advance every 7 seconds for a calm, slow-motion cinematic crossfade
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroSlides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600;1,700&family=Dancing+Script:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

        @keyframes rdKenBurns {
          0% {
            transform: scale(1) translate3d(0, 0, 0);
          }
          100% {
            transform: scale(1.12) translate3d(-1.5%, -1%, 0);
          }
        }

        .rd-hero {
          position: relative;
          min-height: clamp(660px, 78vh, 760px);
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 150px 64px 108px;
          overflow: hidden;
          box-sizing: border-box;
          font-family: 'Plus Jakarta Sans', sans-serif;
          background-color: #132819;
        }

        /* Background Slow-Motion Slideshow Layer */
        .rd-hero-slides {
          position: absolute;
          inset: 0;
          z-index: 0;
          overflow: hidden;
        }

        .rd-hero-slide {
          position: absolute;
          inset: 0;
          background-size: cover;
          background-position: center 45%;
          background-repeat: no-repeat;
          opacity: 0;
          transition: opacity 2.2s cubic-bezier(0.4, 0, 0.2, 1);
          will-change: transform, opacity;
        }

        .rd-hero-slide.is-active {
          opacity: 1;
          animation: rdKenBurns 14s ease-out forwards;
        }

        /* Cinematic Dark Forest Gradient Overlay */
        .rd-hero-overlay {
          position: absolute;
          inset: 0;
          z-index: 1;
          pointer-events: none;
          background:
            linear-gradient(
              90deg,
              rgba(11, 25, 15, 0.86) 0%,
              rgba(15, 34, 20, 0.68) 50%,
              rgba(24, 38, 22, 0.38) 100%
            ),
            linear-gradient(
              180deg,
              rgba(10, 22, 14, 0.42) 0%,
              rgba(14, 30, 18, 0.22) 55%,
              rgba(10, 22, 14, 0.68) 100%
            );
        }

        /* Warm golden glow accent on the right to echo the scene */
        .rd-hero::after {
          content: '';
          position: absolute;
          right: 14%;
          top: 40%;
          width: 380px;
          height: 380px;
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(235, 162, 68, 0.24) 0%,
            rgba(235, 162, 68, 0.06) 48%,
            transparent 72%
          );
          pointer-events: none;
          z-index: 1;
        }

        .rd-hero-text {
          position: relative;
          z-index: 2;
          max-width: 650px;
        }

        .rd-eyebrow {
          display: inline-block;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #E8B866;
          margin-bottom: 16px;
        }

        .rd-hero h1 {
          margin: 0 0 20px;
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: clamp(44px, 5.2vw, 68px);
          font-weight: 700;
          line-height: 1.06;
          color: #FFFFFF;
          letter-spacing: -0.01em;
          text-shadow: 0 4px 24px rgba(0, 0, 0, 0.35);
        }

        .rd-hero h1 .rd-script-inline {
          font-family: 'Dancing Script', cursive;
          font-style: italic;
          font-weight: 700;
          font-size: 1.12em;
          color: #F4C46E;
          padding-left: 4px;
        }

        .rd-hero-desc {
          margin: 0 0 32px;
          max-width: 490px;
          font-size: 16px;
          line-height: 1.65;
          color: rgba(244, 246, 242, 0.9);
          font-weight: 400;
        }

        .rd-hero-row {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 16px;
        }

        .rd-btn-gold {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 13px 24px;
          border-radius: 999px;
          background: linear-gradient(135deg, #F5CA7B 0%, #E3A857 55%, #D69743 100%);
          color: #161813;
          font-size: 14px;
          font-weight: 700;
          text-decoration: none;
          box-shadow: 0 6px 20px rgba(232, 184, 102, 0.3),
            inset 0 1px 1px rgba(255, 255, 255, 0.45);
          transition: all 0.28s ease;
        }

        .rd-btn-gold:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 26px rgba(232, 184, 102, 0.44);
          background: linear-gradient(135deg, #F9D58E 0%, #E8B161 55%, #DE9E49 100%);
        }

        .rd-btn-ghost {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12.5px 22px;
          border-radius: 999px;
          background: rgba(13, 27, 18, 0.55);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 255, 255, 0.26);
          color: #FFFFFF;
          font-size: 14px;
          font-weight: 600;
          text-decoration: none;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .rd-btn-ghost:hover {
          background: rgba(255, 255, 255, 0.12);
          border-color: rgba(232, 184, 102, 0.6);
          color: #F4C46E;
        }

        .rd-hero-right {
          position: relative;
          z-index: 2;
          align-self: flex-end;
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 14px;
          margin: 0 0 12px 0;
        }

        .rd-hero-tag {
          margin: 0;
          font-family: 'Dancing Script', cursive;
          font-size: clamp(26px, 2.4vw, 34px);
          font-weight: 700;
          color: #E8B058;
          letter-spacing: 0.02em;
          text-shadow: 0 2px 14px rgba(0, 0, 0, 0.55);
          white-space: nowrap;
        }

        /* Subtle Slow-Motion Slide Dots */
        .rd-slide-dots {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .rd-slide-dot {
          width: 22px;
          height: 3px;
          border-radius: 999px;
          border: none;
          padding: 0;
          cursor: pointer;
          background: rgba(255, 255, 255, 0.28);
          transition: all 0.4s ease;
        }

        .rd-slide-dot.is-active {
          width: 38px;
          background: #E8B866;
        }

        /* Video Modal */
        .rd-modal-backdrop {
          position: fixed;
          inset: 0;
          z-index: 2000;
          background: rgba(6, 13, 8, 0.85);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
        }

        .rd-modal-card {
          position: relative;
          width: 100%;
          max-width: 780px;
          background: #102116;
          border: 1px solid rgba(232, 184, 102, 0.3);
          border-radius: 18px;
          padding: 20px;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65);
          color: #FFFFFF;
        }

        .rd-modal-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 14px;
        }

        .rd-modal-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: 24px;
          font-weight: 700;
          color: #F4C46E;
          margin: 0;
        }

        .rd-modal-close {
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.16);
          color: #FFFFFF;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          cursor: pointer;
          font-size: 16px;
        }

        .rd-modal-poster {
          width: 100%;
          aspect-ratio: 16 / 9;
          border-radius: 12px;
          background-image:
            linear-gradient(180deg, rgba(10, 22, 14, 0.25), rgba(10, 22, 14, 0.72)),
            url('${heroSlides[activeIndex]}');
          background-size: cover;
          background-position: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 10px;
          text-align: center;
          padding: 20px;
          box-sizing: border-box;
        }

        @media (max-width: 960px) {
          .rd-hero {
            flex-direction: column;
            align-items: flex-start;
            justify-content: center;
            padding: 130px 28px 72px;
            gap: 32px;
            min-height: 580px;
          }

          .rd-hero-right {
            align-self: flex-start;
            align-items: flex-start;
          }

          .rd-hero-tag {
            white-space: normal;
          }
        }
      `}</style>

      <section id="home" className="rd-hero">
        {/* Slow-Motion Background Image Layers */}
        <div className="rd-hero-slides" aria-hidden="true">
          {heroSlides.map((src, idx) => (
            <div
              key={src}
              className={`rd-hero-slide ${idx === activeIndex ? "is-active" : ""}`}
              style={{ backgroundImage: `url('${src}')` }}
            />
          ))}
        </div>

        {/* Dark Pine Gradient Overlay */}
        <div className="rd-hero-overlay" aria-hidden="true" />

        <div className="rd-hero-text">
          <small className="rd-eyebrow">WELCOME TO RED DEER LOG CABINS</small>
          <h1>
            Find Your Perfect Getaway in{" "}
            <em className="rd-script-inline">Nature</em>
          </h1>
          <p className="rd-hero-desc">
            Cozy cabins. Breathtaking views. Unforgettable memories in the heart
            of Alberta.
          </p>
          <div className="rd-hero-row">
            <a className="rd-btn-gold" href="#cabins">
              Explore Our Cabins →
            </a>
            <button
              type="button"
              className="rd-btn-ghost"
              onClick={() => setVideoOpen(true)}
            >
              ▶ Watch Video
            </button>
          </div>
        </div>

        <div className="rd-hero-right">
          <p className="rd-hero-tag">Relax • Reconnect • Rejuvenate</p>
          <div
            className="rd-slide-dots"
            role="tablist"
            aria-label="Hero slides"
          >
            {heroSlides.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Slide ${idx + 1}`}
                aria-selected={idx === activeIndex}
                className={`rd-slide-dot ${idx === activeIndex ? "is-active" : ""}`}
                onClick={() => setActiveIndex(idx)}
              />
            ))}
          </div>
        </div>
      </section>

      {videoOpen && (
        <div className="rd-modal-backdrop" onClick={() => setVideoOpen(false)}>
          <div className="rd-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="rd-modal-top">
              <h3 className="rd-modal-title">Red Deer Log Cabins — Preview</h3>
              <button
                type="button"
                className="rd-modal-close"
                aria-label="Close preview"
                onClick={() => setVideoOpen(false)}
              >
                ✕
              </button>
            </div>
            <div className="rd-modal-poster">
              <span
                style={{ fontSize: "14px", color: "#F4C46E", fontWeight: 600 }}
              >
                Golden Hour Retreat Preview
              </span>
              <p
                style={{
                  margin: 0,
                  maxWidth: "420px",
                  fontSize: "14px",
                  color: "#F3F5F2",
                }}
              >
                Connect your cabin tour video source here whenever you are ready
                to stream full footage.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
