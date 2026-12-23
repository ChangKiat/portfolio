
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Certifications from './components/Certifications';
import Projects from './components/Projects';
import Interests from './components/Interests';
import Contact from './components/Contact';
import AIPersona from './components/AIPersona';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sections = ['home', 'about', 'skills', 'experience', 'certifications', 'projects', 'interests', 'contact'];
    const handleScroll = () => {
      const line = window.innerHeight * 0.35;
      const current = sections.filter((id) => {
        const el = document.getElementById(id);
        return el && el.getBoundingClientRect().top <= line;
      }).pop();
      if (current) setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] overflow-x-clip">
      <Navbar activeSection={activeSection} />

      <Hero />
      <main className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8">
        <About />
        <Skills />
        <Experience />
        <Certifications />
        <Projects />
        <Interests />
        <Contact />
      </main>

      <footer className="py-12 text-center text-[var(--muted)] border-t border-slate-900 mt-20">
        <p>© {new Date().getFullYear()} Chang Kiat. Built with React & Gemini AI.</p>
      </footer>

      {/* Persistent AI Assistant */}
      <AIPersona />
    </div>
  );
};

export default App;
