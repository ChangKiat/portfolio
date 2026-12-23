import React from 'react';
import Terminal from './Terminal';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 grid md:grid-cols-2 gap-12 items-center">
      <div>
        <h2 className="section-title mb-6">My Journey</h2>
        <div className="space-y-6 text-[var(--muted)] text-lg leading-relaxed">
          <p>
            With over 8 years of experience in software development, I've worked across full product lifecycles building and modernizing enterprise systems that solve real operational problems.
          </p>
          <p>
            My focus is on clean, maintainable backend solutions using Java, databases, and cloud technologies, while continuously improving system design and scalability.
          </p>
          <p>
            Lately, I've been exploring frontend modernization and automation to create more flexible, future-ready applications.
          </p>
        </div>
      </div>
      <Terminal />
    </section>
  );
};

export default About;
