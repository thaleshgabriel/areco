import { dimensions, metrics, periods } from './model'
import type { Activity, SavedReport } from './model'

const keys = { reports: 'thales-reports', activity: 'thales-activity' } as const
function record(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}
function date(value: unknown): value is string {
  return typeof value === 'string' && Number.isFinite(Date.parse(value))
}
function member<T extends string>(values: readonly T[], value: unknown): value is T {
  return typeof value === 'string' && values.some((item) => item === value)
}
function isReport(value: unknown): value is SavedReport {
  return (
    record(value) &&
    typeof value.id === 'string' &&
    typeof value.title === 'string' &&
    !!value.title.trim() &&
    member(metrics, value.metric) &&
    member(dimensions, value.dimension) &&
    member(periods, value.period) &&
    date(value.savedAt)
  )
}
function isActivity(value: unknown): value is Activity {
  return (
    record(value) &&
    typeof value.id === 'string' &&
    typeof value.message === 'string' &&
    date(value.at) &&
    (value.details === undefined || typeof value.details === 'string')
  )
}
function read<T>(
  key: string,
  valid: (value: unknown) => value is T,
): { items: T[]; warning: string | null } {
  try {
    const raw = localStorage.getItem(key)
    if (raw === null) return { items: [], warning: null }
    const data: unknown = JSON.parse(raw)
    if (!Array.isArray(data) || !data.every(valid)) {
      return {
        items: [],
        warning: 'Os dados locais têm um formato inesperado. O conteúdo original foi preservado.',
      }
    }
    return { items: data, warning: null }
  } catch {
    return { items: [], warning: 'Não foi possível ler os dados locais neste navegador.' }
  }
}
export function loadWorkspace() {
  const reports = read(keys.reports, isReport)
  const activity = read(keys.activity, isActivity)
  return {
    reports: reports.items,
    activity: activity.items,
    reportsAvailable: !reports.warning,
    activityAvailable: !activity.warning,
    warning: reports.warning ?? activity.warning,
  }
}
export function persistWorkspace(
  reports: SavedReport[],
  activity: Activity[],
  availability: { reportsAvailable: boolean; activityAvailable: boolean },
): string | null {
  try {
    if (availability.reportsAvailable) localStorage.setItem(keys.reports, JSON.stringify(reports))
    if (availability.activityAvailable)
      localStorage.setItem(keys.activity, JSON.stringify(activity))
    return availability.reportsAvailable && availability.activityAvailable
      ? null
      : 'Parte dos dados locais foi preservada por ter formato inesperado. Novas alterações podem ficar apenas nesta sessão.'
  } catch {
    return 'Não foi possível salvar neste navegador. As alterações estão disponíveis apenas nesta sessão.'
  }
}
