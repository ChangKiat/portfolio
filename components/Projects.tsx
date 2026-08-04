import React from 'react';
import { Project } from '../types';

const projects: Project[] = [
  {
    id: '1',
    title: 'Chang Kiat Portfolio',
    description: 'A high-performance digital showcase built with a focus on fluid user experience and a Gemini-powered AI assistant.',
    tags: ['Vite', 'TypeScript', 'Gemini'],
    imageUrl: '/images/project-portfolio.png', 
    githubUrl: 'https://github.com/ChangKiat', 
    link: 'https://github.com/ChangKiat/portfolio',
  },
  {
    id: '2',
    title: 'GenFit Fitness Platform',
    description: 'A professional web presence for a premium gym, featuring optimized performance and mobile-first responsive design.',
    tags: ['Next.js', 'SEO', 'UI/UX'],
    imageUrl: '/images/project-genfit.png',
    link: 'https://www.genfitmy.com/',
  },
  {
    id: '3',
    title: 'AI Secretary',
    description: 'An intelligent automation agent bridging Telegram and Google Workspace to streamline scheduling and data management.',
    tags: ['TypeScript', 'Gemini AI', 'Telegram API'],
    imageUrl: '/images/project-ai-secretary.png', 
    githubUrl: 'https://github.com/ChangKiat/AI_Secretary',
  },
  {
    id: '4',
    title: 'Polyglot gRPC Bridge',
    description: 'A technical proof-of-concept demonstrating high-speed, cross-language communication between Java and Go microservices.',
    tags: ['Java', 'Go', 'gRPC'],
    imageUrl: '/images/project-grpc.png', 
    githubUrl: 'https://github.com/ChangKiat/GRPC/tree/main',
  },
  {
    id: '5',
    title: 'RAG Sample',
    description: 'Local RAG system with Llama (Ollama), ChromaDB/Pinecone, and LangChain — Streamlit chat UI plus FastAPI, and a step-by-step experiments lab for chunking, hybrid search, rerank, HyDE, and RAGAS.',
    tags: ['Python', 'LangChain', 'RAG'],
    imageUrl: '/images/project-rag.png',
    githubUrl: 'https://github.com/ChangKiat/RAG_Module',
  },
  {
    id: '6',
    title: 'Agent Dashboard',
    description: 'Personal dashboard for the Telegram AI agent — charts and CRUD for daily expenses, workouts, and meal macros via a local Express API over Supabase data.',
    tags: ['React', 'Express', 'Supabase'],
    imageUrl: '/images/project-dashboard.png',
    githubUrl: 'https://github.com/ChangKiat/Dashboard',
  },
];

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24">
      <div className="mb-12">
        <h2 className="text-3xl font-bold mb-4 gradient-text">Featured Work</h2>
        <p className="text-[var(--muted)] max-w-md">A selection of projects where engineering meets craft.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <div key={project.id} className="group glass rounded-2xl overflow-hidden hover:-translate-y-2 transition-all duration-300">
            <div className="relative h-48 overflow-hidden bg-[var(--surface)]">
              <img 
                src={project.imageUrl} 
                alt={project.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <div className="flex gap-2 flex-wrap">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[10px] uppercase tracking-wider font-bold bg-[var(--accent)]/20 text-[var(--accent)] px-2 py-1 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2 group-hover:text-[var(--accent)] transition-colors">{project.title}</h3>
              <p className="text-[var(--muted)] text-sm leading-relaxed mb-4">{project.description}</p>
              <div className="flex gap-4">
                {project.link && (
                  <a 
                    href={project.link} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-sm font-medium hover:underline hover:text-[var(--accent)]"
                  >
                    Live Demo
                  </a>
                )}
                {project.githubUrl && (
                  <a 
                    href={project.githubUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-sm font-medium hover:underline hover:text-[var(--accent)]"
                  >
                    GitHub
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
