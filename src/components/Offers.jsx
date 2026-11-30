import { useState } from "react";

export default function Offers() {
  const [offersOpen, setOffersOpen] = useState(false);

  const seasonalDeals = [
    {
      badge: "MID-WEEK ESCAPE",
      discount: "20% OFF",
      title: "Select Mid-Week Stays",
      desc: "Save 20% on Sunday through Thursday bookings across Standard and Deluxe log cabins.",
      code: "MIDWEEK20",
    },
    {
      badge: "EXTENDED NATURE STAY",
      discount: "3RD NIGHT FREE",
      title: "3-Night Woodland Package",
      desc: "Stay two nights at regular rate and enjoy a third peaceful night surrounded by pines.",
      code: "REDDEER3",
    },
    {
      badge: "FIRESIDE RETREAT",
      discount: "15% OFF",
      title: "Romantic & Family Getaways",
      desc: "Includes complimentary firewood bundle and early check-in when available.",
      code: "FIRESIDE15",
    },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

        .rd-offers-banner {
          position: relative;
          width: 100%;
          min-height: 172px;
          padding: 30px 44px;
          background-color: #0B1B11;
          background-image:
            linear-gradient(
              90deg,
              rgba(7, 18, 11, 0.96) 0%,
              rgba(10, 25, 15, 0.88) 38%,
              rgba(18, 34, 21, 0.42) 66%,
              rgba(15, 26, 17, 0.16) 100%
            ),
            url('https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1800&q=80');
          background-size: cover;
          background-position: right 48%;
          background-repeat: no-repeat;
          color: #FFFFFF;
          box-sizing: border-box;
          font-family: 'Plus Jakarta Sans', sans-serif;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 32px;
          overflow: hidden;
        }

        /* Subtle Top & Bottom Gold Edge Lines */
        .rd-offers-banner::before,
        .rd-offers-banner::after {
          content: '';
          position: absolute;
          left: 0;
          width: 100%;
          height: 1px;
          pointer-events: none;
          z-index: 2;
        }

        .rd-offers-banner::before {
          top: 0;
          background: linear-gradient(90deg, rgba(232, 184, 102, 0.42), rgba(232, 184, 102, 0.12), transparent);
        }

        .rd-offers-banner::after {
          bottom: 0;
          background: linear-gradient(90deg, rgba(232, 184, 102, 0.25), transparent);
        }

        /* Left Block: Gift Emblem + Divider + Heading */
        .rd-offers-left {
          position: relative;
          z-index: 2;
          display: flex;
          align-items: center;
          gap: 24px;
          flex-shrink: 0;
        }

        .rd-offers-gift {
          width: 58px;
          height: 58px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: #EBB55B;
          filter: drop-shadow(0 4px 14px rgba(235, 181, 91, 0.28));
          transition: transform 0.3s ease;
        }

        .rd-offers-banner:hover .rd-offers-gift {
          transform: translateY(-2px) scale(1.04);
        }

        .rd-offers-gift svg {
          width: 54px;
          height: 54px;
        }

        .rd-offers-vdivider {
          width: 1px;
          height: 76px;
          background: linear-gradient(
            180deg,
            transparent 0%,
            rgba(232, 184, 102, 0.48) 50%,
            transparent 100%
          );
          flex-shrink: 0;
        }

        .rd-offers-heading-wrap {
          display: flex;
          flex-direction: column;
        }

        .rd-offers-eyebrow {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #E8B866;
          margin-bottom: 6px;
        }

        .rd-offers-heading-wrap h2 {
          margin: 0 0 6px;
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: clamp(32px, 3vw, 42px);
          font-weight: 700;
          line-height: 1.05;
          color: #FFFFFF;
          text-shadow: 0 2px 14px rgba(0, 0, 0, 0.45);
        }

        .rd-offers-heading-wrap p {
          margin: 0;
          font-size: 13px;
          line-height: 1.5;
          color: rgba(238, 243, 239, 0.82);
        }

        /* Right Block: Promo Callout + Gold CTA Pill */
        .rd-offers-deal {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 12px;
          margin-right: clamp(20px, 14vw, 220px);
        }

        .rd-offers-promo-text {
          margin: 0;
          font-size: 14px;
          line-height: 1.4;
          color: rgba(255, 255, 255, 0.92);
          text-shadow: 0 2px 12px rgba(0, 0, 0, 0.72);
          background: rgba(9, 20, 13, 0.42);
          backdrop-filter: blur(6px);
          -webkit-backdrop-filter: blur(6px);
          padding: 6px 14px;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.12);
        }

        .rd-offers-promo-text b {
          color: #F7CE7E;
          font-weight: 700;
          letter-spacing: 0.02em;
        }

        .rd-offers-cta {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 11px 24px;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.45);
          cursor: pointer;
          background: linear-gradient(135deg, #F8D48B 0%, #E7AE58 55%, #D7963E 100%);
          color: #161813;
          font-size: 13px;
          font-weight: 700;
          text-decoration: none;
          box-shadow:
            0 8px 22px rgba(0, 0, 0, 0.35),
            inset 0 1px 1px rgba(255, 255, 255, 0.7);
          transition: all 0.28s ease;
        }

        .rd-offers-cta:hover {
          transform: translateY(-2px);
          box-shadow:
            0 12px 28px rgba(231, 174, 88, 0.45),
            inset 0 1px 1px rgba(255, 255, 255, 0.85);
        }

        /* Offers Modal */
        .rd-offers-modal-backdrop {
          position: fixed;
          inset: 0;
          z-index: 2500;
          background: rgba(6, 14, 9, 0.84);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          box-sizing: border-box;
        }

        .rd-offers-modal {
          position: relative;
          width: 100%;
          max-width: 760px;
          background: linear-gradient(160deg, #122719 0%, #0A170E 100%);
          border: 1px solid rgba(232, 184, 102, 0.38);
          border-radius: 22px;
          padding: 26px 28px 28px;
          box-shadow: 0 28px 70px rgba(0, 0, 0, 0.68);
          color: #FFFFFF;
        }

        .rd-offers-modal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 18px;
        }

        .rd-offers-modal-title {
          margin: 0;
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 30px;
          font-weight: 700;
          color: #F6CE82;
        }

        .rd-offers-modal-close {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: 1px solid rgba(244, 196, 110, 0.35);
          background: rgba(255, 255, 255, 0.06);
          color: #F6CE82;
          font-size: 16px;
          cursor: pointer;
          transition: all 0.22s ease;
        }

        .rd-offers-modal-close:hover {
          background: #E3A857;
          color: #151913;
        }

        .rd-offers-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
        }

        .rd-offer-card {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(232, 184, 102, 0.22);
          border-radius: 16px;
          padding: 18px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 12px;
        }

        .rd-offer-badge {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.14em;
          color: #E8B866;
        }

        .rd-offer-discount {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 26px;
          font-weight: 700;
          color: #FFFFFF;
          line-height: 1.1;
        }

        .rd-offer-code {
          display: inline-block;
          padding: 4px 10px;
          border-radius: 6px;
          background: rgba(232, 184, 102, 0.14);
          border: 1px dashed rgba(232, 184, 102, 0.45);
          color: #F7CE7E;
          font-size: 11.5px;
          font-weight: 700;
          letter-spacing: 0.08em;
          align-self: flex-start;
        }

        @media (max-width: 1160px) {
          .rd-offers-banner {
            flex-direction: column;
            align-items: flex-start;
            padding: 32px 28px;
            background-position: center;
          }

          .rd-offers-deal {
            align-items: flex-start;
            text-align: left;
            margin-right: 0;
          }
        }

        @media (max-width: 760px) {
          .rd-offers-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 600px) {
          .rd-offers-banner {
            padding: 28px 20px;
          }

          .rd-offers-left {
            gap: 16px;
          }

          .rd-offers-vdivider {
            height: 60px;
          }
        }
      `}</style>

      <section id="offers" className="rd-offers-banner">
        <div className="rd-offers-left">
          <span className="rd-offers-gift" aria-hidden="true">
            <svg viewBox="0 0 64 64" fill="currentColor">
              <path d="M46.5 19.5c2.8 0 5-2.2 5-5s-2.2-5-5-5c-3.7 0-6.6 3.5-8.2 7.5-1.6-4-4.5-7.5-8.2-7.5-2.8 0-5 2.2-5 5s2.2 5 5 5H13c-1.7 0-3 1.3-3 3v6c0 1.1.9 2 2 2h1.5V52c0 2.2 1.8 4 4 4h27c2.2 0 4-1.8 4-4V31.5H52c1.1 0 2-.9 2-2v-6c0-1.7-1.3-3-3-3h-4.5zm0-7c1.1 0 2 .9 2 2s-.9 2-2 2h-6.2c1.3-2.9 3.6-5 6.2-5zm-16.4 5c-1.1 0-2-.9-2-2s.9-2 2-2c2.6 0 4.9 2.1 6.2 5h-6.2zM13 22.5h17v6H13v-6zm2.5 9H30V53H18.5c-.6 0-1-.4-1-1V31.5zM34 53V31.5h14.5V52c0 .6-.4 1-1 1H34zm17-24.5H34v-6h17v6z" />
            </svg>
          </span>

          <span className="rd-offers-vdivider" aria-hidden="true" />

          <div className="rd-offers-heading-wrap">
            <small className="rd-offers-eyebrow">SPECIAL OFFERS</small>
            <h2>Plan Your Getaway &amp; Save</h2>
            <p>Take advantage of our seasonal deals and special packages.</p>
          </div>
        </div>

        <div className="rd-offers-deal">
          <p className="rd-offers-promo-text">
            <b>20% OFF</b> on Select Mid-Week Stays
          </p>
          <button
            type="button"
            className="rd-offers-cta"
            onClick={() => setOffersOpen(true)}
          >
            <span>View Offers</span>
            <span>→</span>
          </button>
        </div>
      </section>

      {offersOpen && (
        <div
          className="rd-offers-modal-backdrop"
          onClick={() => setOffersOpen(false)}
        >
          <div className="rd-offers-modal" onClick={(e) => e.stopPropagation()}>
            <div className="rd-offers-modal-header">
              <div>
                <small className="rd-offers-eyebrow">SEASONAL PACKAGES</small>
                <h3 className="rd-offers-modal-title">Special Cabin Offers</h3>
              </div>
              <button
                type="button"
                className="rd-offers-modal-close"
                aria-label="Close special offers"
                onClick={() => setOffersOpen(false)}
              >
                ✕
              </button>
            </div>

            <div className="rd-offers-grid">
              {seasonalDeals.map((deal) => (
                <div key={deal.code} className="rd-offer-card">
                  <div>
                    <span className="rd-offer-badge">{deal.badge}</span>
                    <div className="rd-offer-discount">{deal.discount}</div>
                    <div
                      style={{
                        fontWeight: 700,
                        fontSize: "14px",
                        margin: "4px 0 6px",
                        color: "#FFFFFF",
                      }}
                    >
                      {deal.title}
                    </div>
                    <p
                      style={{
                        margin: 0,
                        fontSize: "12.5px",
                        lineHeight: 1.55,
                        color: "rgba(238, 243, 239, 0.78)",
                      }}
                    >
                      {deal.desc}
                    </p>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "8px",
                    }}
                  >
                    <span className="rd-offer-code">{deal.code}</span>
                    <a
                      href="#contact"
                      onClick={() => setOffersOpen(false)}
                      style={{
                        color: "#F7CE7E",
                        fontSize: "12.5px",
                        fontWeight: 700,
                        textDecoration: "none",
                      }}
                    >
                      Claim →
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
