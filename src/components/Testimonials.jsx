import { useState } from "react";
import { reviews } from "../data/content.js";

export default function Testimonials() {
  const [paused, setPaused] = useState(false);
  const [nudge, setNudge] = useState(0);

  const defaultReviews = [
    {
      name: "Sarah Mitchell",
      city: "Calgary, AB",
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=240&q=80",
      text: "An amazing getaway! The cabin was perfect, and the views were breathtaking.",
      rating: 5,
    },
    {
      name: "James Carter",
      city: "Edmonton, AB",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=240&q=80",
      text: "Peaceful, comfortable, and surrounded by nature. We'll be back!",
      rating: 5,
    },
    {
      name: "Emily Davis",
      city: "Red Deer, AB",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=240&q=80",
      text: "A true home in the wilderness. Highly recommend!",
      rating: 5,
    },
    {
      name: "Liam MacLeod",
      city: "Banff, AB",
      avatar:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=240&q=80",
      text: "Crisp pine air, cozy evenings, and unforgettable valley views.",
      rating: 5,
    },
  ];

  const reviewList =
    Array.isArray(reviews) && reviews.length > 0
      ? reviews.map((r, idx) => {
          const fallback = defaultReviews[idx % defaultReviews.length];
          return {
            name: r.name || fallback.name,
            city: r.city || fallback.city,
            avatar: r.avatar || fallback.avatar,
            text: r.text || fallback.text,
            rating: r.rating || 5,
          };
        })
      : defaultReviews;

  // Duplicate cards so the slow-motion horizontal drift loops seamlessly
  const trackItems = [...reviewList, ...reviewList];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,500;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

        @keyframes rdTestiSlowMotion {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }

        .rd-testi-section {
          position: relative;
          width: 100%;
          padding: 76px 36px;
          background-color: #0D1E13;
          background-image:
            linear-gradient(
              90deg,
              rgba(8, 20, 12, 0.88) 0%,
              rgba(13, 30, 19, 0.64) 45%,
              rgba(11, 24, 15, 0.56) 100%
            ),
            url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=80');
          background-size: cover;
          background-position: center;
          color: #FFFFFF;
          box-sizing: border-box;
          font-family: 'Plus Jakarta Sans', sans-serif;
          overflow: hidden;
        }

        .rd-testi-split {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 100%;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 270px minmax(0, 1fr);
          gap: 28px;
          align-items: center;
        }

        .rd-testi-intro {
          padding-right: 4px;
        }

        .rd-testi-eyebrow-row {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 12px;
        }

        .rd-testi-eyebrow {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #E8B866;
        }

        .rd-testi-eyebrow-line {
          width: 34px;
          height: 1px;
          background: rgba(232, 184, 102, 0.55);
        }

        .rd-testi-intro h2 {
          margin: 0 0 12px;
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: clamp(36px, 3.5vw, 46px);
          font-weight: 700;
          line-height: 1.06;
          color: #FFFFFF;
        }

        .rd-testi-intro p {
          margin: 0 0 24px;
          font-size: 13.5px;
          line-height: 1.62;
          color: rgba(242, 246, 243, 0.85);
          max-width: 255px;
        }

        .rd-testi-btn {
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
          box-shadow: 0 8px 20px rgba(212, 148, 62, 0.28),
            inset 0 1px 1px rgba(255, 255, 255, 0.55);
          transition: all 0.28s ease;
        }

        .rd-testi-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 26px rgba(212, 148, 62, 0.42);
        }

        /* Slow-Motion Slider Wrapper */
        .rd-testi-stage {
          position: relative;
          width: 100%;
          overflow: hidden;
          padding: 8px 0;
        }

        .rd-testi-track {
          display: flex;
          gap: 20px;
          width: max-content;
          animation: rdTestiSlowMotion 48s linear infinite;
          will-change: transform;
        }

        .rd-testi-track.is-paused {
          animation-play-state: paused;
        }

        /* Warm Cream Guest Card Matching Screenshot */
        .rd-guest-card {
          width: 390px;
          min-height: 176px;
          flex-shrink: 0;
          background: linear-gradient(180deg, #F8F1E4 0%, #F2E8D6 100%);
          color: #1B291E;
          border-radius: 22px;
          padding: 22px 24px;
          box-sizing: border-box;
          border: 1px solid rgba(255, 255, 255, 0.55);
          box-shadow: 0 18px 36px rgba(4, 12, 7, 0.42);
          display: flex;
          align-items: center;
          gap: 18px;
          transition: transform 0.35s ease, box-shadow 0.35s ease;
        }

        .rd-guest-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 24px 44px rgba(4, 12, 7, 0.54);
        }

        .rd-guest-avatar-wrap {
          width: 68px;
          height: 68px;
          border-radius: 50%;
          flex-shrink: 0;
          overflow: hidden;
          border: 2px solid #D9A44B;
          background: #DFD5C3;
          box-shadow: 0 6px 14px rgba(27, 41, 30, 0.16);
        }

        .rd-guest-avatar-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center top;
          display: block;
        }

        .rd-guest-body {
          display: flex;
          flex-direction: column;
          gap: 6px;
          min-width: 0;
        }

        .rd-guest-quote {
          margin: 0 0 4px;
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-style: italic;
          font-size: 20px;
          font-weight: 600;
          line-height: 1.24;
          color: #1A281D;
        }

        .rd-guest-name {
          font-size: 13.5px;
          font-weight: 700;
          color: #142217;
          line-height: 1.25;
        }

        .rd-guest-city {
          font-size: 12px;
          font-weight: 500;
          color: #6B736C;
          line-height: 1.2;
        }

        .rd-guest-stars {
          margin-top: 2px;
          color: #E8A528;
          font-size: 13px;
          letter-spacing: 2px;
          line-height: 1;
        }

        /* Subtle Side & Play Controls */
        .rd-testi-controls {
          position: relative;
          z-index: 3;
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 10px;
          margin-top: 12px;
        }

        .rd-testi-ctrl-btn {
          height: 32px;
          padding: 0 12px;
          border-radius: 999px;
          border: 1px solid rgba(232, 184, 102, 0.35);
          background: rgba(11, 24, 15, 0.78);
          backdrop-filter: blur(6px);
          color: #F4C46E;
          font-size: 11.5px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.22s ease;
        }

        .rd-testi-ctrl-btn:hover {
          background: #E3A857;
          color: #151913;
        }

        @media (prefers-reduced-motion: reduce) {
          .rd-testi-track {
            animation: none;
            flex-wrap: wrap;
            width: 100%;
          }
          .rd-guest-card {
            width: calc(50% - 10px);
          }
        }

        @media (max-width: 1120px) {
          .rd-testi-split {
            grid-template-columns: 1fr;
            gap: 24px;
          }

          .rd-testi-intro p {
            max-width: 540px;
          }
        }

        @media (max-width: 640px) {
          .rd-testi-section {
            padding: 58px 18px 64px;
          }

          .rd-guest-card {
            width: 315px;
            min-height: 164px;
            padding: 18px;
            gap: 14px;
          }

          .rd-guest-avatar-wrap {
            width: 56px;
            height: 56px;
          }

          .rd-guest-quote {
            font-size: 18px;
          }
        }
      `}</style>

      <section id="reviews" className="rd-testi-section">
        <div className="rd-testi-split">
          <div className="rd-testi-intro">
            <div className="rd-testi-eyebrow-row">
              <small className="rd-testi-eyebrow">TESTIMONIALS</small>
              <span className="rd-testi-eyebrow-line" />
            </div>
            <h2>Happy Guests</h2>
            <p>
              Hear from our valued guests who experienced the magic of Red Deer.
            </p>
            <a className="rd-testi-btn" href="#contact">
              <span>Read More Reviews</span>
              <span>→</span>
            </a>
          </div>

          <div>
            <div
              className="rd-testi-stage"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              <div
                className={`rd-testi-track ${paused ? "is-paused" : ""}`}
                style={{
                  marginLeft: nudge ? `${-nudge * 40}px` : "0px",
                  transition: "margin-left 0.4s ease",
                }}
              >
                {trackItems.map((r, idx) => (
                  <article key={`${r.name}-${idx}`} className="rd-guest-card">
                    <div className="rd-guest-avatar-wrap">
                      <img
                        src={r.avatar}
                        alt={r.name}
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    </div>

                    <div className="rd-guest-body">
                      <p className="rd-guest-quote">“{r.text}”</p>
                      <span className="rd-guest-name">{r.name}</span>
                      <span className="rd-guest-city">{r.city}</span>
                      <div
                        className="rd-guest-stars"
                        aria-label={`${r.rating || 5} out of 5 stars`}
                      >
                        {"★".repeat(r.rating || 5)}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="rd-testi-controls">
              <button
                type="button"
                className="rd-testi-ctrl-btn"
                onClick={() => setNudge((n) => Math.max(0, n - 1))}
              >
                ‹ Prev
              </button>
              <button
                type="button"
                className="rd-testi-ctrl-btn"
                onClick={() => setPaused((p) => !p)}
              >
                {paused ? "▶ Slow Motion" : "❚❚ Pause"}
              </button>
              <button
                type="button"
                className="rd-testi-ctrl-btn"
                onClick={() => setNudge((n) => (n + 1) % reviewList.length)}
              >
                Next ›
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
