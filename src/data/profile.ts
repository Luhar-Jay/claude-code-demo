export const GITHUB_USER = 'Luhar-Jay'

export const profile = {
  name: 'Jay Luhar',
  role: 'Full-Stack JavaScript Developer',
  location: 'Kadi, Gujarat, India',
  tagline:
    'I build React and TypeScript front-ends backed by Node.js APIs — from real-time team tools to e-commerce stores.',
  github: `https://github.com/${GITHUB_USER}`,
  avatar: `https://avatars.githubusercontent.com/u/169019697?v=4`,
}

export const skills: { group: string; items: string[] }[] = [
  {
    group: 'Frontend',
    items: ['React', 'TypeScript', 'JavaScript', 'Redux Toolkit', 'React Router', 'TanStack Query', 'React Hook Form', 'Tailwind CSS'],
  },
  {
    group: 'Backend',
    items: ['Node.js', 'Express', 'REST APIs', 'Socket.IO', 'JWT auth', 'Zod', 'OpenAPI / Swagger'],
  },
  {
    group: 'Data & Services',
    items: ['MongoDB', 'Mongoose', 'PostgreSQL', 'Sequelize', 'Redis', 'Firebase', 'Cloudinary'],
  },
  {
    group: 'Tooling',
    items: ['Vite', 'Git & GitHub', 'Vercel', 'ESLint', 'Claude Code'],
  },
]

export type FeaturedProject = {
  name: string
  title: string
  summary: string
  highlights: string[]
  stack: string[]
  repo: string
  live?: string
}

export const featured: FeaturedProject[] = [
  {
    name: 'frontend',
    title: 'Team Management System',
    summary:
      'An all-in-one workspace for teams: attendance, tasks, leave, salary slips, announcements and real-time chat.',
    highlights: [
      'Kanban and list task views with priorities and due dates',
      'Real-time 1:1 chat over WebSockets',
      'Leave approval flow, timesheets and salary slip PDFs',
    ],
    stack: ['React', 'TypeScript', 'TanStack Query', 'Socket.IO', 'Tailwind', 'Recharts'],
    repo: 'https://github.com/Luhar-Jay/frontend',
    live: 'https://frontend-zeta-eight-57.vercel.app',
  },
  {
    name: 'backend',
    title: 'Team Management System API',
    summary:
      'The Node.js API behind the TMS app, with authentication, file uploads and real-time messaging that scales across instances.',
    highlights: [
      'JWT and Google OAuth sign-in, rate limiting',
      'Socket.IO with a Redis adapter for horizontal scaling',
      'Media uploads to Cloudinary, OpenAPI docs generated from Zod',
    ],
    stack: ['Node.js', 'Express', 'MongoDB', 'Redis', 'Socket.IO', 'Zod'],
    repo: 'https://github.com/Luhar-Jay/backend',
  },
  {
    name: 'service-hub',
    title: 'Service Hub API',
    summary:
      'A typed REST API on PostgreSQL with request validation and interactive API documentation.',
    highlights: [
      'Sequelize models on PostgreSQL',
      'Zod validation with auto-generated Swagger UI',
      'bcrypt + JWT auth, hardened with Helmet',
    ],
    stack: ['TypeScript', 'Express', 'PostgreSQL', 'Sequelize', 'Zod', 'Swagger'],
    repo: 'https://github.com/Luhar-Jay/service-hub',
  },
  {
    name: 'netflix-gpt-2',
    title: 'Netflix GPT',
    summary:
      'A movie-streaming UI with Firebase auth and GPT-powered movie search, with trailers embedded from YouTube.',
    highlights: [
      'Sign-up / sign-in with Firebase and protected routes',
      'Redux store for user and movie state',
      'OpenAI-powered recommendations',
    ],
    stack: ['React', 'Redux Toolkit', 'Firebase', 'OpenAI', 'Tailwind'],
    repo: 'https://github.com/Luhar-Jay/netflix-gpt-2',
  },
  {
    name: 'Movie-Web',
    title: 'Movie Web App',
    summary:
      'Real-time movie search against the OMDb API, with debounced queries and graceful loading and error states.',
    highlights: ['Debounced search', 'Context API state management', 'Responsive Tailwind UI'],
    stack: ['React', 'React Router', 'Axios', 'Tailwind'],
    repo: 'https://github.com/Luhar-Jay/Movie-Web',
  },
  {
    name: 'online-shopping',
    title: 'Online Shopping Store',
    summary:
      'An e-commerce storefront built with Redux Toolkit state, a Firebase backend and toast notifications.',
    highlights: ['Redux Toolkit store', 'Firebase backend', 'Material Tailwind components'],
    stack: ['React', 'Redux Toolkit', 'Firebase', 'Tailwind'],
    repo: 'https://github.com/Luhar-Jay/online-shopping',
  },
]

