import BarChart3 from 'lucide-react/icons/bar-chart-3'
import Check from 'lucide-react/icons/check'
import CheckCircle2 from 'lucide-react/icons/check-circle-2'
import Table2 from 'lucide-react/icons/table-2'
import Target from 'lucide-react/icons/target'
import Trash2 from 'lucide-react/icons/trash-2'
import { aggregate, formatValue } from './model'
import type { Report } from './model'
import { Dialog } from '../../shared/Dialog'

export function Stepper({ step }: { step: 'describe' | 'review' }) {
  const labels = ['Descrever', 'Revisar', 'Salvar']
  const active = step === 'describe' ? 0 : 1
  return (
    <ol className="stepper" aria-label="Etapas de criação">
      {labels.map((label, index) => (
        <li
          key={label}
          aria-current={index === active ? 'step' : undefined}
          className={'step ' + (index === active ? 'current' : index < active ? 'done' : '')}
        >
          <span>{index < active ? <Check size={15} aria-hidden="true" /> : '0' + (index + 1)}</span>
          {label}
        </li>
      ))}
    </ol>
  )
}
export function SourceFields() {
  return (
    <div className="field-chips mt-2.5 flex flex-wrap gap-1.5">
      {['Receita', 'Pedidos', 'Região', 'Produto', 'Mês'].map((field) => (
        <span key={field}>{field}</span>
      ))}
    </div>
  )
}
export function Preview({ report }: { report: Report }) {
  const { groups, total } = aggregate(report)
  const max = Math.max(...groups.map((group) => group.value), 1)
  return (
    <section className="preview" aria-label="Prévia dos dados" aria-live="polite">
      <div className="preview-heading flex items-center justify-between">
        <div>
          <div className="preview-kicker">
            <BarChart3 size={14} aria-hidden="true" /> PRÉVIA DOS DADOS
          </div>
          <h3>
            {report.metric} por {report.dimension.toLowerCase()}
          </h3>
        </div>
        <Target size={19} aria-hidden="true" />
      </div>
      {groups.length ? (
        <>
          <ul className="bars">
            {groups.map((group, index) => (
              <li className="bar-row" key={group.label}>
                <div>
                  <span>{group.label}</span>
                  <strong>{formatValue(group.value, report.metric)}</strong>
                </div>
                <div className="bar-track" aria-hidden="true">
                  <div
                    className={'bar-fill shade-' + index}
                    style={{ width: (group.value / max) * 100 + '%' }}
                  />
                </div>
              </li>
            ))}
          </ul>
          <div className="preview-total">
            <span>{report.metric === 'Ticket médio' ? 'Média geral' : 'Total'}</span>
            <strong>{formatValue(total, report.metric)}</strong>
          </div>
        </>
      ) : (
        <div className="no-data">
          <Table2 size={22} aria-hidden="true" />
          <strong>Sem dados neste período</strong>
          <span>Escolha um mês com dados para salvar o relatório.</span>
        </div>
      )}
    </section>
  )
}
type ConfirmationProps = {
  kind: 'save' | 'update' | 'delete'
  name: string
  onConfirm: () => void
  onDismiss: () => void
}
export function ConfirmationDialog({ kind, name, onConfirm, onDismiss }: ConfirmationProps) {
  const title =
    kind === 'delete'
      ? 'Remover relatório?'
      : kind === 'update'
        ? 'Confirmar atualização'
        : 'Confirmar salvamento'
  return (
    <Dialog
      title={title}
      onDismiss={onDismiss}
      icon={kind === 'delete' ? <Trash2 size={20} /> : <CheckCircle2 size={20} />}
    >
      <p>
        {kind === 'delete'
          ? '“' +
            name +
            '” será removido deste navegador. Você poderá desfazer a ação logo após a remoção.'
          : '“' +
            name +
            '” será ' +
            (kind === 'update' ? 'atualizado' : 'salvo') +
            ' neste navegador com os parâmetros revisados.'}
      </p>
      <div className="dialog-actions flex justify-end gap-2">
        <button className="button secondary" type="button" data-initial-focus onClick={onDismiss}>
          Cancelar
        </button>
        <button className="button primary" type="button" onClick={onConfirm}>
          {kind === 'delete' ? 'Remover' : 'Confirmar'}
        </button>
      </div>
    </Dialog>
  )
}
