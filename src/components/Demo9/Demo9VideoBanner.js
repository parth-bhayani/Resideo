import React, { useState } from "react";
import "./Demo9VideoBanner.css";

const Demo9VideoBanner = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <section className="demo9-video-banner">
        <div className="demo9-video-banner-bg" />
        <div className="demo9-video-banner-overlay" />

        <div className="demo9-video-banner-content">
          <h2>A tech company reinventing the space</h2>
          <p>
            The smartest tools built by the brightest minds across engineering, design, and strategy.
          </p>
          <button
            className="demo9-play-btn"
            onClick={() => setShowModal(true)}
            aria-label="Play video"
          >
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          </button>
        </div>
      </section>

      {showModal && (
        <div
          className="demo9-video-modal-overlay"
          onClick={() => setShowModal(false)}
        >
          <div
            className="demo9-video-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="demo9-video-modal-close"
              onClick={() => setShowModal(false)}
              aria-label="Close video"
            >
              &times;
            </button>
            <iframe
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
              title="Company Video"
              allow="autoplay; encrypted-media"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </>
  );
};

export default Demo9VideoBanner;
