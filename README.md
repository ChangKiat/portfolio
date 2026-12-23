# Chang Kiat — Personal Portfolio

Interactive portfolio for Chang Kiat, a Senior Software Engineer. Built with React, Vite, TypeScript, and a Gemini-powered AI assistant that can answer questions about experience, projects, and skills.

## Features

- Contour-map hero that rises under the cursor; click to raise a peak
- Terminal visitors can type into (`help`, `work`, `open 5`, `ask ...`)
- Skills explorer linking each technology to the jobs, projects and certificates that used it
- Career route: pick a camp to see that role
- Single-page portfolio: hero, about, skills, experience, certifications, projects, interests, contact
- Floating AI chat assistant (Gemini) grounded in real career data
- Dark theme with teal accent

## Prerequisites

- Node.js 20+
- npm 10+
- A [Google AI Studio](https://aistudio.google.com/) API key for the chat assistant

## Run locally

1. Install dependencies:

```bash
npm install
```

2. Create `.env.local` in the project root:

```bash
GEMINI_API_KEY=your_api_key_here
```

3. Start the dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm run preview
```

## Editing content

Jobs, projects, certificates and map pins all live in `data.ts`. The terminal, skills explorer, career route and project filters read from it. The AI assistant has its own copy of the facts in `services/gemini.ts`, so update both.

## Project screenshots

Project cards use cover images under `public/images/`. To swap in real screenshots, replace these files (keep the same names, or update paths in `data.ts`):

| File | Project |
|------|---------|
| `public/images/project-portfolio.png` | Chang Kiat Portfolio |
| `public/images/project-genfit.png` | GenFit Fitness Platform |
| `public/images/project-ai-secretary.png` | AI Secretary |
| `public/images/project-grpc.png` | Polyglot gRPC Bridge |
| `public/images/project-rag.png` | RAG Sample |
| `public/images/project-dashboard.png` | Agent Dashboard |

## Tech stack

- React 19 + TypeScript
- Vite 6
- Tailwind CSS 4 (compiled by Vite)
- Leaflet (adventures map)
- `@google/genai` (AI persona)

## Contact

Reach out via email or social links on the site — the contact section uses `mailto:` and profile links (no server-side form).
