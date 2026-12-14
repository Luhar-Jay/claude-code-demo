import { useEffect, useState } from 'react'
import { GITHUB_USER, fallbackRepos, type Repo } from '../data/profile'

type State = { repos: Repo[]; live: boolean; loading: boolean }

export function useRepos(): State {
  const [state, setState] = useState<State>({ repos: fallbackRepos, live: false, loading: true })

  useEffect(() => {
    const controller = new AbortController()
    fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=pushed&per_page=100`, {
      signal: controller.signal,
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((res) => {
        if (!res.ok) throw new Error(`GitHub API ${res.status}`)
        return res.json() as Promise<Repo[]>
      })
      .then((repos) => {
        setState({ repos: repos.filter((r) => !r.fork), live: true, loading: false })
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return
        setState((s) => ({ ...s, loading: false }))
      })
    return () => controller.abort()
  }, [])

  return state
}
