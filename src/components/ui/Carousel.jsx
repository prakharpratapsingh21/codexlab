"use client";
import { useState, useEffect, useRef } from "react";
import { motion, useMotionValue } from "framer-motion";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function Carousel({
  children,
  autoplay = true,
  interval = 4000,
  slidesToShow = { mobile: 1, tablet: 2, desktop: 3, wide: 4 }
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [width, setWidth] = useState(0);
  const [maxIndex, setMaxIndex] = useState(0);
  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const dragX = useMotionValue(0);

  const totalSlides = children.length;

  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current && trackRef.current) {
        const containerWidth = containerRef.current.offsetWidth;
        const trackWidth = trackRef.current.scrollWidth;
        setWidth(containerWidth);

        // Determine visible count
        let visibleCount = slidesToShow.mobile;
        if (window.innerWidth >= 1280) visibleCount = slidesToShow.wide;
        else if (window.innerWidth >= 1024) visibleCount = slidesToShow.desktop;
        else if (window.innerWidth >= 768) visibleCount = slidesToShow.tablet;

        const maxIdx = Math.max(0, totalSlides - visibleCount);
        setMaxIndex(maxIdx);
        // Correct index if it overflows after resize
        setCurrentIndex((prev) => Math.min(prev, maxIdx));
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [totalSlides, slidesToShow]);

  // Autoplay effect
  useEffect(() => {
    if (!autoplay || maxIndex === 0) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => {
        if (prev >= maxIndex) {
          return 0;
        }
        return prev + 1;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [autoplay, interval, maxIndex]);

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
  };

  // Drag handler fallback
  const handleDragEnd = () => {
    const x = dragX.get();
    const threshold = 50;

    if (x < -threshold && currentIndex < maxIndex) {
      handleNext();
    } else if (x > threshold && currentIndex > 0) {
      handlePrev();
    }
    dragX.set(0); // reset position
  };

  const getSlideWidthClass = () => {
    return "w-full md:w-1/2 lg:w-1/3 xl:w-1/4 shrink-0 px-3";
  };

  return (
    <div className="relative w-full" ref={containerRef}>
      {/* Navigation Buttons */}
      {maxIndex > 0 && (
        <div className="absolute -top-16 right-0 flex items-center gap-2">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="w-10 h-10 rounded-xl border border-glass-border bg-dark-bg/60 text-gray-400 hover:text-white hover:border-primary flex items-center justify-center transition-colors disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
            aria-label="Previous slides"
          >
            <FaChevronLeft size={12} />
          </button>
          <button
            onClick={handleNext}
            disabled={currentIndex >= maxIndex}
            className="w-10 h-10 rounded-xl border border-glass-border bg-dark-bg/60 text-gray-400 hover:text-white hover:border-primary flex items-center justify-center transition-colors disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
            aria-label="Next slides"
          >
            <FaChevronRight size={12} />
          </button>
        </div>
      )}

      {/* Slider Viewport */}
      <div className="overflow-hidden w-full cursor-grab active:cursor-grabbing">
        <motion.div
          ref={trackRef}
          className="flex"
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          style={{ x: dragX }}
          onDragEnd={handleDragEnd}
          animate={{ x: `-${(currentIndex * (width / (totalSlides - maxIndex || 1)))}px` }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          {children.map((child, idx) => (
            <div key={idx} className={getSlideWidthClass()}>
              {child}
            </div>
          ))}
        </motion.div>
      </div>

      {/* Pagination indicators */}
      {maxIndex > 0 && (
        <div className="flex items-center justify-center gap-1.5 mt-8">
          {[...Array(maxIndex + 1)].map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                currentIndex === idx ? "bg-primary w-6" : "bg-gray-700 w-1.5"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
