# Jay Luhar — Developer Portfolio

A personal portfolio site for [Jay Luhar](https://github.com/Luhar-Jay), a full-stack JavaScript developer. It showcases featured projects, skills, and a live list of public GitHub repositories.

This repo is also a working demo of building and maintaining a project with [Claude Code](https://claude.com/claude-code) and the GitHub MCP server.

## Features

- **Hero and stats**: avatar, role, and GitHub stats (repos, languages, stars)
- **Featured projects**: hand-curated cards with highlights, tech stack, and code / live-demo links
- **Skills**: grouped by frontend, backend, data & services, and tooling
- **Live repositories**: fetched from the GitHub REST API at runtime, filterable by language, with a cached snapshot as a fallback when the API is unavailable or rate-limited
- **Light and dark themes** that follow the system preference, and a responsive layout for phones

## Tech stack

| Area | Tools |
|------|-------|
| UI | React 19, TypeScript |
| Build | Vite |
| Linting | ESLint (typescript-eslint, react-hooks, react-refresh) |
| Data | GitHub REST API (public, unauthenticated) |

## Getting started

### Prerequisites

- Node.js 20.19+ or 22.13+ (required by Vite 8 and ESLint 10)
- npm

### Install and run

```bash
git clone https://github.com/Luhar-Jay/claude-code-demo.git
cd claude-code-demo
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## Scripts

| Command | What it does |
|---------|--------------|
| `npm run dev` | Start the dev server with hot module replacement |
| `npm run build` | Type-check with `tsc` and build for production into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint across the project |

## Project structure

```
.
├── public/                 # Static files served as-is (favicon, icons)
├── src/
│   ├── data/profile.ts     # All portfolio content: profile, skills, featured projects, repo fallback
│   ├── hooks/useRepos.ts   # Fetches public repos from the GitHub API, with fallback
│   ├── App.tsx             # Page layout and sections
│   ├── App.css             # Component styles
│   ├── index.css           # Theme tokens (light/dark) and base styles
│   └── main.tsx            # React entry point
├── .claude/                # Claude Code config: MCP header helper and skills
├── .agents/skills/         # Vendored agent skills (github-issues)
├── .mcp.json               # GitHub MCP server config for Claude Code
└── index.html
```

## Editing the content

Everything shown on the page lives in [`src/data/profile.ts`](src/data/profile.ts):

- `profile`: name, role, tagline, location, links
- `skills`: skill groups and items
- `featured`: featured project cards (title, summary, highlights, stack, repo and live URLs)
- `fallbackRepos`: snapshot shown when the GitHub API can't be reached

The "All repositories" section updates automatically from GitHub, so new public repos appear without code changes.

## Claude Code and GitHub MCP setup

This repo is configured to use the [GitHub MCP server](https://github.com/github/github-mcp-server) from Claude Code:

- `.mcp.json` registers the remote GitHub MCP server (`https://api.githubcopilot.com/mcp/`).
- `.claude/github-mcp-headers.sh` builds the `Authorization` header by reading `GITHUB_PERSONAL_ACCESS_TOKEN` from your local `.env`.
- `.claude/skills/github-issues` provides the `github-issues` skill for managing issues.

To use it:

1. Copy the example env file and add your token:
   ```bash
   cp .env.example .env
   ```
2. Create a [fine-grained personal access token](https://github.com/settings/personal-access-tokens) with access only to the repos you need, the minimum permissions (for example Contents, Issues and Pull requests), and an expiry date.
3. Paste it into `.env` as `GITHUB_PERSONAL_ACCESS_TOKEN=...`.
4. Start Claude Code in the project and run `/mcp` to confirm the `github` server is connected.

## Security

- **Never commit `.env`.** It is listed in `.gitignore`, along with `.env.*` and `*.env` (only `.env.example` is allowed).
- Use a fine-grained token with the smallest scope you need, and rotate it if it is ever exposed.
- Consider enabling secret scanning and push protection under **Settings → Code security**.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE) © 2026 Jay Luhar
