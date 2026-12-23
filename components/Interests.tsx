import React, { Suspense, lazy, useState } from 'react';
import { InterestImage } from '../types';
import InterestCarousel from './InterestCarousel';
import ImageLightbox from './ImageLightbox';
import { ADVENTURE_PINS } from '../data';

const AdventuresMap = lazy(() => import('./AdventuresMap'));

const YOUTUBE_ID = 'TWHy8Iw6aiI';
const YOUTUBE_LIST = 'LRYRlsrP46SwUbRl11Bt6w1V2UJYyQ_mZRyPF';
const YOUTUBE_WATCH_URL = `https://www.youtube.com/watch?v=${YOUTUBE_ID}&list=${YOUTUBE_LIST}`;

const handmadeImages: InterestImage[] = [
  { url: '/images/cup.jpg', caption: 'Cup' },
  { url: '/images/bear.jpeg', caption: 'Bear' },
  { url: '/images/handmade-keycaps.png', caption: 'Artisan keycaps' },
  { url: '/images/handmade-wagashi.png', caption: 'Wagashi' },
  { url: '/images/handmade-klepon.png', caption: 'Klepon' },
];

const adventureGallery: InterestImage[] = ADVENTURE_PINS.map((pin) => ({
  url: pin.url,
  caption: pin.caption,
}));

const Interests: React.FC = () => {
  const [lightbox, setLightbox] = useState<{ images: InterestImage[]; index: number; title: string } | null>(null);
  const [musicPlaying, setMusicPlaying] = useState(false);

  return (
    <section id="interests" className="py-24">
      <div className="mb-12">
        <h2 className="section-title mb-4">Beyond the Code</h2>
        <p className="text-[var(--muted)] max-w-xl">
          Adventures on the map, music for deep work, and things I make with my hands.
        </p>
      </div>

      <Suspense fallback={<div className="h-[560px] mb-14 rounded-3xl bg-[var(--surface)]" />}>
        <AdventuresMap
          onOpenLightbox={(index) =>
            setLightbox({ images: adventureGallery, index, title: 'Adventures' })
          }
        />
      </Suspense>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10">
        {/* Music — wider */}
        <div className="lg:col-span-3 group relative flex flex-col bg-[var(--surface)]/40 rounded-3xl overflow-hidden border border-slate-800 hover:border-[var(--accent)]/30 transition-all duration-500 shadow-xl">
          <div className="h-72 md:h-80 relative overflow-hidden bg-slate-900">
            {musicPlaying ? (
              <iframe
                className="w-full h-full"
                src={`https://www.youtube.com/embed/${YOUTUBE_ID}?list=${YOUTUBE_LIST}&autoplay=1&controls=1&modestbranding=1`}
                title="Music playlist"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <button
                type="button"
                onClick={() => setMusicPlaying(true)}
                className="relative w-full h-full block text-left"
                aria-label="Play music playlist"
              >
                <img
                  src={`https://img.youtube.com/vi/${YOUTUBE_ID}/hqdefault.jpg`}
                  alt="Music playlist cover"
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="w-16 h-16 rounded-full bg-[var(--accent)] text-[var(--bg)] flex items-center justify-center shadow-xl shadow-[var(--accent)]/20 group-hover:scale-110 transition-transform">
                    <svg className="w-7 h-7 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                </div>
              </button>
            )}
          </div>

          <div className="p-7 md:p-8">
            <h3 className="text-2xl font-bold text-slate-100 mb-2">Music</h3>
            <p className="text-[var(--muted)] leading-relaxed mb-5 text-sm md:text-base">
              The soundtrack to my code — lo-fi and jazz beats for flow state.
            </p>
            <a
              href={YOUTUBE_WATCH_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors bg-[var(--accent)]/10 px-4 py-2 rounded-full"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
              </svg>
              Listen to my playlist
            </a>
          </div>
        </div>

        {/* Handmade — narrower film-strip */}
        <div className="lg:col-span-2 group relative flex flex-col bg-[var(--surface)]/40 rounded-3xl overflow-hidden border border-slate-800 hover:border-[var(--accent)]/30 transition-all duration-500 shadow-xl">
          <div className="h-80 md:h-[22rem] relative overflow-hidden bg-slate-800">
            <InterestCarousel
              images={handmadeImages}
              title="Handmade"
              onOpenLightbox={(index) =>
                setLightbox({ images: handmadeImages, index, title: 'Handmade' })
              }
            />
          </div>

          <div className="p-6">
            <h3 className="text-xl font-bold text-slate-100 mb-2">Handmade</h3>
            <p className="text-[var(--muted)] leading-relaxed mb-4 text-sm">
              Crafts and kitchen experiments — keycaps, sweets, and things made by hand.
            </p>
            <button
              type="button"
              onClick={() => setLightbox({ images: handmadeImages, index: 0, title: 'Handmade' })}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors bg-[var(--accent)]/10 px-4 py-2 rounded-full"
            >
              View gallery · {handmadeImages.length} photos
            </button>
          </div>
        </div>
      </div>

      {lightbox && (
        <ImageLightbox
          images={lightbox.images}
          index={lightbox.index}
          title={lightbox.title}
          onClose={() => setLightbox(null)}
          onChangeIndex={(index) => setLightbox((prev) => (prev ? { ...prev, index } : null))}
        />
      )}
    </section>
  );
};

export default Interests;
