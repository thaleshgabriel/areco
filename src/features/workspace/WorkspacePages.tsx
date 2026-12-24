import { useState } from 'react'
import ArrowRight from 'lucide-react/icons/arrow-right'
import ChevronRight from 'lucide-react/icons/chevron-right'
import Clock3 from 'lucide-react/icons/clock-3'
import Database from 'lucide-react/icons/database'
import FileBarChart from 'lucide-react/icons/file-bar-chart'
import FileText from 'lucide-react/icons/file-text'
import Plus from 'lucide-react/icons/plus'
import Trash2 from 'lucide-react/icons/trash-2'
import { ConfirmationDialog, SourceFields } from '../reports/components'
import { paths, reportPath } from '../../shared/navigation'
import type { Activity, SavedReport } from '../reports/model'

function dateLabel(date: string) {
  return new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' }).format(
    new Date(date),
  )
}
function Heading({
  title,
  description,
  action,
}: {
  title: string
  description: string
  action?: boolean
}) {
  return (
    <div className="page-heading flex items-end justify-between gap-5">
      <div>
        <div className="eyebrow">
          <span className="eyebrow-line" /> WORKSPACE
        </div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {action && (
        <a className="button primary" href={paths.newReport}>
          <Plus size={17} aria-hidden="true" /> Novo relatório
        </a>
      )}
    </div>
  )
}
export function ReportsPage({
  reports,
  onRemove,
  overview = false,
}: {
  reports: SavedReport[]
  onRemove: (id: string) => void
  overview?: boolean
}) {
  const [removeId, setRemoveId] = useState<string | null>(null)
  const selected = reports.find((report) => report.id === removeId)
  return (
    <>
      <Heading
        title={overview ? 'Visão geral' : 'Meus relatórios'}
        description="Relatórios salvos neste navegador para o ambiente Atlas Demo."
        action
      />
      <section className="panel list-panel">
        <div className="list-heading">
          <h2>Relatórios</h2>
          <span className="count">{reports.length}</span>
        </div>
        {reports.length === 0 ? (
          <div className="empty">
            <div className="feature-icon">
              <FileBarChart size={23} aria-hidden="true" />
            </div>
            <h3>Nenhum relatório salvo</h3>
            <p>Comece descrevendo uma pergunta sobre os pedidos de venda.</p>
            <a className="button primary" href={paths.newReport}>
              <Plus size={16} aria-hidden="true" /> Criar relatório
            </a>
          </div>
        ) : (
          <ul>
            {reports.map((report) => (
              <li className="report-row" key={report.id}>
                <div className="source-icon">
                  <FileText size={19} aria-hidden="true" />
                </div>
                <a className="row-title" href={reportPath(report.id)}>
                  <strong>{report.title}</strong>
                  <small>
                    {report.period} · {report.dimension} · {dateLabel(report.savedAt)}
                  </small>
                </a>
                <button
                  className="icon-button"
                  type="button"
                  aria-label={'Remover ' + report.title}
                  onClick={() => setRemoveId(report.id)}
                >
                  <Trash2 size={17} />
                </button>
                <a
                  className="icon-button"
                  href={reportPath(report.id)}
                  aria-label={'Abrir ' + report.title}
                >
                  <ChevronRight size={18} />
                </a>
              </li>
            ))}
          </ul>
        )}
      </section>
      {selected && (
        <ConfirmationDialog
          kind="delete"
          name={selected.title}
          onDismiss={() => setRemoveId(null)}
          onConfirm={() => {
            onRemove(selected.id)
            setRemoveId(null)
          }}
        />
      )}
    </>
  )
}
export function SourcesPage() {
  return (
    <>
      <Heading
        title="Fontes de dados"
        description="Consulte o contexto disponível para o assistente."
      />
      <section className="panel list-panel">
        <div className="list-heading">
          <div className="source-icon">
            <Database size={20} aria-hidden="true" />
          </div>
          <h2>Pedidos de venda</h2>
        </div>
        <div className="source-details">
          <p>
            Dados fictícios de janeiro a março de 2026. Os valores são agregados por região ou
            produto.
          </p>
          <SourceFields />
          <a className="button primary" href={paths.newReport}>
            Criar relatório <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </section>
    </>
  )
}
export function ActivityPage({ activity }: { activity: Activity[] }) {
  return (
    <>
      <Heading title="Atividade" description="Histórico local das ações em relatórios." />
      <section className="panel list-panel">
        <div className="list-heading">
          <h2>Histórico</h2>
        </div>
        {activity.length === 0 ? (
          <div className="empty">
            <div className="feature-icon">
              <Clock3 size={22} aria-hidden="true" />
            </div>
            <h3>Nenhuma atividade ainda</h3>
            <p>As ações de salvar e remover relatórios aparecerão aqui.</p>
          </div>
        ) : (
          <ul>
            {activity.map((item) => (
              <li className="activity-row" key={item.id}>
                <Clock3 size={18} aria-hidden="true" />
                <div className="activity-content">
                  <strong>{item.message}</strong>
                  {item.details && (
                    <details>
                      <summary>Ver parâmetros</summary>
                      <p>{item.details}</p>
                    </details>
                  )}
                </div>
                <small>{dateLabel(item.at)}</small>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  )
}
