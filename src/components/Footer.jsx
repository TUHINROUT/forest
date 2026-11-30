import { useState } from "react";

export default function Footer() {
  const links = [
    "Home",
    "Cabins",
    "Campground",
    "Activities",
    "Our Story",
    "Gallery",
    "Blog",
    "Contact",
  ];

  const photoStream = [
    {
      alt: "Red Deer log cabin exterior",
      src: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=500&q=80",
    },
    {
      alt: "Evergreen forest trail",
      src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=500&q=80",
    },
    {
      alt: "Golden sunset over water",
      src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=500&q=80",
    },
    {
      alt: "Mountain ridge in Alberta",
      src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=500&q=80",
    },
    {
      alt: "Evening campfire glow",
      src: "https://images.unsplash.com/photo-1475738972911-5b44ce984c42?auto=format&fit=crop&w=500&q=80",
    },
    {
      alt: "Morning mist across pines",
      src: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=500&q=80",
    },
  ];

  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700&family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

        .rd-footer {
          position: relative;
          width: 100%;
          padding: 76px 40px 28px;
          background-color: #08150C;
          background-image:
            linear-gradient(
              180deg,
              rgba(7, 18, 11, 0.93) 0%,
              rgba(10, 25, 15, 0.89) 48%,
              rgba(6, 14, 9, 0.97) 100%
            ),
            radial-gradient(
              circle at 82% 22%,
              rgba(232, 184, 102, 0.14) 0%,
              transparent 42%
            ),
            url('https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1800&q=80');
          background-size: cover;
          background-position: center bottom;
          background-repeat: no-repeat;
          color: #FFFFFF;
          box-sizing: border-box;
          font-family: 'Plus Jakarta Sans', sans-serif;
          overflow: hidden;
        }

        /* Top Gold Accent Line */
        .rd-footer::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 1.5px;
          background: linear-gradient(
            90deg,
            transparent 0%,
            rgba(232, 184, 102, 0.55) 50%,
            transparent 100%
          );
          pointer-events: none;
        }

        .rd-footer-inner {
          position: relative;
          z-index: 2;
          max-width: 1440px;
          margin: 0 auto;
        }

        .rd-fgrid {
          display: grid;
          grid-template-columns:
            minmax(185px, 1.15fr)
            minmax(160px, 1.05fr)
            minmax(195px, 1.2fr)
            minmax(190px, 1.15fr)
            minmax(185px, 1.15fr)
            minmax(205px, 1.25fr);
          gap: 28px;
          align-items: start;
          padding-bottom: 48px;
          border-bottom: 1px solid rgba(232, 184, 102, 0.16);
        }

        /* Brand Column */
        .rd-fbrand {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 12px;
        }

        .rd-flogo {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 10px;
          text-decoration: none;
        }

        .rd-flogo-svg {
          width: 54px;
          height: 54px;
          filter: drop-shadow(0 4px 12px rgba(232, 184, 102, 0.28));
        }

        .rd-flogo-title {
          font-family: 'Cinzel', serif;
          font-size: 20px;
          font-weight: 700;
          letter-spacing: 0.08em;
          line-height: 1.1;
          color: #FFFFFF;
        }

        .rd-flogo-sub {
          display: block;
          font-family: 'Cinzel', serif;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.18em;
          color: #E8B866;
          margin-top: 3px;
        }

        .rd-ftagline {
          font-size: 12px;
          font-weight: 500;
          letter-spacing: 0.06em;
          color: rgba(236, 242, 237, 0.75);
        }

        /* Column Headings */
        .rd-fcol h4 {
          margin: 0 0 16px;
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 22px;
          font-weight: 700;
          color: #F6CE82;
          letter-spacing: 0.01em;
          position: relative;
          padding-bottom: 8px;
        }

        .rd-fcol h4::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: 0;
          width: 28px;
          height: 1.5px;
          background: rgba(232, 184, 102, 0.55);
          border-radius: 2px;
        }

        /* Quick Links Two-Column List */
        .rd-flinks {
          list-style: none;
          margin: 0;
          padding: 0;
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 10px 14px;
        }

        .rd-flinks a {
          color: rgba(238, 243, 239, 0.84);
          text-decoration: none;
          font-size: 13px;
          font-weight: 500;
          transition: color 0.22s ease, transform 0.22s ease;
          display: inline-block;
        }

        .rd-flinks a:hover {
          color: #F6CE82;
          transform: translateX(3px);
        }

        /* Contact Details */
        .rd-fcontact-item {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          margin: 0 0 12px;
          font-size: 13px;
          line-height: 1.5;
          color: rgba(238, 243, 239, 0.85);
        }

        .rd-fcontact-ico {
          color: #E8B866;
          flex-shrink: 0;
          margin-top: 1px;
        }

        /* Location Card */
        .rd-fmap {
          position: relative;
          width: 100%;
          height: 98px;
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid rgba(232, 184, 102, 0.28);
          margin-bottom: 12px;
          background:
            linear-gradient(135deg, rgba(16, 40, 24, 0.85), rgba(9, 22, 14, 0.92)),
            url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=600&q=75');
          background-size: cover;
          background-position: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 4px;
          text-align: center;
          padding: 8px;
          box-sizing: border-box;
        }

        .rd-fmap strong {
          font-size: 12.5px;
          color: #FFFFFF;
          font-weight: 700;
        }

        .rd-fmap span {
          font-size: 11px;
          color: #F6CE82;
        }

        .rd-foutline-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 8px 16px;
          border-radius: 999px;
          border: 1px solid rgba(232, 184, 102, 0.5);
          background: rgba(14, 31, 20, 0.65);
          color: #F6CE82;
          font-size: 12px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.24s ease;
        }

        .rd-foutline-btn:hover {
          background: rgba(232, 184, 102, 0.18);
          border-color: #F6CE82;
          color: #FFFFFF;
        }

        /* Photo Stream 3x2 Grid */
        .rd-fphotos {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 7px;
        }

        .rd-fphoto-tile {
          position: relative;
          aspect-ratio: 1 / 1;
          border-radius: 8px;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.14);
          background: #142B1C;
        }

        .rd-fphoto-tile img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.45s ease;
        }

        .rd-fphoto-tile:hover img {
          transform: scale(1.1);
        }

        /* Get in Touch / Subscribe Form */
        .rd-fform {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .rd-fform-desc {
          margin: 0 0 2px;
          font-size: 12px;
          line-height: 1.5;
          color: rgba(236, 242, 237, 0.76);
        }

        .rd-finput {
          width: 100%;
          height: 40px;
          padding: 0 14px;
          border-radius: 10px;
          border: 1px solid rgba(232, 184, 102, 0.32);
          background: rgba(252, 249, 242, 0.96);
          color: #142619;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 12.5px;
          outline: none;
          box-sizing: border-box;
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }

        .rd-finput:focus {
          border-color: #F6CE82;
          box-shadow: 0 0 0 3px rgba(232, 184, 102, 0.22);
        }

        .rd-fgold-btn {
          width: 100%;
          height: 40px;
          border: none;
          border-radius: 999px;
          cursor: pointer;
          background: linear-gradient(135deg, #F7D288 0%, #E7AE58 55%, #D6953D 100%);
          color: #151913;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 12.5px;
          font-weight: 700;
          box-shadow: 0 6px 18px rgba(214, 149, 61, 0.28);
          transition: transform 0.22s ease, box-shadow 0.22s ease;
        }

        .rd-fgold-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 10px 22px rgba(214, 149, 61, 0.4);
        }

        .rd-fgold-btn.is-done {
          background: linear-gradient(135deg, #2A6E42 0%, #1C4F2E 100%);
          color: #F7D288;
        }

        /* Bottom Legal Bar */
        .rd-flegal {
          padding-top: 22px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 14px;
          font-size: 12px;
          color: rgba(232, 238, 234, 0.7);
        }

        .rd-flegal-links {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
        }

        .rd-flegal-links a {
          color: rgba(232, 238, 234, 0.75);
          text-decoration: none;
          transition: color 0.2s ease;
        }

        .rd-flegal-links a:hover {
          color: #F6CE82;
        }

        .rd-ftop-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 14px;
          border-radius: 999px;
          border: 1px solid rgba(232, 184, 102, 0.35);
          background: rgba(16, 36, 23, 0.72);
          color: #F6CE82;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.22s ease;
        }

        .rd-ftop-link:hover {
          background: #E7AE58;
          color: #151913;
        }

        @media (max-width: 1280px) {
          .rd-fgrid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }

        @media (max-width: 780px) {
          .rd-footer {
            padding: 58px 20px 24px;
          }

          .rd-fgrid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 24px;
          }
        }

        @media (max-width: 520px) {
          .rd-fgrid {
            grid-template-columns: 1fr;
          }

          .rd-flegal {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>

      <footer id="contact" className="rd-footer">
        <div className="rd-footer-inner">
          <div className="rd-fgrid">
            {/* 1. Brand */}
            <div className="rd-fbrand">
              <a className="rd-flogo" href="#home">
                <svg
                  className="rd-flogo-svg"
                  viewBox="0 0 64 64"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient
                      id="rdFooterGold"
                      x1="8"
                      y1="6"
                      x2="56"
                      y2="58"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#F9DF9E" />
                      <stop offset="55%" stopColor="#E6B25E" />
                      <stop offset="100%" stopColor="#C98E3A" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M26 36C21 31 15 24 16 12M19 25C14 23 11 19 11 14M22 30C17 29 12 27 10 23M16 18C18 14 20 11 22 8"
                    stroke="url(#rdFooterGold)"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M38 36C43 31 49 24 48 12M45 25C50 23 53 19 53 14M42 30C47 29 52 27 54 23M48 18C46 14 44 11 42 8"
                    stroke="url(#rdFooterGold)"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M24 38C18 36 14 39 14 43C18 44 22 43 25 41"
                    fill="url(#rdFooterGold)"
                  />
                  <path
                    d="M40 38C46 36 50 39 50 43C46 44 42 43 39 41"
                    fill="url(#rdFooterGold)"
                  />
                  <path
                    d="M25 36L32 34L39 36L37 49L32 55L27 49L25 36Z"
                    fill="url(#rdFooterGold)"
                  />
                  <circle cx="32" cy="52" r="2" fill="#0B1B11" />
                </svg>
                <span className="rd-flogo-title">
                  RED DEER
                  <span className="rd-flogo-sub">LOG CABINS</span>
                </span>
              </a>
              <small className="rd-ftagline">Explore • Relax • Reconnect</small>
            </div>

            {/* 2. Quick Links */}
            <div className="rd-fcol">
              <h4>Quick Links</h4>
              <ul className="rd-flinks">
                {links.map((l) => (
                  <li key={l}>
                    <a href={`#${l.toLowerCase().replace(/\s+/g, "-")}`}>{l}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* 3. Contact Us */}
            <div className="rd-fcol">
              <h4>Contact Us</h4>
              <p className="rd-fcontact-item">
                <span className="rd-fcontact-ico">📞</span>
                <span>+1 (403) 343-1234</span>
              </p>
              <p className="rd-fcontact-item">
                <span className="rd-fcontact-ico">✉️</span>
                <span>stay@reddeercabin.ca</span>
              </p>
              <p className="rd-fcontact-item">
                <span className="rd-fcontact-ico">📍</span>
                <span>Red Deer, Alberta, Canada</span>
              </p>
            </div>

            {/* 4. Our Location */}
            <div className="rd-fcol">
              <h4>Our Location</h4>
              <div className="rd-fmap">
                <strong>Red Deer Valley</strong>
                <span>Central Alberta, Canada</span>
              </div>
              <a
                className="rd-foutline-btn"
                href="https://maps.google.com/?q=Red+Deer,Alberta,Canada"
                target="_blank"
                rel="noreferrer"
              >
                <span>Get Directions</span>
                <span>→</span>
              </a>
            </div>

            {/* 5. Photo Stream */}
            <div className="rd-fcol">
              <h4>Photo Stream</h4>
              <div className="rd-fphotos">
                {photoStream.map((p) => (
                  <a
                    key={p.alt}
                    href="#gallery"
                    className="rd-fphoto-tile"
                    title={p.alt}
                  >
                    <img
                      src={p.src}
                      alt={p.alt}
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  </a>
                ))}
              </div>
            </div>

            {/* 6. Get in Touch */}
            <div className="rd-fcol">
              <h4>Get in Touch</h4>
              <form className="rd-fform" onSubmit={handleSubscribe}>
                <p className="rd-fform-desc">
                  Receive cabin availability and seasonal getaway notes.
                </p>
                <input
                  type="email"
                  required
                  className="rd-finput"
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (subscribed) setSubscribed(false);
                  }}
                />
                <button
                  type="submit"
                  className={`rd-fgold-btn ${subscribed ? "is-done" : ""}`}
                >
                  {subscribed ? "Subscribed ✓" : "Subscribe"}
                </button>
              </form>
            </div>
          </div>

          {/* Bottom Legal Bar */}
          <div className="rd-flegal">
            <span>© 2025 Red Deer Log Cabins. All Rights Reserved.</span>
            <div className="rd-flegal-links">
              <a href="#privacy">Privacy Policy</a>
              <span>|</span>
              <a href="#terms">Terms &amp; Conditions</a>
              <span>|</span>
              <a href="#sitemap">Sitemap</a>
            </div>
            <a href="#home" className="rd-ftop-link">
              Back to Top ↑
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
