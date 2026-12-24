import { useEffect, useRef, useState } from 'react'
import { aggregate, describeReport, makeId } from './model'
import type { Activity, Report, SavedReport } from './model'
import { loadWorkspace, persistWorkspace } from './storage'

type Data = { reports: SavedReport[]; activity: Activity[] }
type Undo =
  | { kind: 'save'; id: string; previous?: SavedReport; title: string }
  | { kind: 'delete'; report: SavedReport }
type Notice = { message: string; undo?: Undo }

export function useReportWorkspace() {
  const [initial] = useState(loadWorkspace)
  const [data, setData] = useState<Data>({ reports: initial.reports, activity: initial.activity })
  const current = useRef(data)
  const [warning, setWarning] = useState(initial.warning)
  const [notice, setNotice] = useState<Notice | null>(null)
  useEffect(() => {
    if (!notice) return
    const timer = window.setTimeout(() => setNotice(null), 7000)
    return () => window.clearTimeout(timer)
  }, [notice])
  function commit(change: (data: Data) => Data) {
    const next = change(current.current)
    current.current = next
    setData(next)
    const persistenceWarning = persistWorkspace(next.reports, next.activity, initial)
    setWarning(persistenceWarning)
    return persistenceWarning
  }
  function event(message: string, details?: string): Activity {
    return { id: makeId(), message, details, at: new Date().toISOString() }
  }
  function save(report: Report, id?: string) {
    if (!report.title.trim() || !aggregate(report).groups.length) return false
    const previous = current.current.reports.find((item) => item.id === id)
    if (id && !previous) return false
    const item: SavedReport = {
      ...report,
      title: report.title.trim(),
      id: id ?? makeId(),
      savedAt: new Date().toISOString(),
    }
    const entry = event(
      (id ? 'Relatório atualizado: ' : 'Relatório salvo: ') + item.title,
      (previous ? 'Antes: ' + describeReport(previous) + ' | Depois: ' : '') + describeReport(item),
    )
    const persistenceWarning = commit((state) => ({
      reports: [item, ...state.reports.filter((r) => r.id !== item.id)],
      activity: [entry, ...state.activity],
    }))
    setNotice({
      message: persistenceWarning
        ? 'Relatório mantido nesta sessão.'
        : 'Relatório salvo neste navegador.',
      undo: { kind: 'save', id: item.id, previous, title: item.title },
    })
    return true
  }
  function remove(id: string) {
    const item = current.current.reports.find((r) => r.id === id)
    if (!item) return
    const entry = event('Relatório removido: ' + item.title, describeReport(item))
    commit((state) => ({
      reports: state.reports.filter((r) => r.id !== id),
      activity: [entry, ...state.activity],
    }))
    setNotice({ message: 'Relatório removido.', undo: { kind: 'delete', report: item } })
  }
  function undo() {
    const action = notice?.undo
    if (!action) return
    const entry = event(
      action.kind === 'save'
        ? 'Salvamento desfeito: ' + action.title
        : 'Remoção desfeita: ' + action.report.title,
    )
    commit((state) => ({
      reports:
        action.kind === 'save'
          ? [
              ...(action.previous ? [action.previous] : []),
              ...state.reports.filter((r) => r.id !== action.id),
            ]
          : [action.report, ...state.reports.filter((r) => r.id !== action.report.id)],
      activity: [entry, ...state.activity],
    }))
    setNotice({ message: 'Ação desfeita.' })
  }
  return { ...data, warning, notice, save, remove, undo, dismissNotice: () => setNotice(null) }
}
