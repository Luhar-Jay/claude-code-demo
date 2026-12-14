import { useMemo, useState } from 'react'
import { featured, languageColors, profile, skills } from './data/profile'
import { useRepos } from './hooks/useRepos'
import './App.css'

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}

function App() {
  const { repos, live, loading } = useRepos()
  const [filter, setFilter] = useState('All')

  const languages = useMemo(
    () => ['All', ...new Set(repos.map((r) => r.language).filter((l): l is string => Boolean(l)))],
    [repos],
  )
  const visible = filter === 'All' ? repos : repos.filter((r) => r.language === filter)
  const totalStars = repos.reduce((sum, r) => sum + r.stargazers_count, 0)

  return (
    <>
      <header className="nav">
        <a href="#top" className="brand">JL</a>
        <nav>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#repos">Repositories</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <img className="avatar" src={profile.avatar} alt={profile.name} width="120" height="120" />
          <div>
            <p className="eyebrow">{profile.role}</p>
            <h1>Hi, I'm {profile.name}.</h1>
            <p className="lead">{profile.tagline}</p>
            <p className="meta">📍 {profile.location}</p>
            <div className="actions">
              <a className="btn primary" href="#projects">View projects</a>
              <a className="btn" href={profile.github} target="_blank" rel="noreferrer">GitHub profile ↗</a>
            </div>
          </div>
        </section>

        <section className="stats" aria-label="GitHub stats">
          <div><strong>{repos.length}</strong><span>Public repos</span></div>
          <div><strong>{languages.length - 1}</strong><span>Languages</span></div>
          <div><strong>{totalStars}</strong><span>Stars</span></div>
          <div><strong>2024</strong><span>On GitHub since</span></div>
        </section>

        <section id="projects">
          <h2>Featured projects</h2>
          <div className="grid">
            {featured.map((p) => (
              <article key={p.name} className="card">
                <h3>{p.title}</h3>
                <p>{p.summary}</p>
                <ul className="highlights">
                  {p.highlights.map((h) => <li key={h}>{h}</li>)}
                </ul>
                <ul className="tags">
                  {p.stack.map((s) => <li key={s}>{s}</li>)}
                </ul>
                <div className="links">
                  <a href={p.repo} target="_blank" rel="noreferrer">Code ↗</a>
                  {p.live && <a href={p.live} target="_blank" rel="noreferrer">Live demo ↗</a>}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills">
          <h2>Skills</h2>
          <div className="skills">
            {skills.map((s) => (
              <div key={s.group}>
                <h3>{s.group}</h3>
                <ul className="tags">
                  {s.items.map((i) => <li key={i}>{i}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="repos">
          <div className="section-head">
            <h2>All repositories</h2>
            <span className="status">
              {loading ? 'Loading from GitHub…' : live ? '● Live from GitHub' : 'Cached snapshot'}
            </span>
          </div>
          <div className="filters" role="group" aria-label="Filter by language">
            {languages.map((l) => (
              <button key={l} className={l === filter ? 'active' : ''} onClick={() => setFilter(l)}>
                {l}
              </button>
            ))}
          </div>
          <ul className="repo-list">
            {visible.map((r) => (
              <li key={r.name}>
                <a href={r.html_url} target="_blank" rel="noreferrer">
                  <span className="repo-name">{r.name}</span>
                  {r.description && <span className="repo-desc">{r.description}</span>}
                  <span className="repo-meta">
                    {r.language && (
                      <span>
                        <i style={{ background: languageColors[r.language] ?? 'var(--muted)' }} />
                        {r.language}
                      </span>
                    )}
                    <span>★ {r.stargazers_count}</span>
                    <span>Updated {formatDate(r.pushed_at)}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="contact" className="contact">
          <h2>Let's work together</h2>
          <p>Open to full-stack and front-end roles, freelance projects and collaborations.</p>
          <a className="btn primary" href={profile.github} target="_blank" rel="noreferrer">
            Find me on GitHub ↗
          </a>
        </section>
      </main>

      <footer>© {new Date().getFullYear()} {profile.name} · Built with React, TypeScript & Vite</footer>
    </>
  )
}

export default App
