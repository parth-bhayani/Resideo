import React, { useState } from "react";
import "./Demo12VideoBanner.css";

const Demo12VideoBanner = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <section className="demo12-video-banner">
        <div className="demo12-video-banner-bg" />

        <div className="demo12-video-banner-header">
          <h2>A brokerage of unparalleled agents</h2>
          <p>As an innovative residential real estate firm, we empower our agents.</p>
        </div>

        <button
          className="demo12-play-btn"
          onClick={() => setShowModal(true)}
          aria-label="Play video"
        >
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5v14l11-7z" />
          </svg>
        </button>
      </section>

      {showModal && (
        <div
          className="demo12-video-modal-overlay"
          onClick={() => setShowModal(false)}
        >
          <div
            className="demo12-video-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="demo12-video-modal-close"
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

export default Demo12VideoBanner;
