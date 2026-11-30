import { useState } from "react";
import { posts, faqs } from "../data/content.js";

export default function BlogFaq() {
  const [openFaq, setOpenFaq] = useState(null);
  const [selectedPost, setSelectedPost] = useState(null);

  const defaultPosts = [
    {
      title: "Top 5 Hiking Trails Near Red Deer",
      date: "Aug 15, 2025",
      tag: "Trail Guide",
      img: "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=900&q=80",
      fallbackGrad: "linear-gradient(155deg, #2b4c35 0%, #14291b 100%)",
      summary:
        "Discover peaceful morning walks, timber overlooks, and riverside paths steps away from our cabins.",
      body: "Explore scenic forest trails, valley overlooks, and quiet pine paths around Red Deer. Bring sturdy walking shoes, water, and a camera for crisp morning light and peaceful wildlife views along the route.",
    },
    {
      title: "Best Time to Visit Red Deer",
      date: "Jul 28, 2025",
      tag: "Seasonal Guide",
      img: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=900&q=80",
      fallbackGrad: "linear-gradient(155deg, #4b3d28 0%, #221b11 100%)",
      summary:
        "From golden summer days and warm campfire nights to crisp autumn foliage and snowy retreats.",
      body: "Every season brings its own magic to Red Deer Log Cabins—warm lakeside days in summer, golden-amber trails in early fall, and quiet snowy escapes in winter. Choose your ideal pace and enjoy cabin comfort year-round.",
    },
    {
      title: "Camping Tips for a Perfect Getaway",
      date: "Jul 12, 2025",
      tag: "Travel Tips",
      img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80",
      fallbackGrad: "linear-gradient(155deg, #274454 0%, #101e26 100%)",
      summary:
        "Simple packing advice, evening campfire prep, and outdoor ideas for a stress-free stay.",
      body: "Pack breathable layers for shifting mountain temperatures, bring cozy lounge wear for evenings inside your cabin, and plan unhurried hours around the fire pit and nearby trails.",
    },
  ];

  const defaultFaqs = [
    {
      q: "Are pets allowed?",
      a: "Yes, select cabins are pet-friendly so your furry companions can travel with you. Please mention your pet when booking so we can assign an approved cabin.",
    },
    {
      q: "What's included in the stay?",
      a: "Each cabin includes comfortable bedding, heating, complimentary Wi-Fi, essential kitchenware, and access to scenic trails and outdoor spaces.",
    },
    {
      q: "Is there Wi-Fi?",
      a: "Yes, complimentary Wi-Fi is available for guests so you can stay connected or share trip moments while enjoying your getaway.",
    },
    {
      q: "Do you offer group bookings?",
      a: "Yes, we welcome family gatherings, small retreats, and multi-cabin reservations—reach out with your preferred dates and guest count for availability.",
    },
  ];

  const postList =
    Array.isArray(posts) && posts.length > 0
      ? posts.map((p, idx) => {
          const base = defaultPosts[idx % defaultPosts.length];
          if (Array.isArray(p)) {
            const [t, d, extra] = p;
            return {
              ...base,
              title: t || base.title,
              date: d || base.date,
              summary: extra || base.summary,
              body: extra || base.body,
            };
          }
          return {
            ...base,
            ...p,
            title: p.title || p.name || base.title,
            date: p.date || p.subtitle || base.date,
            img: p.img || base.img,
            summary: p.summary || p.excerpt || base.summary,
            body: p.body || p.content || p.summary || base.body,
          };
        })
      : defaultPosts;

  const faqList =
    Array.isArray(faqs) && faqs.length > 0
      ? faqs.map((item, idx) => {
          const base = defaultFaqs[idx % defaultFaqs.length];
          if (typeof item === "string") {
            const matchedDefault = defaultFaqs.find(
              (d) => d.q.toLowerCase() === item.trim().toLowerCase(),
            );
            return {
              q: item,
              a: matchedDefault ? matchedDefault.a : base.a,
            };
          }
          if (Array.isArray(item)) {
            return {
              q: item[0] || base.q,
              a: item[1] || base.a,
            };
          }
          return {
            q: item.q || item.question || base.q,
            a: item.a || item.answer || base.a,
          };
        })
      : defaultFaqs;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

        .rd-bf10-section {
          position: relative;
          width: 100%;
          padding: 52px 24px 58px;
          background: linear-gradient(180deg, #FCF8F0 0%, #F7F1E5 100%);
          box-sizing: border-box;
          font-family: 'Plus Jakarta Sans', sans-serif;
          color: #142619;
        }

        .rd-bf10-grid {
          width: 100%;
          max-width: 100%;
          margin: 0 auto;
          display: grid;
          grid-template-columns: minmax(0, 1.38fr) 1px minmax(0, 1fr);
          gap: 24px;
          align-items: stretch;
        }

        .rd-bf10-divider {
          width: 1px;
          background: rgba(20, 38, 25, 0.12);
          align-self: stretch;
        }

        /* Left Column: Blog Intro + 3 Compact Cards */
        .rd-bf10-blog-col {
          display: grid;
          grid-template-columns: 196px minmax(0, 1fr);
          gap: 18px;
          align-items: center;
        }

        .rd-bf10-eyebrow {
          display: inline-block;
          font-size: 10.5px;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #C48629;
          margin-bottom: 6px;
        }

        .rd-bf10-eyebrow strong {
          color: #142619;
          font-weight: 700;
        }

        .rd-bf10-side h2 {
          margin: 0 0 8px;
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: clamp(28px, 2.3vw, 34px);
          font-weight: 700;
          line-height: 1.05;
          color: #122417;
        }

        .rd-bf10-side p {
          margin: 0 0 14px;
          font-size: 11.5px;
          line-height: 1.52;
          color: #556058;
        }

        .rd-bf10-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 8px 15px;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.45);
          cursor: pointer;
          background: linear-gradient(135deg, #F8D48B 0%, #E7AE58 100%);
          color: #151913;
          font-size: 11px;
          font-weight: 700;
          text-decoration: none;
          box-shadow: 0 4px 12px rgba(200, 138, 43, 0.22);
          transition: all 0.24s ease;
        }

        .rd-bf10-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 8px 18px rgba(200, 138, 43, 0.34);
        }

        .rd-bf10-cards {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 12px;
        }

        .rd-bf10-card {
          background: #FFFDF9;
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid rgba(200, 138, 43, 0.16);
          box-shadow: 0 8px 20px rgba(19, 37, 24, 0.06);
          display: flex;
          flex-direction: column;
          cursor: pointer;
          transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.25s ease;
        }

        .rd-bf10-card:hover {
          transform: translateY(-4px);
          border-color: rgba(200, 138, 43, 0.5);
          box-shadow: 0 14px 26px rgba(19, 37, 24, 0.12);
        }

        .rd-bf10-card-img {
          width: 100%;
          height: 92px;
          overflow: hidden;
        }

        .rd-bf10-card-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.55s ease;
        }

        .rd-bf10-card:hover .rd-bf10-card-img img {
          transform: scale(1.07);
        }

        .rd-bf10-card-body {
          padding: 10px 11px 12px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 6px;
          flex: 1;
        }

        .rd-bf10-card-body b {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 14.5px;
          font-weight: 700;
          line-height: 1.15;
          color: #132518;
          transition: color 0.22s ease;
        }

        .rd-bf10-card:hover .rd-bf10-card-body b {
          color: #B5761D;
        }

        .rd-bf10-card-body small {
          font-size: 10px;
          color: #7A847D;
          font-weight: 500;
        }

        /* Right Column: FAQ Intro + 4 Stacked Rows */
        .rd-bf10-faq-col {
          display: grid;
          grid-template-columns: 172px minmax(0, 1fr);
          gap: 16px;
          align-items: center;
        }

        .rd-bf10-faq-list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          background: #FFFDF9;
          border-radius: 10px;
          border: 1px solid rgba(20, 38, 25, 0.1);
          box-shadow: 0 8px 20px rgba(19, 37, 24, 0.05);
          overflow: hidden;
        }

        .rd-bf10-faq-item:not(:last-child) {
          border-bottom: 1px solid rgba(20, 38, 25, 0.1);
        }

        .rd-bf10-faq-btn {
          width: 100%;
          padding: 10px 14px;
          background: transparent;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          text-align: left;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 12px;
          font-weight: 700;
          color: #15261A;
          transition: background 0.2s ease, color 0.2s ease;
        }

        .rd-bf10-faq-btn:hover {
          background: rgba(232, 184, 102, 0.08);
          color: #B5761D;
        }

        .rd-bf10-faq-plus {
          font-size: 14px;
          font-weight: 700;
          color: #15261A;
          line-height: 1;
          flex-shrink: 0;
        }

        .rd-bf10-faq-ans {
          padding: 0 14px 11px;
          margin: 0;
          font-size: 11.5px;
          line-height: 1.52;
          color: #556058;
        }

        /* Blog Article Modal */
        .rd-bf10-modal-bg {
          position: fixed;
          inset: 0;
          z-index: 2500;
          background: rgba(6, 14, 9, 0.82);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          box-sizing: border-box;
        }

        .rd-bf10-modal-box {
          width: 100%;
          max-width: 580px;
          background: #FFFDF9;
          border-radius: 20px;
          overflow: hidden;
          border: 1px solid rgba(232, 184, 102, 0.35);
          box-shadow: 0 28px 64px rgba(0, 0, 0, 0.5);
          color: #142619;
        }

        .rd-bf10-modal-box img {
          width: 100%;
          height: 240px;
          object-fit: cover;
          display: block;
        }

        .rd-bf10-modal-content {
          padding: 22px 26px 26px;
        }

        @media (max-width: 1320px) {
          .rd-bf10-grid {
            grid-template-columns: 1fr;
            gap: 36px;
          }

          .rd-bf10-divider {
            display: none;
          }
        }

        @media (max-width: 720px) {
          .rd-bf10-section {
            padding: 44px 16px 52px;
          }

          .rd-bf10-blog-col,
          .rd-bf10-faq-col {
            grid-template-columns: 1fr;
            gap: 14px;
          }

          .rd-bf10-cards {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <section id="blog" className="rd-bf10-section">
        <div className="rd-bf10-grid">
          {/* Left: OUR BLOG */}
          <div className="rd-bf10-blog-col">
            <div className="rd-bf10-side">
              <small className="rd-bf10-eyebrow">
                OUR <strong>BLOG</strong>
              </small>
              <h2>Tips &amp; Inspiration</h2>
              <p>
                Get travel tips, nature insights and ideas for your next
                adventure.
              </p>
              <button
                type="button"
                className="rd-bf10-btn"
                onClick={() => setSelectedPost(postList[0])}
              >
                <span>Read Our Blog</span>
                <span>→</span>
              </button>
            </div>

            <div className="rd-bf10-cards">
              {postList.map((post, idx) => (
                <article
                  key={post.title || idx}
                  className="rd-bf10-card"
                  onClick={() => setSelectedPost(post)}
                >
                  <div
                    className="rd-bf10-card-img"
                    style={{ background: post.fallbackGrad }}
                  >
                    <img
                      src={post.img}
                      alt={post.title}
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  </div>
                  <div className="rd-bf10-card-body">
                    <b>{post.title}</b>
                    <small>{post.date}</small>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <span className="rd-bf10-divider" aria-hidden="true" />

          {/* Right: FAQ */}
          <div id="faq" className="rd-bf10-faq-col">
            <div className="rd-bf10-side">
              <small className="rd-bf10-eyebrow">FAQ</small>
              <h2>Quick Answers</h2>
              <p>Find answers to common questions about our cabins and stay.</p>
              <a className="rd-bf10-btn" href="#contact">
                <span>View FAQ</span>
                <span>→</span>
              </a>
            </div>

            <ul className="rd-bf10-faq-list">
              {faqList.map((item, i) => {
                const isOpen = openFaq === i;
                return (
                  <li key={item.q || i} className="rd-bf10-faq-item">
                    <button
                      type="button"
                      className="rd-bf10-faq-btn"
                      onClick={() => setOpenFaq(isOpen ? null : i)}
                      aria-expanded={isOpen}
                    >
                      <span>{item.q}</span>
                      <span className="rd-bf10-faq-plus">
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                    {isOpen && <p className="rd-bf10-faq-ans">{item.a}</p>}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {selectedPost && (
        <div className="rd-bf10-modal-bg" onClick={() => setSelectedPost(null)}>
          <div
            className="rd-bf10-modal-box"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedPost.img}
              alt={selectedPost.title}
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
            <div className="rd-bf10-modal-content">
              <div
                style={{
                  fontSize: "11px",
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "#B5761D",
                  marginBottom: "6px",
                }}
              >
                {selectedPost.tag} • {selectedPost.date}
              </div>
              <h3
                style={{
                  margin: "0 0 10px",
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "28px",
                  lineHeight: 1.15,
                  color: "#132518",
                }}
              >
                {selectedPost.title}
              </h3>
              <p
                style={{
                  margin: "0 0 20px",
                  fontSize: "14px",
                  lineHeight: 1.68,
                  color: "#4A564D",
                }}
              >
                {selectedPost.body}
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
                  onClick={() => setSelectedPost(null)}
                  style={{
                    padding: "9px 16px",
                    borderRadius: "999px",
                    border: "1px solid #CBD3CD",
                    background: "transparent",
                    cursor: "pointer",
                    fontWeight: 600,
                    color: "#25362A",
                  }}
                >
                  Close
                </button>
                <a
                  href="#contact"
                  className="rd-bf10-btn"
                  onClick={() => setSelectedPost(null)}
                >
                  Book Your Stay →
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
