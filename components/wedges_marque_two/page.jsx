import { useMemo } from "react";
import Image from "next/image";

const WedgesArray = [
  {
    image: "/wedges/marque_one/658164d1f4346e0a8b56a02a_avatar group-p-500.jpg",
    alt: "one",
  },
  {
    image: "/wedges/marque_one/658164dd38523e75124e3d69_avatar-p-500.jpg",
    alt: "one",
  },
  {
    image: "/wedges/marque_one/658164e8a1edb8c6b9599afa_badge-p-500.jpg",
    alt: "one",
  },
  {
    image: "/wedges/marque_one/658164f3ce6df7cee5fe1ffa_button group-p-500.jpg",
    alt: "one",
  },
  {
    image: "/wedges/marque_one/6581667b23e0ec649f3e6e74_button-p-500.jpg",
    alt: "one",
  },
  {
    image: "/wedges/marque_one/658166836a28387a230db593_checkbox-p-500.jpg",
    alt: "one",
  },
  {
    image: "/wedges/marque_one/6581668bd6fa664b7dcf92e5_country-p-500.jpg",
    alt: "one",
  },
  {
    image: "/wedges/marque_one/6581669f565d7ba6e07d23a6_dropdown-p-500.jpg",
    alt: "one",
  },
  {
    image: "/wedges/marque_one/658166ac30adff39ca7b8813_icon-p-500.jpg",
    alt: "one",
  },
  {
    image: "/wedges/marque_one/658166bba045a6e103ebb4e3_input-p-500.jpg",
    alt: "one",
  },
  {
    image: "/wedges/marque_one/658166c8f9077cee5c4d7c36_Loading-p-500.jpg",
    alt: "one",
  },
  {
    image: "/wedges/marque_one/658166e6f66cbf66185daf3a_Menu-p-500.jpg",
    alt: "one",
  },
  {
    image: "/wedges/marque_one/658190ae2b404f4f37ec0060_Number Input-p-500.jpg",
    alt: "one",
  },
];

function Card({ props }) {
  return (
    <div className="mx-1">
      <Image
        src={`${props.image}`}
        alt={`${props.alt}`}
        width={400}
        height={500}
      />
    </div>
  );
}

export default function WedgesMarque() {
  const track = useMemo(() => [...WedgesArray, ...WedgesArray], []);

  return (
    <div className="review-marquee-one">
      <style>{`
        .review-marquee-one {
          --gap: 1px;
          position: relative;
          width: 100%;
          overflow: hidden;
          background: transparent;
          padding: 0 0;
        }
        .review-marquee-one::before,
        .review-marquee-one::after {
          content: "";
          position: absolute;
          top: 0;
          bottom: 0;
          width: 64px;
          z-index: 2;
          pointer-events: none;
        }
        .review-marquee-one::before {
          left: 0;
          background: linear-gradient(to right, transparent, rgba(255,255,255,0));
        }
        .review-marquee-one::after {
          right: 0;
          background: linear-gradient(to left, transparent, rgba(255,255,255,0));
        }
        .review-track-one {
          display: flex;
          width: max-content;
          animation: review-scroll-one 38s linear infinite;
        }
       // .review-marquee-two:hover .review-track-two {
        //   animation-play-state: paused; //stop moving on hover
        // }

        /* Moves right-to-left */
        @keyframes review-scroll-one {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        .review-card-one {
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

        @media (max-width: 640px) {
          .review-marquee-one { padding: 28px 0; }
          .review-marquee-one::before,
          .review-marquee-one::after { width: 32px; }
          .review-card-one {
            width: 260px;
            padding: 20px 20px 18px;
            gap: 18px;
          }
          .review-track-one { animation-duration: 30s; }
        }

        @media (prefers-reduced-motion: reduce) {
          .review-track-one { animation: none; }
        }
      `}</style>
      <div className="review-track-one">
        {track.map((value, index) => (
          <Card props={value} key={`${index}`} />
        ))}
      </div>
    </div>
  );
}
