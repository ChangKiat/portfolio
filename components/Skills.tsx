import React from 'react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar, Tooltip } from 'recharts';

const data = [
  { subject: 'Frontend', A: 70, fullMark: 100 },
  { subject: 'Backend', A: 90, fullMark: 100 },
  { subject: 'Databases', A: 85, fullMark: 100 },
  { subject: 'DevOps', A: 70, fullMark: 100 },
  { subject: 'GenAI', A: 65, fullMark: 100 },
  { subject: 'Soft Skills', A: 85, fullMark: 100 },
];

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold mb-4 gradient-text">Skillset</h2>
        <p className="text-[var(--muted)]">Technical depth shaped by years of shipping production systems.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="h-[400px] glass rounded-3xl p-4">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
              <PolarGrid stroke="#334155" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#8b9aab', fontSize: 12 }} />
              <Radar
                name="Proficiency"
                dataKey="A"
                stroke="#3dd6c6"
                fill="#3dd6c6"
                fillOpacity={0.45}
              />
              <Tooltip 
                contentStyle={{ backgroundColor: '#121820', border: '1px solid #334155', borderRadius: '8px' }}
                itemStyle={{ color: '#e8eef4' }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-2 gap-6">
          {[
            { label: 'Backend', tech: 'Java, Go, Spring' },
            { label: 'Frontend', tech: 'React, TypeScript, Next.js' },
            { label: 'Data', tech: 'MySQL, SQL, Stored Procedures' },
            { label: 'Cloud / DevOps', tech: 'AWS, Docker, Git' },
            { label: 'AI', tech: 'Gemini API' },
            { label: 'Platforms', tech: 'Guidewire, E-Invoice systems' },
          ].map((skill, i) => (
            <div key={i} className="glass p-6 rounded-2xl hover:border-[var(--accent)]/40 transition-colors">
              <h3 className="font-bold text-[var(--accent)] mb-2">{skill.label}</h3>
              <p className="text-[var(--muted)] text-sm">{skill.tech}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
