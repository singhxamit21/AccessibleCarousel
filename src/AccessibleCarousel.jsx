import React, { useRef, useState, useEffect } from "react";
import Slider from "react-slick";
import "./carousel.css";

const slides = [
  { id: 1, src: "https://picsum.photos/id/1015/800/400", alt: "Mountain view" },
  { id: 2, src: "https://picsum.photos/id/1016/800/400", alt: "Forest with sunlight" },
  { id: 3, src: "https://picsum.photos/id/1018/800/400", alt: "River flowing through valley" },
];

export default function AccessibleCarousel() {
  const sliderRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const settings = {
    dots: true,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    autoplay: false,
    beforeChange: (oldIndex, newIndex) => setCurrentSlide(newIndex),
  };

 
  useEffect(() => {
    const liveRegion = document.getElementById("carousel-status");
    if (liveRegion) {
      liveRegion.textContent = `Item ${currentSlide + 1} of ${slides.length}: ${slides[currentSlide].alt}`;
    }
  }, [currentSlide]);

  const handleKeyDown = (e) => {
    if (!sliderRef.current) return;
    if (e.key === "ArrowRight") {
      sliderRef.current.slickNext();
    } else if (e.key === "ArrowLeft") {
      sliderRef.current.slickPrev();
    }
  };

  return (
    <div
      className="carousel-container"
      role="region"
      aria-roledescription="carousel"
      aria-label="Nature photo carousel"
      tabIndex="0"
      onKeyDown={handleKeyDown}
    >
      <p id="carousel-status" className="sr-only" aria-live="polite"></p>

      <Slider ref={sliderRef} {...settings}>
        {slides.map((slide, index) => (
          <div key={slide.id}>
            <img
              src={slide.src}
              alt={slide.alt}
              aria-label={`Slide ${index + 1} of ${slides.length}: ${slide.alt}`}
            />
          </div>
        ))}
      </Slider>

      <div className="carousel-controls">
        <button
          onClick={() => sliderRef.current.slickPrev()}
          aria-label="Previous Slide"
        >
          Previous
        </button>
        <span aria-hidden="true">
          {currentSlide + 1} / {slides.length}
        </span>
        <button
          onClick={() => sliderRef.current.slickNext()}
          aria-label="Next Slide"
        >
          Next
        </button>
      </div>
    </div>
  );
}
