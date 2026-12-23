import React, { useEffect, useState } from 'react';
import { projects } from '../data';
import { SHOW_PROJECT_EVENT, askAssistant } from '../lib/actions';

const FILTERS: { label: string; tags: string[] | null }[] = [
  { label: 'All', tags: null },
  { label: 'AI', tags: ['Generative AI', 'RAG'] },
  { label: 'Web', tags: ['Vite', 'Next.js', 'React'] },
  { label: 'Backend', tags: ['gRPC', 'Express', 'Python'] },
];

const Projects: React.FC = () => {
  const [filter, setFilter] = useState(FILTERS[0]);
  const [flash, setFlash] = useState<string | null>(null);

  useEffect(() => {
    const onShow = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      setFilter(FILTERS[0]);
      setFlash(id);
      requestAnimationFrame(() => requestAnimationFrame(() => document.getElementById(`project-${id}`)?.scrollIntoView()));
    };
    window.addEventListener(SHOW_PROJECT_EVENT, onShow);
    return () => window.removeEventListener(SHOW_PROJECT_EVENT, onShow);
  }, []);

  useEffect(() => {
    if (!flash) return;
    const timer = window.setTimeout(() => setFlash(null), 3000);
    return () => window.clearTimeout(timer);
  }, [flash]);

  const shown = projects.filter((p) => !filter.tags || p.tags.some((t) => filter.tags!.includes(t)));

  return (
    <section id="projects" className="py-24">
      <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="section-title mb-4">Featured work</h2>
          <p className="text-[var(--muted)] text-lg max-w-md">Things I built to solve a problem or to learn how something works.</p>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button
              key={f.label}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold border transition-colors ${
                filter === f
                  ? 'bg-[var(--accent)] border-[var(--accent)] text-[var(--bg)]'
                  : 'border-slate-700 hover:border-[var(--accent)] hover:text-[var(--accent)]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {shown.map((project) => {
          const url = project.link ?? project.githubUrl;
          return (
            <article
              key={project.id}
              id={`project-${project.id}`}
              data-scroll-target
              className={`group flex flex-col rounded-2xl overflow-hidden bg-[var(--surface)] border border-slate-800 hover:border-[var(--accent)]/50 transition-colors duration-300 ${flash === project.id ? 'project-flash' : ''}`}
            >
              <a href={url} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true" className="block h-48 overflow-hidden">
                <img
                  src={project.imageUrl}
                  alt=""
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </a>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-semibold mb-1">{project.title}</h3>
                <p className="text-sm text-[var(--accent)] mb-3">{project.tags.join(', ')}</p>
                <p className="text-[var(--muted)] text-sm leading-relaxed mb-5">{project.description}</p>
                <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent)] underline underline-offset-4 decoration-slate-600">
                      Live site
                    </a>
                  )}
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent)] underline underline-offset-4 decoration-slate-600">
                      GitHub
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => askAssistant(`Tell me about the ${project.title} project.`)}
                    className="hover:text-[var(--accent)] underline underline-offset-4 decoration-slate-600"
                  >
                    Ask my AI twin
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default Projects;
