// import { useState } from 'react'
// import { navLinks } from '../data/content.js'
// export default function Navbar() {
//   const [open, setOpen] = useState(false)
//   return (
//     <header className="nav">
//       <a className="logo" href="#home">🦌 <span>RED DEER<br/>LOG CABINS</span></a>
//       <button className="burger" aria-label="Menu" onClick={() => setOpen(!open)}>☰</button>
//       <nav className={open ? 'open' : ''}>
//         {navLinks.map((l, i) => <a key={l} href={`#${l.toLowerCase()}`} className={i === 0 ? 'active' : ''}>{l}</a>)}
//       </nav>
//       <a className="btn btn-gold" href="#contact">📅 Book Your Stay</a>
//     </header>)
// }
import { useState, useEffect } from "react";
import { navLinks } from "../data/content.js";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Links that show a dropdown chevron as seen in the mockup
  const dropdownItems = [
    "Cabins",
    "Campground",
    "Explore Nature",
    "Activities",
    "Our Story",
    "Gallery",
    "Blog",
  ];

  // Fallback menu items matching the image if navLinks from content.js has fewer items
  const defaultLinks = [
    "Home",
    "Cabins",
    "Campground",
    "Explore Nature",
    "Activities",
    "Our Story",
    "Gallery",
    "Blog",
    "FAQ",
    "Contact",
  ];

  const menuItems = navLinks && navLinks.length > 0 ? navLinks : defaultLinks;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

        .rd-header {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 48px;
          background: ${
            scrolled
              ? "rgba(13, 27, 18, 0.92)"
              : "linear-gradient(180deg, rgba(10, 22, 14, 0.94) 0%, rgba(15, 32, 20, 0.72) 100%)"
          };
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(232, 184, 102, 0.12);
          transition: all 0.35s ease;
          box-sizing: border-box;
          font-family: 'Plus Jakarta Sans', sans-serif;
        }

        /* Logo Styling */
        .rd-logo {
          display: flex;
          align-items: center;
          gap: 14px;
          text-decoration: none;
          flex-shrink: 0;
        }

        .rd-logo-icon {
          width: 48px;
          height: 48px;
          filter: drop-shadow(0 2px 8px rgba(232, 184, 102, 0.25));
          transition: transform 0.3s ease;
        }

        .rd-logo:hover .rd-logo-icon {
          transform: scale(1.04);
        }

        .rd-logo-text {
          display: flex;
          flex-direction: column;
          line-height: 1.05;
        }

        .rd-logo-title {
          font-family: 'Cinzel', serif;
          font-size: 21px;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: #FFFFFF;
        }

        .rd-logo-sub {
          font-family: 'Cinzel', serif;
          font-size: 13.5px;
          font-weight: 600;
          letter-spacing: 0.18em;
          color: #E8E6DF;
          margin-top: 2px;
        }

        /* Navigation Links */
        .rd-nav {
          display: flex;
          align-items: center;
          gap: 22px;
        }

        .rd-nav-link {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 5px;
          color: rgba(255, 255, 255, 0.88);
          text-decoration: none;
          font-size: 14px;
          font-weight: 500;
          letter-spacing: 0.01em;
          padding: 8px 0;
          transition: color 0.25s ease;
          white-space: nowrap;
        }

        .rd-nav-link:hover {
          color: #F3C677;
        }

        .rd-nav-link.active {
          color: #E8B866;
          font-weight: 600;
        }

        .rd-nav-link.active::after {
          content: '';
          position: absolute;
          bottom: 2px;
          left: 0;
          width: 100%;
          height: 2px;
          background: linear-gradient(90deg, #E8B866, #F7D794);
          border-radius: 2px;
        }

        .rd-chevron {
          width: 12px;
          height: 12px;
          opacity: 0.75;
          transition: transform 0.25s ease;
        }

        .rd-nav-link:hover .rd-chevron {
          transform: translateY(2px);
          opacity: 1;
        }

        /* Right Action Area */
        .rd-actions {
          display: flex;
          align-items: center;
          gap: 18px;
          flex-shrink: 0;
        }

        .rd-explore-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          color: #E8B866;
          text-decoration: none;
          font-size: 13px;
          font-weight: 500;
          opacity: 0.9;
          transition: all 0.25s ease;
          white-space: nowrap;
        }

        .rd-explore-btn:hover {
          opacity: 1;
          transform: translateX(2px);
        }

        .rd-cta-btn {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 12px 24px;
          border-radius: 999px;
          background: linear-gradient(135deg, #F5CA7B 0%, #E3A857 50%, #D99B48 100%);
          color: #161813;
          font-size: 14px;
          font-weight: 700;
          text-decoration: none;
          box-shadow: 0 4px 18px rgba(232, 184, 102, 0.32), inset 0 1px 1px rgba(255, 255, 255, 0.45);
          transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
          white-space: nowrap;
        }

        .rd-cta-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(232, 184, 102, 0.48), inset 0 1px 1px rgba(255, 255, 255, 0.6);
          background: linear-gradient(135deg, #F9D58E 0%, #E8B161 50%, #DF9F4B 100%);
        }

        .rd-cta-btn:active {
          transform: translateY(0);
        }

        .rd-burger {
          display: none;
          background: rgba(232, 184, 102, 0.12);
          border: 1px solid rgba(232, 184, 102, 0.3);
          color: #F3C677;
          font-size: 20px;
          padding: 8px 12px;
          border-radius: 8px;
          cursor: pointer;
        }

        /* Responsive Breakpoints */
        @media (max-width: 1320px) {
          .rd-header { padding: 14px 24px; }
          .rd-nav { gap: 15px; }
          .rd-nav-link { font-size: 13px; }
          .rd-explore-btn { display: none; }
        }

        @media (max-width: 1080px) {
          .rd-burger { display: block; }
          .rd-nav {
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            flex-direction: column;
            align-items: flex-start;
            background: rgba(11, 24, 16, 0.98);
            backdrop-filter: blur(16px);
            padding: 20px 28px;
            gap: 14px;
            border-bottom: 1px solid rgba(232, 184, 102, 0.2);
            display: ${open ? "flex" : "none"};
          }
          .rd-nav-link { font-size: 15px; width: 100%; justify-content: space-between; }
          .rd-cta-btn { padding: 10px 18px; font-size: 13px; }
        }
      `}</style>

      <header className="rd-header">
        {/* Brand Logo with Custom Golden Stag/Deer SVG */}
        <a className="rd-logo" href="#home">
          <svg
            className="rd-logo-icon"
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient
                id="goldGrad"
                x1="8"
                y1="6"
                x2="56"
                y2="58"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#F9DF9E" />
                <stop offset="50%" stopColor="#E6B25E" />
                <stop offset="100%" stopColor="#C98E3A" />
              </linearGradient>
            </defs>
            {/* Left Antler */}
            <path
              d="M26 36C21 31 15 24 16 12M19 25C14 23 11 19 11 14M22 30C17 29 12 27 10 23M16 18C18 14 20 11 22 8"
              stroke="url(#goldGrad)"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Right Antler */}
            <path
              d="M38 36C43 31 49 24 48 12M45 25C50 23 53 19 53 14M42 30C47 29 52 27 54 23M48 18C46 14 44 11 42 8"
              stroke="url(#goldGrad)"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Ears */}
            <path
              d="M24 38C18 36 14 39 14 43C18 44 22 43 25 41"
              fill="url(#goldGrad)"
            />
            <path
              d="M40 38C46 36 50 39 50 43C46 44 42 43 39 41"
              fill="url(#goldGrad)"
            />
            {/* Deer Head & Snout */}
            <path
              d="M25 36L32 34L39 36L37 49L32 55L27 49L25 36Z"
              fill="url(#goldGrad)"
            />
            <circle cx="32" cy="52" r="2" fill="#112116" />
          </svg>

          <div className="rd-logo-text">
            <span className="rd-logo-title">RED DEER</span>
            <span className="rd-logo-sub">LOG CABINS</span>
          </div>
        </a>

        {/* Navigation Links */}
        <nav className="rd-nav">
          {menuItems.map((item, i) => {
            const hasDropdown = dropdownItems.some(
              (d) => d.toLowerCase() === item.toLowerCase(),
            );
            return (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                className={`rd-nav-link ${i === 0 ? "active" : ""}`}
                onClick={() => setOpen(false)}
              >
                <span>{item}</span>
                {hasDropdown && (
                  <svg
                    className="rd-chevron"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Side CTA & Mobile Toggle */}
        <div className="rd-actions">
          <a href="#explore-nature" className="rd-explore-btn">
            <span>Explore</span>
            <span>→</span>
          </a>

          <a className="rd-cta-btn" href="#contact">
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="4" width="18" height="18" rx="3" ry="3" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            <span>Book Your Stay</span>
            <span style={{ fontSize: "15px", lineHeight: 1 }}>→</span>
          </a>

          <button
            className="rd-burger"
            aria-label="Menu"
            onClick={() => setOpen(!open)}
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </header>
    </>
  );
}
