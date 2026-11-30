import { why } from "../data/content.js";

export default function WhyChoose() {
  const defaultPillars = [
    {
      icon: "🌲",
      title: "Prime Location",
      subtitle: "in Red Deer",
    },
    {
      icon: "💎",
      title: "Modern Amenities",
      subtitle: "with Rustic Charm",
    },
    {
      icon: "🐾",
      title: "Pet-Friendly",
      subtitle: "Cabins",
    },
    {
      icon: "🛡️",
      title: "100% Secure",
      subtitle: "& Private",
    },
    {
      icon: "💚",
      title: "Unforgettable",
      subtitle: "Experiences",
    },
  ];

  const items =
    Array.isArray(why) && why.length > 0
      ? why.map(([icon, title, subtitle], idx) => {
          const fallback = defaultPillars[idx % defaultPillars.length];
          return {
            icon: icon || fallback.icon,
            title: title || fallback.title,
            subtitle: subtitle || fallback.subtitle,
          };
        })
      : defaultPillars;

  const renderWhyIcon = (title, emojiFallback) => {
    const key = (title || "").toLowerCase();
    if (
      key.includes("location") ||
      key.includes("prime") ||
      key.includes("pine")
    ) {
      return (
        <svg viewBox="0 0 44 44" fill="currentColor" aria-hidden="true">
          <path d="M13 8l-5 9h3l-4 8h11l-4-8h3l-5-9zm9-4l-6 11h3.5l-5 10h15l-5-10h3.5L22 4zm9 5l-4.5 8h2.8l-3.6 7h9.6l-3.6-7h2.8L31 9zM12 27h2v11h-2V27zm9 0h2v11h-2V27zm9 0h2v11h-2V27z" />
        </svg>
      );
    }
    if (
      key.includes("amenit") ||
      key.includes("modern") ||
      key.includes("charm")
    ) {
      return (
        <svg viewBox="0 0 44 44" fill="currentColor" aria-hidden="true">
          <path d="M13 13l1.6 3.4L18 18l-3.4 1.6L13 23l-1.6-3.4L8 18l3.4-1.6L13 13zm18-3l1.4 3 3 1.4-3 1.4-1.4 3-1.4-3-3-1.4 3-1.4L31 10zm2 16l1.2 2.5L37 29.7l-2.5 1.2L33.3 33.4l-1.2-2.5L29.6 29.7l2.5-1.2L33.3 26zM15 21h14l5 6-12 13-12-13 5-6zm1.1 2l-3.5 4.2L22 37.1l9.4-9.9L27.9 23H16.1z" />
        </svg>
      );
    }
    if (key.includes("pet")) {
      return (
        <svg viewBox="0 0 44 44" fill="currentColor" aria-hidden="true">
          <ellipse
            cx="12.5"
            cy="15.5"
            rx="3.2"
            ry="4.4"
            transform="rotate(-14 12.5 15.5)"
          />
          <ellipse
            cx="19"
            cy="11.5"
            rx="3"
            ry="4.4"
            transform="rotate(-5 19 11.5)"
          />
          <ellipse
            cx="25.5"
            cy="11.5"
            rx="3"
            ry="4.4"
            transform="rotate(5 25.5 11.5)"
          />
          <ellipse
            cx="31.5"
            cy="15.5"
            rx="3.2"
            ry="4.4"
            transform="rotate(14 31.5 15.5)"
          />
          <path d="M22 18.5c-5.2 0-9.2 4.3-9.2 9.2 0 3.3 2.5 5.8 5.7 5.8 1.4 0 2.5-.5 3.5-1.1 1 .6 2.1 1.1 3.5 1.1 3.2 0 5.7-2.5 5.7-5.8 0-4.9-4-9.2-9.2-9.2z" />
        </svg>
      );
    }
    if (
      key.includes("secure") ||
      key.includes("private") ||
      key.includes("safe")
    ) {
      return (
        <svg
          viewBox="0 0 44 44"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M22 7l11 4.5v9.5c0 7.7-4.8 13.8-11 16.5C15.8 34.8 11 28.7 11 21v-9.5L22 7z" />
          <path
            d="M18.5 22.5l2.5 2.5 4.8-5.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    }
    if (
      key.includes("unforgettable") ||
      key.includes("experience") ||
      key.includes("heart")
    ) {
      return (
        <svg viewBox="0 0 44 44" fill="currentColor" aria-hidden="true">
          <path d="M22 36.5C21.2 36 10 28.4 10 18.2c0-4.4 3.4-7.7 7.6-7.7 2.4 0 3.9 1.1 4.4 2.1.5-1 2-2.1 4.4-2.1 4.2 0 7.6 3.3 7.6 7.7 0 10.2-11.2 17.8-12 18.3z" />
        </svg>
      );
    }
    return <span style={{ fontSize: "26px" }}>{emojiFallback}</span>;
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

        .rd-why-section {
          position: relative;
          width: 100%;
          padding: 72px 28px 76px;
          background:
            linear-gradient(
              90deg,
              #FAF4E8 0%,
              #F6EFE0 48%,
              rgba(245, 238, 224, 0.72) 74%,
              rgba(245, 238, 224, 0.25) 100%
            );
          box-sizing: border-box;
          font-family: 'Plus Jakarta Sans', sans-serif;
          overflow: hidden;
        }

        /* Right-Side Stag & Mountain Meadow Visual Layer */
        .rd-why-stag-bg {
          position: absolute;
          top: 0;
          right: 0;
          width: min(46%, 560px);
          height: 100%;
          z-index: 0;
          pointer-events: none;
          -webkit-mask-image: linear-gradient(
            90deg,
            transparent 0%,
            rgba(0, 0, 0, 0.45) 28%,
            #000000 68%,
            #000000 100%
          );
          mask-image: linear-gradient(
            90deg,
            transparent 0%,
            rgba(0, 0, 0, 0.45) 28%,
            #000000 68%,
            #000000 100%
          );
        }

        .rd-why-stag-bg img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 35%;
          display: block;
          opacity: 0.92;
        }

        .rd-why-layout {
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

        .rd-why-intro {
          padding-right: 4px;
        }

        .rd-why-eyebrow {
          display: inline-block;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #C88A2B;
          margin-bottom: 10px;
        }

        .rd-why-eyebrow strong {
          color: #162B1C;
          font-weight: 700;
        }

        .rd-why-intro h2 {
          margin: 0 0 12px;
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: clamp(36px, 3.3vw, 44px);
          font-weight: 700;
          line-height: 1.04;
          color: #122417;
        }

        .rd-why-intro p {
          margin: 0 0 22px;
          font-size: 13px;
          line-height: 1.62;
          color: #4D5850;
          max-width: 245px;
        }

        .rd-why-btn {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 10.5px 20px;
          border-radius: 999px;
          background: linear-gradient(135deg, #F8D389 0%, #E7AE58 100%);
          color: #151913;
          font-size: 12.5px;
          font-weight: 700;
          text-decoration: none;
          box-shadow: 0 6px 16px rgba(200, 138, 43, 0.24),
            inset 0 1px 1px rgba(255, 255, 255, 0.65);
          transition: all 0.25s ease;
        }

        .rd-why-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 22px rgba(200, 138, 43, 0.34);
        }

        /* 5-Column Divided Pillars Row */
        .rd-whys-row {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          align-items: center;
          padding-right: 12%;
        }

        .rd-why-item {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 8px 14px;
          min-height: 126px;
          transition: transform 0.28s ease;
        }

        .rd-why-item:hover {
          transform: translateY(-3px);
        }

        .rd-why-item:not(:last-child)::after {
          content: '';
          position: absolute;
          top: 12%;
          right: 0;
          width: 1px;
          height: 76%;
          background: rgba(20, 38, 25, 0.14);
        }

        .rd-why-ico {
          width: 40px;
          height: 40px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: #193622;
          margin-bottom: 10px;
          transition: transform 0.28s ease, color 0.28s ease;
        }

        .rd-why-item:hover .rd-why-ico {
          transform: scale(1.08);
          color: #B8791E;
        }

        .rd-why-ico svg {
          width: 36px;
          height: 36px;
        }

        .rd-why-item b {
          font-size: 13px;
          font-weight: 700;
          line-height: 1.25;
          color: #142619;
          margin-bottom: 3px;
        }

        .rd-why-item small {
          font-size: 11.5px;
          font-weight: 500;
          line-height: 1.3;
          color: #6B756E;
        }

        @media (max-width: 1220px) {
          .rd-whys-row {
            padding-right: 0;
          }

          .rd-why-stag-bg {
            width: 38%;
            opacity: 0.45;
          }
        }

        @media (max-width: 1024px) {
          .rd-why-layout {
            grid-template-columns: 1fr;
            gap: 28px;
          }

          .rd-why-intro p {
            max-width: 520px;
          }

          .rd-whys-row {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 16px 8px;
          }
        }

        @media (max-width: 640px) {
          .rd-why-section {
            padding: 58px 18px 64px;
          }

          .rd-whys-row {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .rd-why-item::after {
            display: none;
          }

          .rd-why-stag-bg {
            width: 100%;
            opacity: 0.16;
          }
        }
      `}</style>

      <section id="about" className="rd-why-section">
        {/* Blended Right-Side Stag & Mountain Meadow Artwork */}
        <div className="rd-why-stag-bg" aria-hidden="true">
          <img
            src="https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=1200&q=80"
            alt=""
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        </div>

        <div className="rd-why-layout">
          <div className="rd-why-intro">
            <small className="rd-why-eyebrow">
              WHY CHOOSE <strong>US</strong>
            </small>
            <h2>Your Perfect Escape Awaits</h2>
            <p>
              Discover why Red Deer Log Cabins is the ideal destination for your
              next getaway.
            </p>
            <a className="rd-why-btn" href="#contact">
              <span>Learn More</span>
              <span>→</span>
            </a>
          </div>

          <div className="rd-whys-row">
            {items.map((item, idx) => (
              <div key={item.title || idx} className="rd-why-item">
                <span className="rd-why-ico">
                  {renderWhyIcon(item.title, item.icon)}
                </span>
                <b>{item.title}</b>
                <small>{item.subtitle}</small>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
