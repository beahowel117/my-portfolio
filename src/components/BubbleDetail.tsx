
// import { ArrowLeft } from "lucide-react";

// interface BubbleDetailProps {
//   title: string;
//   subtitle?: string;
//   description?: string;
//   img?: string | null;
//   backLabel: string;
//   onBack: () => void;
// }

// function BubbleDetail({
//   title,
//   subtitle,
//   description,
//   img,
//   backLabel,
//   onBack,
// }: BubbleDetailProps) {
//   return (
//     <div className="portfolio-bubble-detail">
//       {img && (
//         <img
//           className="portfolio-bubble-detail_image"
//           src={img}
//           alt={`${title} project screenshot`}
//         />
//       )}

//       {img && (
//         <div className="portfolio-bubble-detail_overlay" />
//       )}

//       <div className="portfolio-bubble-detail_content">
//         <button
//           className="portfolio-bubble-detail_back"
//           onClick={onBack}
//         >
//           <ArrowLeft size={16} />
//           {backLabel}
//         </button>

//         {subtitle && (
//           <p className="portfolio-bubble-detail_subtitle">
//             {subtitle}
//           </p>
//         )}

//         <h3>{title}</h3>

//         {description && (
//           <p className="portfolio-bubble-detail_description">
//             {description}
//           </p>
//         )}
//       </div>
//     </div>
//   );
// }

// export default BubbleDetail;


import { useState } from "react";
import { RotateCcw, ExternalLink } from "lucide-react";
import "../styles/bubbles.css";

interface BubbleDetailProps {
  title: string;
  subtitle?: string;
  description?: string;
  size?: "default" | "compact";
  liveUrl?: string;
  img?: string | null;
  backLabel?: string;
  onBack?: () => void;
  flippable?: boolean;
}

function BubbleDetail({
  title,
  subtitle,
  description,
  img,
  liveUrl,
  size = "default",
  flippable = false,
}: BubbleDetailProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div
      className={`portfolio-bubble-detail portfolio-bubble-detail--${size}`}
    >
      <div className="portfolio-bubble-detail_flip-container">
        <div
          className={`portfolio-bubble-detail_flipper ${
            isFlipped && flippable ? "is-flipped" : ""
          }`}
        >
          {/* FRONT: Project description */}
          <div
            className="portfolio-bubble-detail_front"
            inert={isFlipped && flippable}
          >
            <p className="portfolio-bubble-detail_subtitle">
              {subtitle}
            </p>

            <h3>{title}</h3>

            <p className="portfolio-bubble-detail_description">
              {description}
            </p>

            <div className="portfolio-bubble-detail_actions">
              {liveUrl && (
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="portfolio-bubble-detail_live-link"
                >
                  <ExternalLink size={14} />
                  View application
                </a>
              )}

              {flippable && (
                <button
                  type="button"
                  className="portfolio-bubble-detail_flip-hint"
                  onClick={() => setIsFlipped(true)}
                >
                  <RotateCcw size={14} />
                  See project image
                </button>
              )}
            </div>
          </div>

          {/* BACK: Project image */}
          {flippable && (
            <div
              className="portfolio-bubble-detail_back-face"
              inert={!isFlipped}
            >
              {img ? (
                <img
                  src={img}
                  alt={`${title} project screenshot`}
                  className="portfolio-bubble-detail_image"
                />
              ) : (
                <div className="portfolio-bubble-detail_no-image">
                  Image coming soon
                </div>
              )}

              <button
                type="button"
                className="portfolio-bubble-detail_image-hint"
                onClick={() => setIsFlipped(false)}
              >
                <RotateCcw size={14} />
                Click to return
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default BubbleDetail;