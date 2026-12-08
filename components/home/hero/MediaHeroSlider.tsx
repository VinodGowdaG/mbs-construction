
"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Slide = {
  type: "image" | "video";
  src: string;
  alt: string;
};

const slides: Slide[] = [
  {
    type: "image",
    src: "/images/home-slider/turnkey.webp",
    alt: "Turnkey Project Solutions by MBS Constructions",
  },
  {
    type: "image",
    src: "/images/home-slider/peb-building.webp",
    alt: "Pre-Engineered Steel Buildings by MBS Constructions",
  },
  {
    type: "image",
    src: "/images/home-slider/warehouse.webp",
    alt: "Industrial Warehouse Construction by MBS Constructions",
  },
  {
    type: "video",
    src: "/videos/home-slider/construction.mp4",
    alt: "MBS Constructions Project Execution",
  },
  {
    type: "image",
    src: "/images/home-slider/steel-fabrication.webp",
    alt: "Steel Fabrication Services by MBS Constructions",
  },
  {
    type: "video",
    src: "/videos/home-slider/roofing.mp4",
    alt: "MBS Industrial Roofing Solutions",
  },
];

export default function MediaHeroSlider() {
  const [current, setCurrent] = useState(0);

  const activeSlide = slides[current];

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const previousSlide = () => {
    setCurrent(
      (prev) => (prev - 1 + slides.length) % slides.length
    );
  };

  // Automatic slide transition
  useEffect(() => {
    const duration =
      slides[current].type === "video" ? 20000 : 7000;

    const timer = window.setTimeout(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, duration);

    return () => window.clearTimeout(timer);
  }, [current]);

  return (
    <section
      id="media-slider"
      aria-label="MBS Constructions project showcase"
      className="
        relative isolate w-full
        aspect-video
        overflow-hidden bg-white/95
        max-h-[80svh]
      "
    >
      {/* IMAGE AND VIDEO DISPLAY */}

      <div className="absolute inset-0 overflow-hidden">
        {activeSlide.type === "video" ? (
          <video
            key={activeSlide.src}
            autoPlay
            muted
            playsInline
            preload="metadata"
            onEnded={nextSlide}
            aria-label={activeSlide.alt}
            className="
              absolute inset-0 block
              h-full w-full
              object-contain object-center
            "
          >
            <source
              src={activeSlide.src}
              type="video/mp4"
            />
          </video>
        ) : (
          <img
            key={activeSlide.src}
            src={activeSlide.src}
            alt={activeSlide.alt}
            className="
              absolute inset-0 block
              h-full w-full
              object-contain object-center
            "
          />
        )}
      </div>

      {/* PREVIOUS BUTTON */}

      <button
        type="button"
        onClick={previousSlide}
        aria-label="Previous slide"
        className="
          absolute left-3 top-1/2 z-20
          flex h-9 w-9
          -translate-y-1/2
          items-center justify-center
          rounded-full
          border border-white/40
          bg-black/30 text-white
          backdrop-blur-sm
          transition-all duration-300
          hover:bg-[#D62828]
          md:left-6 md:h-12 md:w-12
        "
      >
        <ChevronLeft className="h-5 w-5 md:h-6 md:w-6" />
      </button>

      {/* NEXT BUTTON */}

      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next slide"
        className="
          absolute right-3 top-1/2 z-20
          flex h-9 w-9
          -translate-y-1/2
          items-center justify-center
          rounded-full
          border border-white/40
          bg-black/30 text-white
          backdrop-blur-sm
          transition-all duration-300
          hover:bg-[#D62828]
          md:right-6 md:h-12 md:w-12
        "
      >
        <ChevronRight className="h-5 w-5 md:h-6 md:w-6" />
      </button>

      {/* SLIDE INDICATORS */}

      <div
        className="
          absolute inset-x-0 bottom-2 z-20
          flex items-center justify-center
          gap-2 md:bottom-5
        "
      >
        {slides.map((slide, index) => (
          <button
            key={slide.src}
            type="button"
            onClick={() => setCurrent(index)}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={
              current === index ? "true" : undefined
            }
            className="flex h-8 items-center justify-center"
          >
            <span
              className={`
                block h-1.5 rounded-full
                shadow-md transition-all duration-300
                md:h-2
                ${
                  current === index
                    ? "w-8 bg-[#D62828] md:w-10"
                    : "w-2 bg-white/80 md:w-3"
                }
              `}
            />
          </button>
        ))}
      </div>
    </section>
  );
}
