import React, { useEffect, useRef, useState } from 'react';
import { experiences } from '../data';
import { OPEN_JOB_EVENT, askAssistant } from '../lib/actions';

const W = 1000;
const H = 280;
const startYear = (period: string) => Number(period.slice(0, 4));
const first = startYear(experiences[experiences.length - 1].period);
const latest = startYear(experiences[0].period);

// Horizontal position is the real start year. Height only shows order, it isn't a score.
const camps = experiences.map((e, i) => ({
  x: 50 + ((startYear(e.period) - first) / (latest - first)) * 890,
  y: 45 + (i / (experiences.length - 1)) * 180,
  year: startYear(e.period),
}));

const route = [...camps].reverse();
const ridge = route.reduce((d, p, i) => {
  if (i === 0) return `M0,${H - 20} Q20,${p.y + 6} ${p.x},${p.y}`;
  const prev = route[i - 1];
  const w = p.x - prev.x;
  // Dip slightly after each camp before climbing to the next.
  return `${d} C${prev.x + w * 0.4},${prev.y + 16} ${p.x - w * 0.4},${p.y + 14} ${p.x},${p.y}`;
}, '') + ` Q${W - 20},${camps[0].y + 4} ${W},${camps[0].y + 26}`;

const Experience: React.FC = () => {
  const [open, setOpen] = useState<number | null>(0);
  const [reached, setReached] = useState(0);
  // Jumps from other sections skip the accordion animation so the scroll target doesn't move.
  const [jumped, setJumped] = useState(false);
  const listRef = useRef<HTMLOListElement>(null);

  const select = (i: number, jump = false) => {
    setJumped(jump);
    setOpen(i);
    setReached(i);
  };

  useEffect(() => {
    const onOpen = (e: Event) => {
      const i = (e as CustomEvent<number>).detail;
      select(i, true);
      requestAnimationFrame(() => requestAnimationFrame(() => listRef.current?.children[i]?.scrollIntoView()));
    };
    window.addEventListener(OPEN_JOB_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_JOB_EVENT, onOpen);
  }, []);

  return (
    <section id="experience" className="py-24">
      <h2 className="section-title mb-4">Career path</h2>
      <p className="text-[var(--muted)] text-lg max-w-xl mb-10">
        Six camps since 2017. Pick one to see what I worked on there.
      </p>

      <div className="relative h-52 md:h-72 mb-8">
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 w-full h-full">
          <defs>
            <linearGradient id="strata" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#3dd6c6" stopOpacity="0.14" />
              <stop offset="1" stopColor="#3dd6c6" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={`${ridge} V${H} H0 Z`} fill="url(#strata)" />
          {[0.84, 0.68, 0.52, 0.36, 0.2].map((s) => (
            <path key={s} d={ridge} transform={`translate(0 ${H * (1 - s)}) scale(1 ${s})`} fill="none" stroke="#3dd6c6" strokeOpacity={0.05 + s * 0.2} vectorEffect="non-scaling-stroke" />
          ))}
          <path d={ridge} fill="none" stroke="#33485a" strokeWidth={2} vectorEffect="non-scaling-stroke" />
        </svg>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full transition-[clip-path] duration-700 ease-out"
          style={{ clipPath: `inset(0 ${100 - camps[reached].x / 10}% 0 0)` }}
        >
          <path d={ridge} fill="none" stroke="var(--summit)" strokeWidth={3} vectorEffect="non-scaling-stroke" />
        </svg>
        {camps.map((c, i) => (
          <button
            key={i}
            type="button"
            onClick={() => select(i)}
            aria-label={`${experiences[i].company}, ${experiences[i].period}`}
            aria-pressed={reached === i}
            className="group absolute w-9 md:w-14 h-16 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
            style={{ left: `${c.x / 10}%`, top: `${(c.y / H) * 100}%` }}
          >
            <span
              className={`block rounded-full border-2 transition-all duration-300 ${
                reached === i
                  ? 'w-5 h-5 bg-[var(--summit)] border-[var(--bg)] ring-2 ring-[var(--summit)]'
                  : 'w-3.5 h-3.5 bg-[var(--bg)] border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:scale-125'
              }`}
            />
            <span className={`absolute top-full -mt-3 text-xs md:text-sm tabular-nums ${reached === i ? 'text-[var(--summit)] font-semibold' : 'text-[var(--muted)]'}`}>
              {c.year}
            </span>
          </button>
        ))}
      </div>

      <ol ref={listRef} className="border-t border-slate-800">
        {experiences.map((exp, i) => {
          const isOpen = open === i;
          return (
            <li key={exp.company} data-scroll-target className="border-b border-slate-800">
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`job-${i}`}
                  onClick={() => {
                    if (!isOpen) return select(i);
                    setJumped(false);
                    setOpen(null);
                  }}
                  className="group w-full text-left py-5 grid grid-cols-[1fr_auto] md:grid-cols-[9rem_1fr_auto] items-baseline gap-x-6 gap-y-1"
                >
                  <span className="col-span-2 md:col-span-1 text-sm text-[var(--muted)] tabular-nums">{exp.period}</span>
                  <span>
                    <span className={`text-xl font-semibold transition-colors group-hover:text-[var(--accent)] ${isOpen ? 'text-[var(--summit)]' : ''}`}>{exp.company}</span>
                    <span className="block text-[var(--muted)] font-normal">{exp.role}</span>
                  </span>
                  <span aria-hidden="true" className={`text-2xl font-light text-[var(--muted)] transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}>+</span>
                </button>
              </h3>
              <div
                id={`job-${i}`}
                inert={!isOpen}
                className={`grid ${jumped ? '' : 'transition-[grid-template-rows] duration-300'} ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
              >
                <div className="overflow-hidden md:pl-[10.5rem]">
                  <div className="pb-8 max-w-2xl">
                    <p className="text-slate-300 leading-relaxed mb-4">{exp.description}</p>
                    <ul className="list-disc pl-5 space-y-2 text-[var(--muted)] marker:text-[var(--accent)]">
                      {exp.achievements.map((a) => <li key={a}>{a}</li>)}
                    </ul>
                    <button
                      type="button"
                      onClick={() => askAssistant(`Tell me more about Chang Kiat's work at ${exp.company}.`)}
                      className="mt-5 text-sm font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)] underline underline-offset-4 decoration-[var(--accent)]/40"
                    >
                      Ask my AI twin about this job
                    </button>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
};

export default Experience;
