import React, { useState, useEffect, useCallback } from 'react';
import { InterestImage } from '../types';

interface InterestCarouselProps {
  images: InterestImage[];
  title: string;
  onOpenLightbox: (index: number) => void;
}

const InterestCarousel: React.FC<InterestCarouselProps> = ({ images, title, onOpenLightbox }) => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const goTo = useCallback((next: number) => {
    setIndex((next + images.length) % images.length);
  }, [images.length]);

  const goPrev = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    goTo(index - 1);
  }, [goTo, index]);

  const goNext = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    goTo(index + 1);
  }, [goTo, index]);

  useEffect(() => {
    if (paused || images.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [paused, images.length, index]);

  if (!images.length) return null;

  const current = images[index];

  return (
    <div
      className="relative w-full h-full group/carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {images.map((img, i) => (
        <div
          key={img.url}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            i === index ? 'opacity-100 z-[1]' : 'opacity-0 z-0'
          }`}
        >
          <img
            src={img.url}
            loading="lazy"
            alt={`${title} — ${img.caption || `photo ${i + 1}`}`}
            className={`w-full h-full object-cover ${i === index ? 'ken-burns' : ''}`}
          />
        </div>
      ))}

      <div className="absolute inset-0 z-[2] bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent pointer-events-none" />

      <button
        type="button"
        onClick={() => onOpenLightbox(index)}
        className="absolute inset-0 z-[3] cursor-zoom-in"
        aria-label={`Open ${title} gallery`}
      />

      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={goPrev}
            className="absolute left-3 top-1/2 -translate-y-1/2 z-[4] w-9 h-9 rounded-full glass flex items-center justify-center text-white opacity-100 md:opacity-0 md:group-hover/carousel:opacity-100 transition-opacity hover:text-[var(--accent)]"
            aria-label="Previous photo"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            type="button"
            onClick={goNext}
            className="absolute right-3 top-1/2 -translate-y-1/2 z-[4] w-9 h-9 rounded-full glass flex items-center justify-center text-white opacity-100 md:opacity-0 md:group-hover/carousel:opacity-100 transition-opacity hover:text-[var(--accent)]"
            aria-label="Next photo"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </>
      )}

      <div className="absolute bottom-4 left-4 right-4 z-[4] flex items-end justify-between gap-3 pointer-events-none">
        {current.caption && (
          <span className="text-sm font-medium text-white/90 drop-shadow">{current.caption}</span>
        )}
        {images.length > 1 && (
          <div className="flex gap-1.5 ml-auto pointer-events-auto">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIndex(i);
                }}
                className={`h-1.5 rounded-full transition-all ${
                  i === index
                    ? 'w-5 bg-[var(--accent)]'
                    : 'w-1.5 bg-white/40 hover:bg-white/70'
                }`}
                aria-label={`Go to photo ${i + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default InterestCarousel;
