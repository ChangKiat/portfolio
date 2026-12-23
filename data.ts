import { AdventurePin, Certification, Experience, Project } from './types';

// Most recent first. `tags` drive the skills explorer, so only list what the job really used.
export const experiences: Experience[] = [
  {
    company: 'InsiteMy Sdn Bhd',
    role: 'Senior Consultant',
    period: '2025 - Present',
    description: 'Worked in an E-Invoice company serving banking clients, focusing on developing new features, database stored procedures, bug fixes, and modernizing legacy systems into a centralized E-Invoice platform.',
    tags: ['Java', 'SQL', 'Stored procedures', 'Git'],
    achievements: [
      'Implemented scheduled email automation for AP and selected AR workflows, improving billing communication and operational efficiency',
      'Revamped legacy reconciliation reports into the E-Invoice system, transforming it into a centralized application with expanded functionality.',
      'Refactored legacy JSP-based code into a cleaner FE–BE method-call structure and introduced GitHub with SQL version control, significantly improving maintainability and debugging efficiency.'
    ]
  },
  {
    company: 'Sollers Consulting Sdn Bhd',
    role: 'Senior Software Engineer',
    period: '2023 - 2024',
    description: 'Worked on Policy Center cloud migration and new market implementation, while contributing to a React-based frontend project to meet regional and partner requirements.',
    tags: ['Guidewire', 'React', 'Agile delivery'],
    achievements: [
      'Successfully contributed to upgrading Policy Center from on-premise to Cloud and building a new solution tailored for the Australian market.',
      'Enhanced a ReactJS template project by adapting partner libraries, identifying limitations, and implementing effective workarounds.',
      'Actively supported Agile delivery through code reviews, documentation, and facilitation of sprint ceremonies, ensuring high code quality and team alignment.'
    ]
  },
  {
    company: 'Hicloud Technologies Sdn Bhd',
    role: 'Full Stack Developer',
    period: '2022 - 2023',
    description: 'Contributed to Enterprise Communication and Healthcare Systems, developing backend APIs using Go and maintaining cloud-based applications on AWS.',
    tags: ['Go', 'AWS'],
    achievements: [
      'Developed multiple Go-based APIs for server communication, leveraging AWS services such as SQS and cache databases.',
      'Built and maintained healthcare system features for data display, invoicing, reporting, and prescription management.',
      'Researched AWS services and resolved critical system bugs, improving overall system stability and performance.'
    ]
  },
  {
    company: 'RenalTeam Dialysis Sdn.Bhd',
    role: 'Software Engineer',
    period: '2021 - 2022',
    description: 'Worked on Hemodialysis Monitoring and Data Systems, enabling real-time data collection, invoicing, reporting, and cloud synchronization using AWS and API integrations.',
    tags: ['AWS', 'Node-RED', 'Client support'],
    achievements: [
      'Deployed and maintained systems on AWS (EC2 and databases) across sprints, ensuring stable and timely releases.',
      'Built and supported APIs to collect hemodialysis data from Raspberry Pi (Node-RED) and sync local data to the central cloud system.',
      'Provided end-to-end client support, including device installation, bug fixes, and feature enhancements for both local and cloud environments.'
    ]
  },
  {
    company: 'Hytech Consulting Management Sdn Bhd',
    role: 'Software Engineer',
    period: '2020 - 2021',
    description: 'Contributed to Fintech Monitoring and Trading Deposit Systems, enhancing admin monitoring features, system configuration, and third-party integrations.',
    tags: ['Java', 'Spring'],
    achievements: [
      'Implemented multi-language support using LocaleResolver, improving system accessibility and user reach.',
      'Integrated third-party deposit services via HTTP POST APIs, enabling secure and seamless transaction processing.',
      'Resolved system issues and collaborated with external partners to ensure stable operations and timely feature delivery.'
    ]
  },
  {
    company: 'MYETRADE SDN BHD',
    role: 'Java Developer',
    period: '2017 - 2020',
    description: 'Developed and supported Bus Operating and Terminal Systems, delivering ticketing, scheduling, and platform management solutions using Java and Spring.',
    tags: ['Java', 'Spring'],
    achievements: [
      'Built and enhanced core ticketing and bus scheduling features, improving daily operations and system stability.',
      'Optimized database performance and automated workflows using Cronjobs and email notifications.',
      'Integrated APIs and third-party services, including Google Cloud Printing, to streamline counter staff operations.'
    ]
  }
];

export const certs: Certification[] = [
  {
    name: 'AWS Certified AI Practitioner Early Adopter',
    issuer: 'Amazon Web Services',
    date: 'Jan 2025',
    tags: ['AWS'],
    verifyUrl: 'https://www.credly.com/badges/52555f02-7cc7-4f83-9b6c-1359b6e24f19/linked_in_profile'
  },
  {
    name: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    date: 'Jul 2024',
    tags: ['AWS'],
    verifyUrl: 'https://www.credly.com/badges/d5a74850-46a9-4ab0-98cc-b3b7b3dce290/linked_in_profile'
  },
  {
    name: 'Guidewire Certified Associate - InsuranceSuite Developer - Elysian',
    issuer: 'Guidewire',
    date: 'Oct 2024',
    tags: ['Guidewire'],
    verifyUrl: 'https://education.guidewire.com/lmt/lmtlogin.prHome?site=guidewire#certification-checker'
  },
  {
    name: 'Guidewire Certified Specialist - PolicyCenter Configuration - Elysian',
    issuer: 'Guidewire',
    date: 'Nov 2023',
    tags: ['Guidewire'],
    verifyUrl: 'https://education.guidewire.com/lmt/lmtlogin.prHome?site=guidewire#certification-checker'
  }
];

export const projects: Project[] = [
  {
    id: '1',
    title: 'Chang Kiat Portfolio',
    description: 'A high-performance digital showcase built with a focus on fluid user experience and an AI assistant.',
    tags: ['Vite', 'TypeScript', 'Generative AI'],
    imageUrl: '/images/project-portfolio.png', 
    githubUrl: 'https://github.com/ChangKiat/portfolio',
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
    tags: ['TypeScript', 'Generative AI', 'Telegram API'],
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

export const ADVENTURE_PINS: AdventurePin[] = [
  { id: 'china', lat: 39.90, lng: 116.40, caption: 'China', url: '/images/china.jpg', kind: 'travel' },
  { id: 'poland', lat: 52.23, lng: 21.01, caption: 'Poland', url: '/images/poland.jpg', kind: 'travel' },
  { id: 'nz', lat: -45.03, lng: 168.66, caption: 'New Zealand', url: '/images/newzeland.jpg', kind: 'travel' },
  { id: 'malaysia', lat: 3.14, lng: 101.69, caption: 'Malaysia', url: '/images/my.jpg', kind: 'travel' },
  { id: 'genting', lat: 3.42, lng: 101.79, caption: 'Genting', url: '/images/genting.jpeg', kind: 'sport' },
  { id: 'snow', lat: -43.60, lng: 170.14, caption: 'Snow mountain', url: '/images/snowMoutain.jpg', kind: 'sport' },
  { id: 'ranjani', lat: -8.41, lng: 116.47, caption: 'Ranjani', url: '/images/ranjani.jpeg', kind: 'sport' },
  { id: 'kk', lat: 5.98, lng: 116.07, caption: 'Kota Kinabalu', url: '/images/kk.jpeg', kind: 'sport' },
];
