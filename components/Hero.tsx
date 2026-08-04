import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="min-h-screen flex flex-col justify-center items-center text-center pt-20">
      <div className="animate-float mb-8">
        <div className="w-32 h-32 md:w-40 md:h-40 rounded-full p-1 bg-gradient-to-tr from-[var(--accent)] to-[var(--accent-dim)]">
          <img 
            src="/images/profile.jpg"
            alt="Chang Kiat" 
            className="w-full h-full rounded-full object-cover border-4 border-[var(--bg)]"
          />
        </div>
      </div>
      
      <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
        Hello, I'm <span className="gradient-text">Chang Kiat</span>
      </h1>
      
      <p className="text-xl md:text-2xl text-[var(--muted)] max-w-2xl mb-10 leading-relaxed">
        Senior Software Engineer with 8+ years building and modernizing enterprise systems —
        strong in Java, Go, React, and AWS, from backend services to full product cycles.
      </p>
      
      <div className="flex gap-4">
        <a 
          href="#projects" 
          className="bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--bg)] px-8 py-3 rounded-lg font-semibold transition-all shadow-lg shadow-[var(--accent)]/20"
        >
          View Projects
        </a>
        <a 
          href="#contact" 
          className="glass hover:bg-white/10 text-white px-8 py-3 rounded-lg font-semibold transition-all"
        >
          Get In Touch
        </a>
      </div>
    </section>
  );
};

export default Hero;
