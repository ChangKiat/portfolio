import React, { useState } from 'react';
import { certs, experiences, projects } from '../data';
import { openJob, scrollToId, showProject } from '../lib/actions';

// Every tool here must appear in the `tags` of something in data.ts.
const groups = [
  { name: 'Backend', level: 90, tools: ['Java', 'Go', 'Spring', 'gRPC'] },
  { name: 'Databases', level: 85, tools: ['SQL', 'Stored procedures', 'Supabase'] },
  { name: 'Soft skills', level: 85, tools: ['Agile delivery', 'Client support'] },
  { name: 'GenAI', level: 65, tools: ['Generative AI', 'LangChain', 'RAG'] },
  { name: 'DevOps', level: 70, tools: ['AWS', 'Git'] },
  { name: 'Frontend', level: 70, tools: ['React', 'TypeScript', 'Next.js'] },
];
const PLATFORM = { name: 'Platforms', tools: ['Guidewire', 'Node-RED'] };

const SIZE = 400;
const RADIUS = 135;
const point = (i: number, r: number) => {
  const angle = (i / groups.length) * Math.PI * 2 - Math.PI / 2;
  return [SIZE / 2 + Math.cos(angle) * r, SIZE / 2 + Math.sin(angle) * r] as const;
};
const ring = (r: (i: number) => number) => groups.map((_, i) => point(i, r(i)).join(',')).join(' ');

const Skills: React.FC = () => {
  const [tool, setTool] = useState('Java');

  const jobs = experiences.map((e, i) => ({ ...e, i })).filter((e) => e.tags.includes(tool));
  const built = projects.filter((p) => p.tags.includes(tool));
  const earned = certs.filter((c) => c.tags.includes(tool));
  const rows = [
    ...jobs.map((j) => ({ key: `j${j.i}`, kind: 'Job', title: j.company, note: j.period, go: () => openJob(j.i) })),
    ...built.map((p) => ({ key: `p${p.id}`, kind: 'Project', title: p.title, note: p.tags.join(', '), go: () => showProject(p.id) })),
    ...earned.map((c) => ({ key: c.name, kind: 'Certificate', title: c.name, note: c.date, go: () => scrollToId('certifications') })),
  ];

  return (
    <section id="skills" className="py-24">
      <h2 className="section-title mb-4">Skillset</h2>
      <p className="text-[var(--muted)] text-lg mb-12 max-w-xl">Pick a skill to see where I've actually used it.</p>

      <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] gap-10 lg:gap-16 items-start">
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="w-full max-w-md mx-auto" role="img"
          aria-label={`Self-rated levels out of 100: ${groups.map((g) => `${g.name} ${g.level}`).join(', ')}`}>
          {[0.2, 0.4, 0.6, 0.8, 1].map((s) => (
            <polygon key={s} points={ring(() => RADIUS * s)} fill="none" stroke="#263442" />
          ))}
          <polygon points={ring((i) => (RADIUS * groups[i].level) / 100)} fill="var(--accent)" fillOpacity={0.16} stroke="var(--accent)" strokeWidth={2} strokeLinejoin="round" />
          {groups.map((g, i) => {
            const on = g.tools.includes(tool);
            const [x, y] = point(i, (RADIUS * g.level) / 100);
            const [lx, ly] = point(i, RADIUS + 26);
            return (
              <g key={g.name}>
                {on && <line x1={SIZE / 2} y1={SIZE / 2} x2={x} y2={y} stroke="var(--summit)" strokeWidth={2} />}
                <circle cx={x} cy={y} r={on ? 7 : 4} fill={on ? 'var(--summit)' : 'var(--accent)'} className="transition-all duration-300" />
                <text x={lx} y={ly} textAnchor="middle" fontSize={14} fontWeight={on ? 600 : 400} fill={on ? 'var(--summit)' : 'var(--muted)'}>
                  {g.name}
                  <tspan x={lx} dy={17} fontSize={13}>{g.level}</tspan>
                </text>
              </g>
            );
          })}
        </svg>

        <div>
          <dl className="space-y-4">
            {[...groups, PLATFORM].map((g) => (
              <div key={g.name} className="sm:flex sm:items-baseline gap-4">
                <dt className="w-24 shrink-0 text-sm text-[var(--muted)] mb-2 sm:mb-0">{g.name}</dt>
                <dd className="flex flex-wrap gap-2">
                  {g.tools.map((t) => (
                    <button
                      key={t}
                      type="button"
                      aria-pressed={tool === t}
                      onClick={() => setTool(t)}
                      className={`px-3.5 py-2 rounded-lg text-sm font-medium border transition-colors ${
                        tool === t
                          ? 'bg-[var(--summit)] border-[var(--summit)] text-[var(--bg)]'
                          : 'border-slate-700 hover:border-[var(--accent)] hover:text-[var(--accent)]'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-sm text-[var(--muted)]">Also in the toolkit: MySQL, Docker.</p>

          <div className="mt-8 min-h-[19rem]" aria-live="polite">
            <h3 className="text-xl font-semibold mb-3">Where I used {tool}</h3>
            <ul className="border-t border-slate-800">
              {rows.map((r) => (
                <li key={r.key} className="border-b border-slate-800">
                  <button type="button" onClick={r.go} className="group w-full text-left py-3 flex items-baseline gap-4">
                    <span className="w-20 shrink-0 text-sm text-[var(--muted)]">{r.kind}</span>
                    <span className="flex-1 min-w-0">
                      <span className="block font-medium group-hover:text-[var(--accent)] transition-colors">{r.title}</span>
                      <span className="block text-sm text-[var(--muted)]">{r.note}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
