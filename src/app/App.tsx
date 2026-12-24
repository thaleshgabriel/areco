import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import ActivityIcon from 'lucide-react/icons/activity'
import BookOpen from 'lucide-react/icons/book-open'
import CheckCircle2 from 'lucide-react/icons/check-circle-2'
import ChevronRight from 'lucide-react/icons/chevron-right'
import CircleHelp from 'lucide-react/icons/circle-help'
import Database from 'lucide-react/icons/database'
import FileBarChart from 'lucide-react/icons/file-bar-chart'
import Layers3 from 'lucide-react/icons/layers-3'
import LayoutDashboard from 'lucide-react/icons/layout-dashboard'
import RotateCcw from 'lucide-react/icons/rotate-ccw'
import X from 'lucide-react/icons/x'
import { Dialog } from '../shared/Dialog'
import { paths, useRoute } from '../shared/navigation'
import { ReportBuilder } from '../features/reports/ReportBuilder'
import { useReportWorkspace } from '../features/reports/useReportWorkspace'

const ReportsPage = lazy(() =>
  import('../features/workspace/WorkspacePages').then((module) => ({
    default: module.ReportsPage,
  })),
)
const SourcesPage = lazy(() =>
  import('../features/workspace/WorkspacePages').then((module) => ({
    default: module.SourcesPage,
  })),
)
const ActivityPage = lazy(() =>
  import('../features/workspace/WorkspacePages').then((module) => ({
    default: module.ActivityPage,
  })),
)

const navigation = [
  { kind: 'overview', label: 'Visão geral', href: paths.overview, icon: LayoutDashboard },
  { kind: 'reports', label: 'Relatórios', href: paths.reports, icon: FileBarChart },
  { kind: 'sources', label: 'Fontes de dados', href: paths.sources, icon: Database },
  { kind: 'activity', label: 'Atividade', href: paths.activity, icon: ActivityIcon },
] as const

export function App() {
  const { route, hash } = useRoute()
  const workspace = useReportWorkspace()
  const [help, setHelp] = useState(false)
  const main = useRef<HTMLElement>(null)
  const previousHash = useRef(hash)
  const active = route.kind === 'new' || route.kind === 'edit' ? 'reports' : route.kind
  const currentLabel =
    navigation.find((item) => item.kind === active)?.label ?? 'Página não encontrada'
  const existing =
    route.kind === 'edit' ? workspace.reports.find((report) => report.id === route.id) : undefined
  useEffect(() => {
    if (previousHash.current === hash) return
    previousHash.current = hash
    main.current?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [hash])
  return (
    <div className="app-shell">
      <a
        className="skip-link"
        href="#main-content"
        onClick={(event) => {
          event.preventDefault()
          main.current?.focus()
        }}
      >
        Pular para o conteúdo
      </a>
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </span>
          <span>Thales</span>
        </div>
        <div className="workspace-label">WORKSPACE</div>
        <div className="workspace-card">
          <div className="workspace-icon">
            <Layers3 size={19} aria-hidden="true" />
          </div>
          <div>
            <strong>Atlas Demo</strong>
            <small>Ambiente de trabalho</small>
          </div>
        </div>
        <div className="nav-label">NAVEGAÇÃO</div>
        <nav className="nav" aria-label="Navegação principal">
          {navigation.map(({ kind, label, href, icon: Icon }) => (
            <a
              key={kind}
              href={href}
              aria-label={label}
              aria-current={active === kind ? 'page' : undefined}
              className={'nav-item ' + (active === kind ? 'active' : '')}
            >
              <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
              <span>{label}</span>
              {active === kind && <span className="active-dot" aria-hidden="true" />}
            </a>
          ))}
        </nav>
        <div className="side-bottom">
          <button type="button" className="help-link" onClick={() => setHelp(true)}>
            <CircleHelp size={19} aria-hidden="true" /> Ajuda do estúdio
          </button>
          <div className="profile">
            <div className="avatar" aria-hidden="true">
              AL
            </div>
            <div>
              <strong>Ana Lima</strong>
              <small>Analista de negócios</small>
            </div>
          </div>
        </div>
      </aside>
      <div className="content-shell">
        <header className="topbar">
          <div className="breadcrumbs">
            <span>Workspace</span>
            <ChevronRight size={15} aria-hidden="true" />
            <span>{currentLabel}</span>
            {(route.kind === 'new' || route.kind === 'edit') && (
              <>
                <ChevronRight size={15} aria-hidden="true" />
                <strong>{route.kind === 'new' ? 'Novo relatório' : 'Edição'}</strong>
              </>
            )}
          </div>
          <div className="top-actions flex items-center gap-[5px]">
            <button
              type="button"
              className="mobile-help icon-button"
              aria-label="Ajuda do estúdio"
              onClick={() => setHelp(true)}
            >
              <CircleHelp size={19} />
            </button>
            <div className="demo-pill">
              <span /> Demonstração
            </div>
          </div>
        </header>
        <main className="main" id="main-content" ref={main} tabIndex={-1}>
          {workspace.warning && (
            <p className="storage-warning" role="alert">
              {workspace.warning}
            </p>
          )}
          {route.kind === 'new' && <ReportBuilder key="new" onSave={workspace.save} />}
          {route.kind === 'edit' &&
            (existing ? (
              <ReportBuilder key={existing.id} existing={existing} onSave={workspace.save} />
            ) : (
              <NotFound />
            ))}
          <Suspense fallback={<p role="status">Carregando página…</p>}>
            {(route.kind === 'reports' || route.kind === 'overview') && (
              <ReportsPage
                key={route.kind}
                reports={workspace.reports}
                onRemove={workspace.remove}
                overview={route.kind === 'overview'}
              />
            )}
            {route.kind === 'sources' && <SourcesPage />}
            {route.kind === 'activity' && <ActivityPage activity={workspace.activity} />}
          </Suspense>
          {route.kind === 'notFound' && <NotFound />}
        </main>
      </div>
      {help && (
        <Dialog
          title="Ajuda do estúdio"
          onDismiss={() => setHelp(false)}
          icon={<BookOpen size={20} />}
        >
          <p>
            Descreva uma análise de receita, pedidos ou ticket médio. Revise os parâmetros e
            confirme o salvamento local.
          </p>
          <p>O assistente é simulado e usa dados fictícios. Nenhum serviço externo é chamado.</p>
          <button type="button" className="button primary" onClick={() => setHelp(false)}>
            Entendi
          </button>
        </Dialog>
      )}
      {workspace.notice && (
        <div className="toast" role="status">
          <CheckCircle2 size={19} aria-hidden="true" />
          <span>{workspace.notice.message}</span>
          {workspace.notice.undo && (
            <button type="button" onClick={workspace.undo}>
              <RotateCcw size={14} aria-hidden="true" /> Desfazer
            </button>
          )}
          <button type="button" aria-label="Fechar aviso" onClick={workspace.dismissNotice}>
            <X size={15} />
          </button>
        </div>
      )}
    </div>
  )
}
function NotFound() {
  return (
    <section className="panel list-panel">
      <h1>Página não encontrada</h1>
      <p>O relatório ou endereço solicitado não está disponível neste navegador.</p>
      <a className="button secondary mt-4" href={paths.reports}>
        Voltar aos relatórios
      </a>
    </section>
  )
}
