import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import ArrowDownLeft from 'lucide-react/icons/arrow-down-left'
import ArrowLeft from 'lucide-react/icons/arrow-left'
import ArrowRight from 'lucide-react/icons/arrow-right'
import BookOpen from 'lucide-react/icons/book-open'
import ChevronDown from 'lucide-react/icons/chevron-down'
import CircleHelp from 'lucide-react/icons/circle-help'
import Database from 'lucide-react/icons/database'
import FileBarChart from 'lucide-react/icons/file-bar-chart'
import Lightbulb from 'lucide-react/icons/lightbulb'
import LoaderCircle from 'lucide-react/icons/loader-circle'
import Settings2 from 'lucide-react/icons/settings-2'
import ShieldCheck from 'lucide-react/icons/shield-check'
import Sparkles from 'lucide-react/icons/sparkles'
import Table2 from 'lucide-react/icons/table-2'
import { ConfirmationDialog, Preview, SourceFields, Stepper } from './components'
import { navigate, paths } from '../../shared/navigation'
import { aggregate, defaultReport, dimensions, metrics, periods, propose } from './model'
import type { Dimension, Metric, Period, Report, SavedReport } from './model'

const suggestions = [
  'Receita por região em março',
  'Pedidos por produto em fevereiro',
  'Ticket médio por região no trimestre',
]
type BuilderProps = { existing?: SavedReport; onSave: (report: Report, id?: string) => boolean }
export function ReportBuilder({ existing, onSave }: BuilderProps) {
  const [step, setStep] = useState<'describe' | 'review'>(existing ? 'review' : 'describe')
  const [prompt, setPrompt] = useState('')
  const [report, setReport] = useState<Report>(existing ?? defaultReport)
  const [note, setNote] = useState(
    'Relatório salvo neste navegador. Revise os parâmetros antes de atualizar.',
  )
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [confirm, setConfirm] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current)
    },
    [],
  )

  function generate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const proposal = propose(prompt)
    if (!proposal) {
      setError(
        'Não foi possível interpretar a pergunta. Use uma métrica, um agrupamento e um período de 2026. Filtros específicos e comparações ainda não estão disponíveis.',
      )
      return
    }
    setError('')
    setLoading(true)
    timer.current = setTimeout(() => {
      setReport(proposal.report)
      setNote(proposal.note)
      setStep('review')
      setLoading(false)
    }, 850)
  }
  function requestSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (report.title.trim() && aggregate(report).groups.length) setConfirm(true)
  }
  function save() {
    if (onSave(report, existing?.id)) {
      setConfirm(false)
      navigate(paths.reports)
    } else {
      setConfirm(false)
      setError('Não foi possível salvar. Confira os parâmetros e tente novamente.')
    }
  }
  return (
    <>
      <div className="page-heading flex items-end justify-between gap-5">
        <div>
          <div className="eyebrow">
            <span className="eyebrow-line" /> ESTÚDIO DE RELATÓRIOS
          </div>
          <h1>{step === 'describe' ? 'Novo relatório' : 'Revise sua proposta'}</h1>
          <p>
            {step === 'describe'
              ? 'Transforme uma pergunta do negócio em um relatório com ajuda da IA.'
              : 'Confira os dados e ajuste os detalhes antes de salvar.'}
          </p>
        </div>
        <a className="button secondary heading-action" href={paths.reports}>
          <FileBarChart size={17} aria-hidden="true" /> Meus relatórios
        </a>
      </div>
      <Stepper step={step} />
      <div className="workspace-grid">
        <section className="panel main-panel" aria-busy={loading}>
          {step === 'describe' ? (
            <>
              <div className="panel-heading flex items-center gap-[13px]">
                <div className="feature-icon">
                  <Sparkles size={22} aria-hidden="true" />
                </div>
                <div>
                  <h2>Assistente de relatórios</h2>
                  <p>Descreva o que você precisa acompanhar.</p>
                </div>
                <span className="ai-tag">IA simulada</span>
              </div>
              <form onSubmit={generate}>
                <div className="panel-body">
                  <label className="field-label" htmlFor="prompt">
                    O que você quer analisar?
                  </label>
                  <div className={'prompt-box ' + (error ? 'invalid' : '')}>
                    <textarea
                      id="prompt"
                      maxLength={500}
                      disabled={loading}
                      value={prompt}
                      aria-describedby={error ? 'prompt-error' : 'prompt-hint'}
                      aria-invalid={!!error}
                      onChange={(event) => {
                        setPrompt(event.target.value)
                        setError('')
                      }}
                      placeholder="Ex.: Quero acompanhar a receita por região em março de 2026."
                    />
                    <div className="prompt-meta">
                      <span>
                        <Sparkles size={14} aria-hidden="true" /> Descreva em suas palavras
                      </span>
                      <span>{prompt.length}/500</span>
                    </div>
                  </div>
                  {error && (
                    <p id="prompt-error" role="alert" className="error">
                      {error}
                    </p>
                  )}
                  <p id="prompt-hint" className="input-hint">
                    Disponível para receita, pedidos e ticket médio por região ou produto.
                  </p>
                  <div className="suggestions">
                    <div className="suggest-label">
                      <Lightbulb size={16} aria-hidden="true" /> Experimente uma pergunta
                    </div>
                    <div className="chips">
                      {suggestions.map((suggestion) => (
                        <button
                          type="button"
                          key={suggestion}
                          disabled={loading}
                          onClick={() => {
                            setPrompt(suggestion)
                            setError('')
                          }}
                        >
                          {suggestion}
                          <ArrowDownLeft size={14} aria-hidden="true" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="panel-footer flex items-center justify-between gap-3">
                  <span>
                    <ShieldCheck size={16} aria-hidden="true" /> Você revisa antes de salvar
                  </span>
                  <button
                    type="submit"
                    className="button primary"
                    disabled={loading || !prompt.trim()}
                  >
                    {loading ? <LoaderCircle className="spin" size={17} /> : <Sparkles size={17} />}{' '}
                    {loading ? 'Gerando proposta' : 'Gerar proposta'}
                    {!loading && <ArrowRight size={16} aria-hidden="true" />}
                  </button>
                </div>
                {loading && (
                  <p className="sr-only" role="status" aria-live="polite">
                    Interpretando a pergunta e preparando uma proposta.
                  </p>
                )}
              </form>
            </>
          ) : (
            <>
              <div className="panel-heading flex items-center gap-[13px]">
                <div className="feature-icon">
                  <Settings2 size={21} aria-hidden="true" />
                </div>
                <div>
                  <h2>Revisão do relatório</h2>
                  <p>Uma proposta editável com dados de exemplo.</p>
                </div>
                <span className="ai-tag">Rascunho</span>
              </div>
              <form onSubmit={requestSave}>
                <div className="panel-body review-body">
                  <div className="proposal-note flex items-start gap-2">
                    <CircleHelp size={16} aria-hidden="true" />
                    <span>{note}</span>
                  </div>
                  <label className="field-label" htmlFor="title">
                    Nome do relatório
                  </label>
                  <input
                    id="title"
                    required
                    value={report.title}
                    maxLength={80}
                    onChange={(event) => setReport({ ...report, title: event.target.value })}
                  />
                  <div className="fields-row">
                    <label>
                      Métrica
                      <select
                        value={report.metric}
                        onChange={(event) =>
                          setReport({ ...report, metric: event.target.value as Metric })
                        }
                      >
                        {metrics.map((value) => (
                          <option key={value}>{value}</option>
                        ))}
                      </select>
                    </label>
                    <label>
                      Agrupar por
                      <select
                        value={report.dimension}
                        onChange={(event) =>
                          setReport({ ...report, dimension: event.target.value as Dimension })
                        }
                      >
                        {dimensions.map((value) => (
                          <option key={value}>{value}</option>
                        ))}
                      </select>
                    </label>
                  </div>
                  <label className="field-label" htmlFor="period">
                    Período
                  </label>
                  <select
                    id="period"
                    value={report.period}
                    onChange={(event) =>
                      setReport({ ...report, period: event.target.value as Period })
                    }
                  >
                    {periods.map((value) => (
                      <option key={value}>{value}</option>
                    ))}
                  </select>
                  <Preview report={report} />
                  {error && (
                    <p role="alert" className="error">
                      {error}
                    </p>
                  )}
                </div>
                <div className="panel-footer flex items-center justify-between gap-3">
                  {existing ? (
                    <a className="button text-button" href={paths.reports}>
                      <ArrowLeft size={16} /> Voltar aos relatórios
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="button text-button"
                      onClick={() => {
                        setStep('describe')
                        setError('')
                      }}
                    >
                      <ArrowLeft size={16} /> Voltar
                    </button>
                  )}
                  <button
                    type="submit"
                    className="button primary"
                    disabled={!report.title.trim() || !aggregate(report).groups.length}
                  >
                    {existing ? 'Salvar alterações' : 'Salvar relatório'}{' '}
                    <ArrowRight size={16} aria-hidden="true" />
                  </button>
                </div>
              </form>
            </>
          )}
        </section>
        <aside className="context-column grid gap-3.5">
          <section className="panel context-panel">
            <div className="context-heading flex items-center gap-[9px]">
              <div className="small-icon">
                <Database size={19} aria-hidden="true" />
              </div>
              <h2>Contexto disponível</h2>
            </div>
            <p className="context-intro">A fonte usada para criar sua proposta.</p>
            <div className="source-card">
              <div className="source-top flex items-center gap-[9px]">
                <div className="source-icon">
                  <Table2 size={19} aria-hidden="true" />
                </div>
                <div>
                  <strong>Pedidos de venda</strong>
                  <small>Conjunto de dados</small>
                </div>
              </div>
              <div className="source-status">
                <span /> Disponível para análise
              </div>
              <button
                type="button"
                className="source-toggle"
                onClick={() => setExpanded(!expanded)}
                aria-expanded={expanded}
                aria-controls="source-fields"
              >
                Ver campos{' '}
                <ChevronDown size={15} className={expanded ? 'rotated' : ''} aria-hidden="true" />
              </button>
              <div id="source-fields" hidden={!expanded}>
                {expanded && <SourceFields />}
              </div>
            </div>
            <div className="context-foot">
              <CircleHelp size={15} aria-hidden="true" /> Dados fictícios de janeiro a março de
              2026.
            </div>
          </section>
          <section className="control-card">
            <div className="control-icon">
              <ShieldCheck size={20} aria-hidden="true" />
            </div>
            <div>
              <h3>O que o assistente faz</h3>
              <p>
                Interpreta termos conhecidos e propõe métrica, agrupamento e período usando a fonte
                fictícia deste protótipo.
              </p>
              <p>
                Você revisa e edita os parâmetros e a prévia. Só você decide se salva ou remove o
                relatório.
              </p>
              <p>
                O assistente não acessa dados reais, não altera o ERP e não executa ações ou
                decisões de negócio. A interpretação é limitada e deve ser conferida por você.
              </p>
            </div>
          </section>
        </aside>
      </div>
      {step === 'describe' && (
        <div className="bottom-note">
          <BookOpen size={17} aria-hidden="true" />
          <span>O assistente usa apenas o contexto disponível neste estúdio.</span>
        </div>
      )}
      {confirm && (
        <ConfirmationDialog
          kind={existing ? 'update' : 'save'}
          name={report.title}
          onConfirm={save}
          onDismiss={() => setConfirm(false)}
        />
      )}
    </>
  )
}
