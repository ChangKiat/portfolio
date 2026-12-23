import React, { useState } from 'react';

const EMAIL = 'changkiat1995@gmail.com';

const Contact: React.FC = () => {
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle');

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopyState('copied');
    } catch {
      setCopyState('failed');
    }
    window.setTimeout(() => setCopyState('idle'), 2500);
  };

  const links = [
    {
      label: 'Email Me',
      value: EMAIL,
      href: `mailto:${EMAIL}`,
      hoverClass: 'group-hover:bg-[var(--accent)] group-hover:text-[var(--bg)]',
      textHover: 'group-hover:text-[var(--accent)]',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      label: 'GitHub',
      value: 'github.com/ChangKiat',
      href: 'https://github.com/ChangKiat',
      hoverClass: 'group-hover:bg-slate-700',
      textHover: 'group-hover:text-slate-300',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
        </svg>
      ),
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/changkiat/',
      href: 'https://www.linkedin.com/in/changkiat/',
      hoverClass: 'group-hover:bg-[#0077b5]',
      textHover: 'group-hover:text-[#0077b5]',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
        </svg>
      ),
    },
    {
      label: 'Instagram',
      value: '@changkiat95',
      href: 'https://www.instagram.com/changkiat95/',
      hoverClass: 'group-hover:bg-gradient-to-tr group-hover:from-[#f9ce34] group-hover:via-[#ee2a7b] group-hover:to-[#6228d7]',
      textHover: 'group-hover:text-[#ee2a7b]',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
        </svg>
      ),
    },
    {
      label: 'Facebook',
      value: 'facebook.com/chang.kiat.9',
      href: 'https://www.facebook.com/chang.kiat.9',
      hoverClass: 'group-hover:bg-[#1877f2]',
      textHover: 'group-hover:text-[#1877f2]',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/>
        </svg>
      ),
    },
  ];

  return (
    <section id="contact" className="py-24">
      <div className="glass rounded-[2rem] p-8 md:p-16 relative overflow-hidden">
        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-[var(--accent)]/15 blur-3xl rounded-full"></div>

        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="section-title mb-6">Let's build something great together.</h2>
          <p className="text-[var(--muted)] text-lg leading-relaxed">
            Whether you have a question or just want to say hi, reach out through email or any of the channels below.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            href={`mailto:${EMAIL}`}
            className="inline-flex bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--bg)] px-8 py-3 rounded-lg font-semibold transition-all shadow-lg shadow-[var(--accent)]/20"
          >
            Email Chang Kiat
          </a>
          <button
            type="button"
            onClick={copyEmail}
            aria-live="polite"
            className="min-w-[11rem] px-8 py-3 rounded-lg font-semibold border border-slate-600 hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
          >
            {copyState === 'copied' ? 'Address copied' : copyState === 'failed' ? EMAIL : 'Copy address'}
          </button>
          </div>
        </div>

        <div className="max-w-3xl mx-auto grid sm:grid-cols-2 gap-6">
          {links.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.href.startsWith('mailto:') ? undefined : '_blank'}
              rel={item.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
              className="block"
            >
              <div className="flex items-center gap-4 group cursor-pointer">
                <div className={`w-12 h-12 rounded-xl glass flex items-center justify-center transition-all duration-300 ${item.hoverClass}`}>
                  {item.icon}
                </div>
                <div className="text-left">
                  <p className="text-sm text-slate-500">{item.label}</p>
                  <p className={`font-medium transition-colors ${item.textHover}`}>{item.value}</p>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
