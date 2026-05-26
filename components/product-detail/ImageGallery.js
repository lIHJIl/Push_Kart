'use client';

import { useState } from 'react';

export default function ImageGallery({ images = [], productName = '' }) {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0));
  };

  if (images.length === 0) return null;

  return (
    <div className="image-gallery" id="image-gallery">
      <div className="gallery-main">
        <span className="gallery-stock-badge">In Stock</span>
        <img
          src={images[activeIndex]}
          alt={`${productName} - Image ${activeIndex + 1}`}
          width={400}
          height={400}
          className="gallery-main-image"
        />
        {images.length > 1 && (
          <>
            <button
              type="button"
              className="gallery-nav gallery-prev"
              onClick={handlePrev}
              aria-label="Previous image"
            >
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <button
              type="button"
              className="gallery-nav gallery-next"
              onClick={handleNext}
              aria-label="Next image"
            >
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </>
        )}
      </div>

      {images.length > 1 && (
        <div className="gallery-thumbnails">
          {images.map((img, index) => (
            <button
              key={index}
              type="button"
              className={`gallery-thumb ${index === activeIndex ? 'active' : ''}`}
              onClick={() => setActiveIndex(index)}
              aria-label={`View image ${index + 1}`}
            >
              <img
                src={img}
                alt={`${productName} thumbnail ${index + 1}`}
                width={80}
                height={80}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
