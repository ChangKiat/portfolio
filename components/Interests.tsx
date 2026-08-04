import React, { useState } from 'react';
import { Interest, InterestImage } from '../types';
import InterestCarousel from './InterestCarousel';
import ImageLightbox from './ImageLightbox';

const interests: Interest[] = [
  {
    title: 'Travel',
    description: 'Exploring the unknown. From the bustling streets of Tokyo to the quiet fjords of Norway.',
    icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z',
    images: [
      { url: '/images/china.jpg', caption: 'China' },
      { url: '/images/poland.jpg', caption: 'Poland' },
      { url: '/images/newzeland.jpg', caption: 'New Zealand' },
      { url: '/images/my.jpg', caption: 'Malaysia' },
    ],
  },
  {
    title: 'Music',
    description: 'The soundtrack to my code. My favorite Lo-fi and Jazz beats to keep the flow state going.',
    icon: 'M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3',
    youtubeId: 'jfKfPfyJRdk',
  },
  {
    title: 'Sport',
    description: 'Climbing and swimming. Pushing physical limits helps maintain mental clarity.',
    icon: 'M13 10V3L4 14h7v7l9-11h-7z',
    images: [
      { url: '/images/genting.jpeg', caption: 'Genting' },
      { url: '/images/snowMoutain.jpg', caption: 'Snow mountain' },
      { url: '/images/ranjani.jpeg', caption: 'Ranjani' },
      { url: '/images/kk.jpeg', caption: 'Kota Kinabalu' },
    ],
  },
  {
    title: 'Handmade',
    description: 'Crafting with my hands. Woodworking and leather crafting allow me to build physical things.',
    icon: 'M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z',
    images: [
      { url: '/images/cup.jpg', caption: 'Cup' },
      { url: '/images/bear.jpeg', caption: 'Bear' },
    ],
  },
];

const Interests: React.FC = () => {
  const [lightbox, setLightbox] = useState<{ images: InterestImage[]; index: number; title: string } | null>(null);

  return (
    <section id="interests" className="py-24">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold mb-4 gradient-text">Beyond the Code</h2>
        <p className="text-[var(--muted)] max-w-xl mx-auto">
          Life is more than just logic. Here's what keeps me inspired and balanced when I'm away from the keyboard.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {interests.map((item, i) => (
          <div
            key={i}
            className="group relative flex flex-col bg-[var(--surface)]/40 rounded-3xl overflow-hidden border border-slate-800 hover:border-[var(--accent)]/30 transition-all duration-500 shadow-xl"
          >
            <div className="h-72 relative overflow-hidden bg-slate-800">
              {item.youtubeId ? (
                <div className="w-full h-full bg-slate-900">
                  <iframe
                    className="w-full h-full opacity-90"
                    src={`https://www.youtube.com/embed/${item.youtubeId}?autoplay=0&mute=1&controls=0&modestbranding=1`}
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                  <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
                </div>
              ) : item.images ? (
                <InterestCarousel
                  images={item.images}
                  title={item.title}
                  onOpenLightbox={(index) =>
                    setLightbox({ images: item.images!, index, title: item.title })
                  }
                />
              ) : null}

              <div className="absolute top-4 left-4 w-12 h-12 rounded-2xl glass flex items-center justify-center text-[var(--accent)] group-hover:text-[var(--accent-hover)] group-hover:scale-110 transition-all z-10 pointer-events-none">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={item.icon} />
                </svg>
              </div>
            </div>

            <div className="p-8">
              <h3 className="text-2xl font-bold text-slate-100 mb-3">{item.title}</h3>
              <p className="text-[var(--muted)] leading-relaxed mb-6 text-sm md:text-base">{item.description}</p>

              {item.youtubeId ? (
                <a
                  href={`https://www.youtube.com/watch?v=${item.youtubeId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors bg-[var(--accent)]/10 px-4 py-2 rounded-full"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
                  </svg>
                  Listen to my playlist
                </a>
              ) : item.images ? (
                <button
                  type="button"
                  onClick={() => setLightbox({ images: item.images!, index: 0, title: item.title })}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors bg-[var(--accent)]/10 px-4 py-2 rounded-full"
                >
                  View gallery · {item.images.length} photos
                </button>
              ) : null}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 text-center">
        <p className="text-slate-500 italic text-sm">
          "Creativity is intelligence having fun." – Albert Einstein
        </p>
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
