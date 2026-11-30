import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setDone(true);
    }
  };

  const socials = [
    {
      name: "Facebook",
      href: "#social-facebook",
      svg: (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M13.5 21v-8.2h2.7l.4-3.2h-3.1V7.6c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.4v3.2h2.7V21h3.4z" />
        </svg>
      ),
    },
    {
      name: "Instagram",
      href: "#social-instagram",
      svg: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      ),
    },
    {
      name: "YouTube",
      href: "#social-youtube",
      svg: (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8zM10 15V9l5.2 3-5.2 3z" />
        </svg>
      ),
    },
    {
      name: "Pinterest",
      href: "#social-pinterest",
      svg: (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12.2 3C7.1 3 4.5 6.4 4.5 9.8c0 1.8.9 3.4 2.4 4 .2.1.4 0 .4-.2l.3-1.2c.1-.2 0-.3-.1-.5-.5-.6-.8-1.4-.8-2.3 0-2.7 2.1-5.1 5.4-5.1 2.9 0 4.6 1.8 4.6 4.2 0 3.1-1.4 5.7-3.5 5.7-1.1 0-2-.9-1.7-2.1.3-1.4.9-2.8.9-3.8 0-.9-.5-1.6-1.5-1.6-1.2 0-2.1 1.2-2.1 2.8 0 1 .3 1.7.3 1.7l-1.3 5.5c-.4 1.6-.1 3.6 0 3.8 0 .1.2.2.3.1.1-.2 1.7-2.1 2.2-4l.6-2.4c.4.8 1.6 1.5 2.9 1.5 3.8 0 6.4-3.5 6.4-8.1C20.5 6 17.1 3 12.2 3z" />
        </svg>
      ),
    },
    {
      name: "LinkedIn",
      href: "#social-linkedin",
      svg: (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M6.9 8.5H3.8V20h3.1V8.5zM5.3 3.8a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6zM20.2 13.4c0-3.2-1.7-5.1-4.4-5.1-1.9 0-2.9 1-3.4 1.8V8.5H9.4V20h3.1v-6.1c0-1.6.3-3.1 2.2-3.1 1.9 0 2 1.8 2 3.2V20h3.5v-6.6z" />
        </svg>
      ),
    },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

        .rd-news-section {
          position: relative;
          width: 100%;
          padding: 46px 40px;
          background:
            radial-gradient(circle at 46% 35%, rgba(34, 82, 49, 0.42) 0%, transparent 52%),
            radial-gradient(circle at 86% 25%, rgba(232, 184, 102, 0.1) 0%, transparent 40%),
            linear-gradient(135deg, #09180E 0%, #0E2416 52%, #08150C 100%);
          color: #FFFFFF;
          box-sizing: border-box;
          font-family: 'Plus Jakarta Sans', sans-serif;
          overflow: hidden;
        }

        /* Subtle Top & Bottom Gold Borders */
        .rd-news-section::before,
        .rd-news-section::after {
          content: '';
          position: absolute;
          left: 0;
          width: 100%;
          height: 1px;
          pointer-events: none;
        }

        .rd-news-section::before {
          top: 0;
          background: linear-gradient(90deg, transparent, rgba(232, 184, 102, 0.38), transparent);
        }

        .rd-news-section::after {
          bottom: 0;
          background: linear-gradient(90deg, transparent, rgba(232, 184, 102, 0.24), transparent);
        }

        /* Decorative Right Pine Silhouettes */
        .rd-news-trees {
          position: absolute;
          right: 12px;
          bottom: -4px;
          width: 240px;
          height: 150px;
          color: #6B8F6E;
          opacity: 0.24;
          pointer-events: none;
          z-index: 1;
        }

        .rd-news-grid {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 100%;
          margin: 0 auto;
          display: grid;
          grid-template-columns: minmax(250px, 310px) minmax(320px, 500px) minmax(220px, 280px);
          justify-content: space-between;
          align-items: center;
          gap: 28px;
        }

        /* Left Intro */
        .rd-news-eyebrow-row {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 6px;
        }

        .rd-news-eyebrow {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #E8B866;
        }

        .rd-news-eyebrow-line {
          width: 44px;
          height: 1px;
          background: rgba(232, 184, 102, 0.35);
        }

        .rd-news-intro h2 {
          margin: 0 0 6px;
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: clamp(32px, 3vw, 40px);
          font-weight: 700;
          line-height: 1.06;
          color: #FFFFFF;
        }

        .rd-news-intro p {
          margin: 0;
          font-size: 12.5px;
          line-height: 1.55;
          color: rgba(236, 242, 237, 0.8);
        }

        /* Center Combined Pill Form */
        .rd-news-form {
          display: flex;
          align-items: stretch;
          width: 100%;
          height: 52px;
          border-radius: 999px;
          background: #FCF9F2;
          box-shadow:
            0 14px 30px rgba(0, 0, 0, 0.36),
            inset 0 1px 2px rgba(255, 255, 255, 0.9);
          overflow: hidden;
          border: 1px solid rgba(232, 184, 102, 0.38);
          transition: box-shadow 0.25s ease, border-color 0.25s ease;
        }

        .rd-news-form:focus-within {
          border-color: #F4C46E;
          box-shadow:
            0 16px 34px rgba(0, 0, 0, 0.44),
            0 0 0 3px rgba(232, 184, 102, 0.24);
        }

        .rd-news-input {
          flex: 1;
          min-width: 0;
          border: none;
          outline: none;
          background: transparent;
          padding: 0 22px;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 13.5px;
          font-weight: 500;
          color: #16261B;
        }

        .rd-news-input::placeholder {
          color: #87918A;
        }

        .rd-news-submit {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          padding: 0 24px;
          border: none;
          border-radius: 0 999px 999px 0;
          cursor: pointer;
          background: linear-gradient(135deg, #F7D288 0%, #E7AE58 55%, #D6953D 100%);
          color: #151913;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 13px;
          font-weight: 700;
          white-space: nowrap;
          box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.65);
          transition: filter 0.22s ease, background 0.22s ease;
        }

        .rd-news-submit:hover {
          filter: brightness(1.05);
        }

        .rd-news-submit.is-done {
          background: linear-gradient(135deg, #2B6E43 0%, #1C4F2E 100%);
          color: #F7D288;
        }

        /* Right Social Block */
        .rd-news-social {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .rd-news-social-sub {
          font-size: 12.5px;
          font-weight: 600;
          color: #FFFFFF;
          margin: 2px 0 10px;
        }

        .rd-news-social-row {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .rd-news-social-link {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          border: 1.5px solid rgba(255, 255, 255, 0.68);
          background: rgba(11, 26, 16, 0.55);
          color: #FFFFFF;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          transition: all 0.25s ease;
        }

        .rd-news-social-link:hover {
          background: #E7AE58;
          border-color: #E7AE58;
          color: #141913;
          transform: translateY(-2px);
        }

        .rd-news-social-link svg {
          width: 15px;
          height: 15px;
        }

        @media (max-width: 1120px) {
          .rd-news-grid {
            grid-template-columns: 1fr;
            gap: 22px;
          }

          .rd-news-form {
            max-width: 520px;
          }
        }

        @media (max-width: 600px) {
          .rd-news-section {
            padding: 38px 18px;
          }

          .rd-news-form {
            height: 48px;
          }

          .rd-news-input {
            padding: 0 16px;
            font-size: 13px;
          }

          .rd-news-submit {
            padding: 0 18px;
            font-size: 12.5px;
          }
        }
      `}</style>

      <section className="rd-news-section">
        {/* Decorative Right Pine Forest Silhouettes */}
        <svg
          className="rd-news-trees"
          viewBox="0 0 260 150"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M35 38L16 78h12L10 116h16L6 150h58l-20-34h16L42 78h12L35 38zm62-18L72 68h15L64 112h20L58 150h78l-26-38h20l-23-44h15L97 20zm64 26l-18 38h11l-16 34h15L133 150h56l-19-32h15l-16-34h11l-19-38zm54-34l-24 46h14l-22 44h19l-25 48h76l-25-48h19l-22-44h14L215 12z" />
        </svg>

        <div className="rd-news-grid">
          {/* Left Column */}
          <div className="rd-news-intro">
            <div className="rd-news-eyebrow-row">
              <small className="rd-news-eyebrow">NEWSLETTER</small>
              <span className="rd-news-eyebrow-line" />
            </div>
            <h2>Stay in the Loop</h2>
            <p>Subscribe for updates, special offers and travel tips.</p>
          </div>

          {/* Center Pill Form */}
          <form className="rd-news-form" onSubmit={submit}>
            <input
              type="email"
              required
              className="rd-news-input"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (done) setDone(false);
              }}
            />
            <button
              type="submit"
              className={`rd-news-submit ${done ? "is-done" : ""}`}
            >
              <span>{done ? "Subscribed" : "Subscribe"}</span>
              <span>{done ? "✓" : "→"}</span>
            </button>
          </form>

          {/* Right Social Column */}
          <div className="rd-news-social">
            <small className="rd-news-eyebrow">FOLLOW US</small>
            <span className="rd-news-social-sub">Join Our Community</span>
            <div className="rd-news-social-row">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  aria-label={s.name}
                  title={s.name}
                  className="rd-news-social-link"
                >
                  {s.svg}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
