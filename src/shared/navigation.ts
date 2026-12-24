import { useSyncExternalStore } from 'react'

export const paths = {
  newReport: '#/relatorios/novo',
  reports: '#/relatorios',
  overview: '#/visao-geral',
  sources: '#/fontes',
  activity: '#/atividade',
} as const
export function reportPath(id: string) {
  return '#/relatorios/' + encodeURIComponent(id)
}
type Route =
  | { kind: 'new' | 'reports' | 'overview' | 'sources' | 'activity' | 'notFound' }
  | { kind: 'edit'; id: string }
function subscribe(callback: () => void) {
  window.addEventListener('hashchange', callback)
  return () => window.removeEventListener('hashchange', callback)
}
function snapshot() {
  return window.location.hash
}
function parseRoute(hash: string): Route {
  if (!hash || hash === '#' || hash === paths.newReport) return { kind: 'new' }
  if (hash === paths.reports) return { kind: 'reports' }
  if (hash === paths.overview) return { kind: 'overview' }
  if (hash === paths.sources) return { kind: 'sources' }
  if (hash === paths.activity) return { kind: 'activity' }
  const match = /^#\/relatorios\/([^/]+)$/.exec(hash)
  if (match?.[1]) {
    try {
      return { kind: 'edit', id: decodeURIComponent(match[1]) }
    } catch {
      return { kind: 'notFound' }
    }
  }
  return { kind: 'notFound' }
}
export function useRoute() {
  const hash = useSyncExternalStore(subscribe, snapshot)
  return { route: parseRoute(hash), hash }
}
export function navigate(path: string) {
  window.location.hash = path
}
