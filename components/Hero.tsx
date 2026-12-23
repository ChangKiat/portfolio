import React, { useRef } from 'react';
import ContourField from './ContourField';

const Hero: React.FC = () => {
  const portraitRef = useRef<HTMLImageElement>(null);

  return (
    <section id="home" className="relative isolate min-h-svh flex items-center overflow-hidden cursor-crosshair">
      <ContourField anchorRef={portraitRef} />
      {/* Quiet the map behind the text and fade it into the page */}
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(to_top,var(--bg)_30%,transparent_75%)] md:bg-[linear-gradient(to_right,var(--bg)_12%,transparent_62%)]" />
      <div className="absolute inset-x-0 bottom-0 h-32 pointer-events-none bg-gradient-to-t from-[var(--bg)] to-transparent" />

      <div className="relative w-full max-w-6xl mx-auto px-6 lg:px-8 pt-28 pb-20 flex flex-col-reverse md:flex-row md:items-center md:justify-between gap-12">
        <div className="max-w-2xl">
          <h1 className="text-[clamp(3.25rem,9vw,7rem)] font-semibold tracking-[-0.045em] leading-[0.92] mb-7">
            Chang Kiat
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-xl mb-9 leading-relaxed">
            Senior Software Engineer with 8+ years building and modernizing enterprise systems.
            Strong in Java, Go, React, and AWS, from backend services to full product cycles.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--bg)] px-7 py-3 rounded-lg font-semibold transition-colors"
            >
              View projects
            </a>
            <a
              href="#contact"
              className="bg-[var(--bg)]/70 border border-slate-600 hover:border-[var(--accent)] hover:text-[var(--accent)] px-7 py-3 rounded-lg font-semibold transition-colors"
            >
              Get in touch
            </a>
          </div>
          <p className="mt-10 text-sm text-[var(--muted)]">Click anywhere on the map to raise a peak.</p>
        </div>

        <img
          ref={portraitRef}
          src="/images/profile.jpg"
          alt="Chang Kiat"
          className="w-40 h-40 md:w-64 md:h-64 lg:w-72 lg:h-72 md:mr-6 lg:mr-12 shrink-0 rounded-full object-cover object-[50%_28%] ring-2 ring-[var(--summit)] ring-offset-8 ring-offset-[var(--bg)]"
        />
      </div>
    </section>
  );
};

export default Hero;
