import React, { useState } from 'react';

// --- Helper: Placeholder Image Data ---
// The data structure now includes a 'gridClass' for applying specific CSS grid styles.
const initialImages = [
  { id: 1, src: 'https://picsum.photos/seed/pa/600/600', alt: 'Pre-wedding couple pose.', gridClass: 'grid-item-c2-r2' },
  { id: 2, src: 'https://picsum.photos/seed/pb/400/300', alt: 'Couple walking hand in hand.', gridClass: '' },
  { id: 3, src: 'https://picsum.photos/seed/pc/400/600', alt: 'Romantic sunset silhouette.', gridClass: 'grid-item-c2-r2' },
  { id: 4, src: 'https://picsum.photos/seed/pd/400/250', alt: 'Couple at scenic location.', gridClass: '' },
  { id: 5, src: 'https://picsum.photos/seed/pe/300/200', alt: 'Engagement ring close-up.', gridClass: '' },
  { id: 6, src: 'https://picsum.photos/seed/pf/500/800', alt: 'Couple under umbrella.', gridClass: 'grid-item-wide-c2-r3' },
  { id: 7, src: 'https://picsum.photos/seed/pg/500/350', alt: 'Pre-wedding outdoor shoot.', gridClass: 'grid-item-c2' },
  { id: 8, src: 'https://picsum.photos/seed/ph/500/800', alt: 'Romantic garden portrait.', gridClass: 'grid-item-r2' },
  { id: 9, src: 'https://picsum.photos/seed/pi/400/250', alt: 'Couple laughing together.', gridClass: '' },
  { id: 10, src: 'https://picsum.photos/seed/pj/400/300', alt: 'Pre-wedding beach shoot.', gridClass: '' },
  { id: 11, src: 'https://picsum.photos/seed/pk/500/250', alt: 'Couple at golden hour.', gridClass: 'grid-item-c2' },
  { id: 12, src: 'https://picsum.photos/seed/pl/400/250', alt: 'Romantic rooftop portrait.', gridClass: '' },
  { id: 13, src: 'https://picsum.photos/seed/pm/400/300', alt: 'Couple cafe date.', gridClass: 'grid-item-r2' },
  { id: 14, src: 'https://picsum.photos/seed/pn/400/500', alt: 'Pre-wedding traditional shoot.', gridClass: 'grid-item-r2' },
];


// --- Main App Component ---
export default function PreWed() {
  const [images, setImages] = useState(initialImages);
  const [fullscreenImage, setFullscreenImage] = useState(null);

  const openFullscreen = (image) => setFullscreenImage(image);
  const closeFullscreen = () => setFullscreenImage(null);
  const resetImages = () => setImages(initialImages);

  // --- Render ---
  return (
    <>
      {/* --- CSS Styles Block --- */}
      {/* All styles are defined here using standard CSS. */}
      <style>{`
        body, html {
          margin: 0;
          padding: 0;
          font-family: sans-serif;
          background-color: #1a1a1a;
        }
        .app-container {
          background-color: #1a1a1a;
          height: 100vh;
          width: 100vw;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          position: relative;
          box-sizing: border-box;
        }
        .reset-button {
          position: absolute;
          top: 1rem;
          right: 1rem;
          z-index: 10;
          background-color: rgba(31, 41, 55, 0.5);
          padding: 0.5rem;
          border-radius: 9999px;
          border: none;
          cursor: pointer;
          transition: all 300ms;
          color: white;
        }
        .reset-button:hover {
          background-color: rgba(31, 41, 55, 0.75);
          transform: rotate(90deg);
        }
        .image-grid {
          display: grid;
          height: 100%;
          width: 100%;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
          grid-auto-flow: row dense;
        }
        .grid-item {
          position: relative;
          overflow: hidden;
          border-radius: 0.75rem;
          cursor: pointer;
        }
        .grid-item-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: all 500ms cubic-bezier(0.4, 0, 0.2, 1);
          filter: grayscale(100%);
        }
        .grid-item:hover .grid-item-image {
          filter: grayscale(0%);
          transform: scale(1.05);
        }
        .grid-item-overlay {
          position: absolute;
          inset: 0;
          background-color: rgba(0, 0, 0, 0.2);
          transition: background-color 500ms;
        }
        .grid-item:hover .grid-item-overlay {
          background-color: rgba(0, 0, 0, 0);
        }
        
        /* Fullscreen Modal Styles */
        .fullscreen-modal {
          position: fixed;
          inset: 0;
          background-color: rgba(0, 0, 0, 0.9);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 50;
          padding: 1rem;
        }
        .fullscreen-close-button {
          position: absolute;
          top: 1rem;
          right: 1rem;
          font-size: 2.25rem;
          color: white;
          background: none;
          border: none;
          cursor: pointer;
          z-index: 51;
          transition: color 300ms;
        }
        .fullscreen-close-button:hover {
          color: #d1d5db;
        }
        .fullscreen-image {
          max-width: 90vw;
          max-height: 90vh;
          object-fit: contain;
          border-radius: 0.5rem;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
        }

        /* Responsive Grid Layout */
        @media (min-width: 768px) {
          .image-grid {
            grid-template-columns: repeat(5, 1fr);
          }
          .grid-item-c2-r2 { grid-column: span 2; grid-row: span 2; }
          .grid-item-wide-c2-r3 { grid-column: span 2; grid-row: span 3; }
          .grid-item-c3 { grid-column: span 3; }
          .grid-item-r1 { grid-row: span 1; }
        }
        /* Special case for the pug image on smaller screens */
        .grid-item-wide-c2-r3 {
            grid-column: span 2;
            grid-row: span 2;
        }
      `}</style>

      <div className="app-container">
        <button onClick={resetImages} title="Reset Gallery" className="reset-button">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
        </button>

        <div className="image-grid">
            {images.map((image) => (
                <div 
                    key={image.id} 
                    className={`grid-item ${image.gridClass}`}
                    onClick={() => openFullscreen(image)}
                >
                    <img
                        src={image.src}
                        alt={image.alt}
                        className="grid-item-image"
                        loading="lazy"
                    />
                    <div className="grid-item-overlay"></div>
                </div>
            ))}
        </div>

        {fullscreenImage && (
          <div className="fullscreen-modal" onClick={closeFullscreen}>
            <button className="fullscreen-close-button">&times;</button>
            <div onClick={(e) => e.stopPropagation()}>
               <img 
                  src={fullscreenImage.src} 
                  alt={fullscreenImage.alt} 
                  className="fullscreen-image"
               />
            </div>
          </div>
        )}
      </div>
    </>
  );
}