export type Repo = {
  name: string
  html_url: string
  description: string | null
  language: string | null
  stargazers_count: number
  pushed_at: string
  homepage?: string | null
  fork?: boolean
}

// Snapshot used when the GitHub API is unavailable or rate-limited.
export const fallbackRepos: Repo[] = [
  { name: 'claude-code-demo', html_url: 'https://github.com/Luhar-Jay/claude-code-demo', description: 'React + TypeScript + Vite demo project', language: 'TypeScript', stargazers_count: 0, pushed_at: '2026-12-14T08:50:23Z' },
  { name: 'service-hub', html_url: 'https://github.com/Luhar-Jay/service-hub', description: null, language: 'TypeScript', stargazers_count: 0, pushed_at: '2026-11-26T04:58:55Z' },
  { name: 'backend', html_url: 'https://github.com/Luhar-Jay/backend', description: null, language: 'JavaScript', stargazers_count: 0, pushed_at: '2026-07-20T09:31:14Z' },
  { name: 'frontend', html_url: 'https://github.com/Luhar-Jay/frontend', description: null, language: 'TypeScript', stargazers_count: 0, pushed_at: '2026-07-20T09:31:12Z', homepage: 'https://frontend-zeta-eight-57.vercel.app' },
  { name: 'Movie-Web', html_url: 'https://github.com/Luhar-Jay/Movie-Web', description: null, language: 'JavaScript', stargazers_count: 1, pushed_at: '2025-03-28T06:25:06Z' },
  { name: 'Swift-Mart', html_url: 'https://github.com/Luhar-Jay/Swift-Mart', description: 'E-commerce app using MERN stack', language: 'JavaScript', stargazers_count: 1, pushed_at: '2025-02-12T06:55:20Z' },
  { name: 'explore-world', html_url: 'https://github.com/Luhar-Jay/explore-world', description: null, language: 'JavaScript', stargazers_count: 1, pushed_at: '2025-02-11T09:36:11Z' },
  { name: 'online-shopping', html_url: 'https://github.com/Luhar-Jay/online-shopping', description: null, language: 'JavaScript', stargazers_count: 1, pushed_at: '2025-01-22T07:58:25Z' },
  { name: 'Swiggy', html_url: 'https://github.com/Luhar-Jay/Swiggy', description: null, language: 'JavaScript', stargazers_count: 1, pushed_at: '2024-10-13T17:46:47Z' },
  { name: 'React-Projects', html_url: 'https://github.com/Luhar-Jay/React-Projects', description: null, language: 'HTML', stargazers_count: 1, pushed_at: '2024-09-16T06:03:14Z' },
  { name: 'Auth-Users', html_url: 'https://github.com/Luhar-Jay/Auth-Users', description: null, language: 'JavaScript', stargazers_count: 1, pushed_at: '2024-09-13T03:04:56Z' },
  { name: 'e-commerce-app', html_url: 'https://github.com/Luhar-Jay/e-commerce-app', description: null, language: 'JavaScript', stargazers_count: 1, pushed_at: '2024-07-16T04:57:40Z' },
  { name: 'my-youtube', html_url: 'https://github.com/Luhar-Jay/my-youtube', description: null, language: 'JavaScript', stargazers_count: 1, pushed_at: '2024-06-28T12:03:18Z' },
  { name: 'netflix-gpt-2', html_url: 'https://github.com/Luhar-Jay/netflix-gpt-2', description: null, language: 'JavaScript', stargazers_count: 1, pushed_at: '2024-06-22T12:09:06Z' },
  { name: 'Grocery-Management', html_url: 'https://github.com/Luhar-Jay/Grocery-Management', description: null, language: 'HTML', stargazers_count: 1, pushed_at: '2024-05-21T07:09:21Z' },
  { name: 'Tailwindcss', html_url: 'https://github.com/Luhar-Jay/Tailwindcss', description: 'Practice on Tailwind css', language: 'HTML', stargazers_count: 1, pushed_at: '2024-05-20T07:15:02Z' },
]

export const languageColors: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#e5c22b',
  HTML: '#e34c26',
  CSS: '#663399',
}
