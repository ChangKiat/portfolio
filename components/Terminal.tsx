import React, { useEffect, useRef, useState } from 'react';
import { certs, experiences, projects } from '../data';
import { askAssistant, openJob, scrollToId, showProject } from '../lib/actions';

type Line = { text: string; tone?: 'input' | 'dim' | 'accent' | 'error' };

const SECTIONS = ['about', 'skills', 'experience', 'certifications', 'projects', 'interests', 'contact'];
const REPO = 'https://github.com/ChangKiat/portfolio';
const SUGGESTIONS = ['whoami', 'work', 'projects', 'show me the code', 'help'];

const HELP: [string, string][] = [
  ['whoami', 'the short version'],
  ['work', 'list my jobs'],
  ['job <n>', 'jump to one'],
  ['projects', 'list what I built'],
  ['open <n>', 'jump to one'],
  ['certs', 'list certificates'],
  ['ask <text>', 'ask my AI twin'],
  ['goto <place>', SECTIONS.join(', ')],
  ['clear', 'wipe the screen'],
];
const COMMANDS = [...HELP.map(([c]) => c.split(' ')[0]), 'show me the code'];

const INTRO: Line[] = [
  { text: 'Talk is cheap. Type a command, or tap one below.', tone: 'dim' },
];

const numbered = (rows: string[]): Line[] => rows.map((r, i) => ({ text: `${i + 1}  ${r}` }));

/** Runs a command. Returns the lines to print, or null to clear the screen. */
const run = (raw: string): Line[] | null => {
  const [word, ...rest] = raw.split(/\s+/);
  const cmd = word.toLowerCase();
  const arg = rest.join(' ');
  const pick = <T,>(list: T[]): T | undefined => (/^\d+$/.test(arg) ? list[Number(arg) - 1] : undefined);

  if (raw.toLowerCase() === 'show me the code') {
    window.open(REPO, '_blank', 'noopener');
    return [{ text: 'Gladly. Opening the source of this page:', tone: 'accent' }, { text: REPO }];
  }
  switch (cmd) {
    case 'help':
      return HELP.map(([c, d]) => ({ text: `${c.padEnd(13)} ${d}` }));
    case 'whoami':
      return [
        { text: 'Chang Kiat, Senior Software Engineer', tone: 'accent' },
        { text: 'Java, Go, React, SQL. Malaysia.' },
        { text: 'Exploring the edge of AI, and always trying a new thing.' },
      ];
    case 'work':
      return [
        ...numbered(experiences.map((e) => `${e.period.padEnd(15)}${e.role}, ${e.company}`)),
        { text: 'Type "job 1" to read about one.', tone: 'dim' },
      ];
    case 'job': {
      const job = pick(experiences);
      if (!job) return [{ text: `Pick a number from 1 to ${experiences.length}, like "job 2".`, tone: 'error' }];
      openJob(experiences.indexOf(job));
      return [{ text: `Going to ${job.company}.`, tone: 'accent' }];
    }
    case 'projects':
      return [
        ...numbered(projects.map((p) => `${p.title}  [${p.tags.join(', ')}]`)),
        { text: 'Type "open 5" to see one.', tone: 'dim' },
      ];
    case 'open': {
      const project = pick(projects);
      if (!project) return [{ text: `Pick a number from 1 to ${projects.length}, like "open 5".`, tone: 'error' }];
      showProject(project.id);
      return [{ text: `Going to ${project.title}.`, tone: 'accent' }];
    }
    case 'certs':
      return certs.map((c) => ({ text: `${c.date.padEnd(10)}${c.name}` }));
    case 'ask':
      if (!arg) return [{ text: 'Add a question, like "ask what is he learning now?"', tone: 'error' }];
      askAssistant(arg);
      return [{ text: 'Passed to my AI twin. The answer is in the chat window.', tone: 'accent' }];
    case 'goto':
      if (!SECTIONS.includes(arg.toLowerCase())) return [{ text: `Places: ${SECTIONS.join(', ')}`, tone: 'error' }];
      scrollToId(arg.toLowerCase());
      return [{ text: `Going to ${arg.toLowerCase()}.`, tone: 'accent' }];
    case 'clear':
      return null;
    case 'sudo':
      return [{ text: 'Nice try. Permission is granted by email only.', tone: 'error' }];
    default:
      return [{ text: `"${word}" isn't a command here. Type "help" to see what is.`, tone: 'error' }];
  }
};

const TONES = {
  input: 'text-white',
  dim: 'text-[var(--muted)]',
  accent: 'text-[var(--accent)]',
  error: 'text-[var(--summit)]',
};

const Terminal: React.FC = () => {
  const [lines, setLines] = useState<Line[]>(INTRO);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState(0);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [lines]);

  const submit = (raw: string) => {
    const text = raw.trim();
    setInput('');
    if (!text) return;
    setHistory((h) => [...h, text]);
    setCursor(history.length + 1);
    const out = run(text);
    setLines((prev) => (out ? [...prev, { text: `$ ${text}`, tone: 'input' }, ...out] : []));
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault();
      const next = Math.max(0, Math.min(history.length, cursor + (e.key === 'ArrowUp' ? -1 : 1)));
      setCursor(next);
      setInput(history[next] ?? '');
    } else if (e.key === 'Tab' && !e.shiftKey && input) {
      const match = COMMANDS.find((c) => c.startsWith(input.toLowerCase()) && c !== input.toLowerCase());
      if (match) {
        e.preventDefault();
        setInput(match);
      }
    }
  };

  return (
    <div className="min-w-0">
      <div
        className="rounded-xl border border-slate-700 bg-[#070a0e] font-mono text-[13px] leading-relaxed focus-within:border-[var(--accent)]/60 transition-colors"
        onClick={() => {
          if (!window.getSelection()?.toString()) inputRef.current?.focus({ preventScroll: true });
        }}
      >
        <div ref={logRef} role="log" aria-label="Terminal output" className="h-72 overflow-y-auto p-5 pb-2">
          {lines.map((line, i) => (
            <p key={i} className={`whitespace-pre-wrap break-words ${line.tone === 'input' ? 'mt-3' : ''} ${line.tone ? TONES[line.tone] : 'text-slate-300'}`}>
              {line.text}
            </p>
          ))}
        </div>
        <form
          className="flex items-center gap-2 px-5 py-4 border-t border-slate-800"
          onSubmit={(e) => {
            e.preventDefault();
            submit(input);
          }}
        >
          <span aria-hidden="true" className="text-[var(--accent)]">$</span>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            aria-label="Terminal command"
            placeholder="help"
            autoCapitalize="none"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            className="flex-1 min-w-0 bg-transparent outline-none text-base md:text-[13px] text-white caret-[var(--accent)] placeholder:text-slate-600"
          />
        </form>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => submit(s)}
            className="font-mono text-xs px-3 py-2 rounded-md border border-slate-700 text-[var(--muted)] hover:text-[var(--accent)] hover:border-[var(--accent)]/60 transition-colors"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Terminal;
