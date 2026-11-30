import { useMemo } from "react";

const REVIEWS = [
  {
    quote:
      "Lemon Squeezy is exactly what I have been looking for. The license key management and recurring payments have streamlined my business, and I'm looking forward to seeing the platform grow.",
    name: "UiPress",
    site: "uipress.co",
    accent: "#F0533D",
    avatar: null,
  },
  {
    quote:
      "I made my first $99/yr sale within the first hour of setup! Finally, an all-in-one solution for makers with multiple products, with the ability to sell with both subscription and one-off pricing. Incredible.",
    name: "Rob Hope",
    site: "onepagelove.com",
    accent: "#3DBD5D",
    avatar: "https://i.pravatar.cc/64?img=13",
  },
  {
    quote:
      "Lemon Squeezy has surpassed my expectations, and I've made the decision to move all my chips in on this platform for the long haul. The product is beautifully designed and a joy to use.",
    name: "Michael Riddering",
    site: "Figma.Academy",
    accent: "#3D8FF0",
    avatar: "https://i.pravatar.cc/64?img=12",
  },
  {
    quote:
      "When launching Iconic, Lemon Squeezy literally took care of everything. No need to think about taxes, VAT, license keys, etc. The setup really was easy-peasy.",
    name: "James McDonald",
    site: "iconic.app",
    accent: "#F0C43D",
    avatar: "https://i.pravatar.cc/64?img=14",
  },
  {
    quote:
      "Switching to Lemon Squeezy cut our checkout support tickets to almost zero. Customers just get their license key and go, no confusion, no back and forth.",
    name: "Priya Nair",
    site: "loopstack.io",
    accent: "#B15DF0",
    avatar: "https://i.pravatar.cc/64?img=32",
  },
  {
    quote:
      "The affiliate tooling alone paid for itself in the first month. Everything a small software team needs to sell, and nothing they have to build themselves.",
    name: "Tomasz Weber",
    site: "smallbatch.dev",
    accent: "#F0533D",
    avatar: "https://i.pravatar.cc/64?img=51",
  },
];

function Card({ review }) {
  return (
    <div
      className="review-card"
      style={{ "--accent": review.accent }}
    >
      <p className="review-quote">&ldquo;{review.quote}&rdquo;</p>
      <div className="review-person">
        {review.avatar ? (
          <img src={review.avatar} alt="" className="review-avatar" />
        ) : (
          <div className="review-avatar review-avatar--mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none">
              <path
                d="M4 16 L12 4 L20 16"
                stroke="#111"
                strokeWidth="2"
                strokeLinejoin="round"
                strokeLinecap="round"
              />
            </svg>
          </div>
        )}
        <div className="review-person-text">
          <div className="review-name">{review.name}</div>
          <div className="review-site">{review.site}</div>
        </div>
      </div>
    </div>
  );
}

export default function CardReview() {
  // Duplicate the set so the strip can loop seamlessly.
  const track = useMemo(() => [...REVIEWS, ...REVIEWS], []);

  return (
    <div className="review-marquee">
      <style>{`
        .review-marquee {
          --gap: 1px;
          position: relative;
          width: 100%;
          overflow: hidden;
          background: #fff;
          padding: 0 0;
        }
        .review-marquee::before,
        .review-marquee::after {
          content: "";
          position: absolute;
          top: 0;
          bottom: 0;
          width: 64px;
          z-index: 2;
          pointer-events: none;
        }
        .review-marquee::before {
          left: 0;
          background: linear-gradient(to right, #fff, rgba(255,255,255,0));
        }
        .review-marquee::after {
          right: 0;
          background: linear-gradient(to left, #fff, rgba(255,255,255,0));
        }
        .review-track {
          display: flex;
          width: max-content;
          animation: review-scroll 38s linear infinite;
        }
        .review-marquee:hover .review-track {
          animation-play-state: paused;
        }
        @keyframes review-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .review-card {
          box-sizing: border-box;
          flex: 0 0 auto;
          width: 320px;
          padding: 28px 32px 24px;
          border-right: 1px solid #ececec;
          border-bottom: 3px solid var(--accent);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 24px;
        }
        .review-quote {
          margin: 0;
          font-size: 15px;
          line-height: 1.55;
          color: #1a1a1a;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif;
        }
        .review-person {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .review-avatar {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          object-fit: cover;
          flex: 0 0 auto;
          background: #eee;
        }
        .review-avatar--mark {
          display: flex;
          align-items: center;
          justify-content: center;
          background: #f4f4f4;
        }
        .review-person-text {
          display: flex;
          flex-direction: column;
          line-height: 1.3;
        }
        .review-name {
          font-size: 14px;
          font-weight: 600;
          color: #1a1a1a;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif;
        }
        .review-site {
          font-size: 13px;
          color: #8a8a8a;
        }

        @media (max-width: 640px) {
          .review-marquee { padding: 28px 0; }
          .review-marquee::before,
          .review-marquee::after { width: 32px; }
          .review-card {
            width: 260px;
            padding: 20px 20px 18px;
            gap: 18px;
          }
          .review-quote { font-size: 14px; }
          .review-track { animation-duration: 30s; }
        }

        @media (prefers-reduced-motion: reduce) {
          .review-track { animation: none; }
        }
      `}</style>
      <div className="review-track">
        {track.map((review, i) => (
          <Card review={review} key={`${review.name}-${i}`} />
        ))}
      </div>
    </div>
  );
}