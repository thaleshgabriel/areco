export const metrics = ['Receita', 'Pedidos', 'Ticket médio'] as const
export const dimensions = ['Região', 'Produto'] as const
export const periods = [
  'Janeiro 2026',
  'Fevereiro 2026',
  'Março 2026',
  '1º trimestre 2026',
  'Abril 2026',
] as const
export type Metric = (typeof metrics)[number]
export type Dimension = (typeof dimensions)[number]
export type Period = (typeof periods)[number]
export type Report = { title: string; metric: Metric; dimension: Dimension; period: Period }
export type SavedReport = Report & { id: string; savedAt: string }
export type Activity = { id: string; message: string; at: string; details?: string }
type Sale = { month: number; region: string; product: string; revenue: number; orders: number }

// Dados fictícios usados exclusivamente na demonstração.
const sales: Sale[] = [
  { month: 1, region: 'Sudeste', product: 'Plano Essencial', revenue: 42000, orders: 70 },
  { month: 1, region: 'Sul', product: 'Plano Pro', revenue: 27000, orders: 30 },
  { month: 1, region: 'Nordeste', product: 'Plano Essencial', revenue: 18000, orders: 30 },
  { month: 1, region: 'Sudeste', product: 'Plano Pro', revenue: 24000, orders: 24 },
  { month: 2, region: 'Sudeste', product: 'Plano Essencial', revenue: 46800, orders: 78 },
  { month: 2, region: 'Sul', product: 'Plano Pro', revenue: 28800, orders: 32 },
  { month: 2, region: 'Nordeste', product: 'Plano Essencial', revenue: 19800, orders: 33 },
  { month: 2, region: 'Sudeste', product: 'Plano Pro', revenue: 26000, orders: 26 },
  { month: 3, region: 'Sudeste', product: 'Plano Essencial', revenue: 51000, orders: 85 },
  { month: 3, region: 'Sul', product: 'Plano Pro', revenue: 31500, orders: 35 },
  { month: 3, region: 'Nordeste', product: 'Plano Essencial', revenue: 21600, orders: 36 },
  { month: 3, region: 'Sudeste', product: 'Plano Pro', revenue: 29000, orders: 29 },
]
export const defaultReport: Report = {
  title: 'Receita por região',
  metric: 'Receita',
  dimension: 'Região',
  period: 'Março 2026',
}
const months: Record<Period, number> = {
  'Janeiro 2026': 1,
  'Fevereiro 2026': 2,
  'Março 2026': 3,
  '1º trimestre 2026': 0,
  'Abril 2026': 4,
}
const allowedWords = new Set([
  'quero',
  'acompanhar',
  'analisar',
  'ver',
  'mostrar',
  'relatorio',
  'de',
  'do',
  'dos',
  'da',
  'das',
  'por',
  'em',
  'no',
  'na',
  'o',
  'a',
  'os',
  'as',
  'um',
  'uma',
  'para',
  'e',
  'com',
  'receita',
  'faturamento',
  'venda',
  'vendas',
  'pedido',
  'pedidos',
  'ticket',
  'medio',
  'regiao',
  'produto',
  'plano',
  'janeiro',
  'fevereiro',
  'marco',
  'abril',
  'trimestre',
  'trimestral',
  'primeiro',
  '1',
  '1º',
  '2026',
])

/** Interpreta o vocabulário limitado da demonstração e recusa entradas ambíguas. */
export function propose(input: string): { report: Report; note: string } | null {
  const s = input
    .toLocaleLowerCase('pt-BR')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
  const words: string[] = s.match(/[a-z0-9º]+/g) ?? []
  if (!words.length || words.some((word) => !allowedWords.has(word))) return null
  const hasRevenue = /\b(receita|faturamento|vendas?)\b/.test(s)
  const hasOrders = /\bpedidos?\b/.test(s)
  const hasTicket = /\bticket\b/.test(s)
  if (!hasRevenue && !hasOrders && !hasTicket) return null
  if (hasRevenue && hasTicket) return null
  if (hasRevenue && hasOrders && /\be\b/.test(s)) return null
  if (/\bregiao\b/.test(s) && /\b(produto|plano)\b/.test(s)) return null
  const selectedMonths = ['janeiro', 'fevereiro', 'marco', 'abril'].filter((month) =>
    words.includes(month),
  )
  const quarter = /\b(trimestre|trimestral)\b/.test(s)
  if (selectedMonths.length > 1 || (quarter && selectedMonths.length > 0)) return null
  const metric: Metric = hasTicket ? 'Ticket médio' : hasRevenue ? 'Receita' : 'Pedidos'
  const dimension: Dimension = /\b(produto|plano)\b/.test(s) ? 'Produto' : 'Região'
  const period: Period = quarter
    ? '1º trimestre 2026'
    : selectedMonths[0] === 'janeiro'
      ? 'Janeiro 2026'
      : selectedMonths[0] === 'fevereiro'
        ? 'Fevereiro 2026'
        : selectedMonths[0] === 'abril'
          ? 'Abril 2026'
          : 'Março 2026'
  return {
    report: { title: metric + ' por ' + dimension.toLowerCase(), metric, dimension, period },
    note:
      'Fonte Pedidos de venda. ' +
      (!/\b(regiao|produto|plano)\b/.test(s) ? 'Agrupamento padrão por região. ' : '') +
      (!quarter && !selectedMonths.length ? 'Período padrão em março de 2026. ' : '') +
      'Confira os parâmetros e a prévia antes de salvar.',
  }
}
export function aggregate(report: Report) {
  const rows = sales.filter(
    (s) => report.period === '1º trimestre 2026' || s.month === months[report.period],
  )
  const groups = new Map<string, { revenue: number; orders: number }>()
  for (const row of rows) {
    const label = report.dimension === 'Região' ? row.region : row.product
    const group = groups.get(label) ?? { revenue: 0, orders: 0 }
    group.revenue += row.revenue
    group.orders += row.orders
    groups.set(label, group)
  }
  const value = (r: { revenue: number; orders: number }) =>
    report.metric === 'Receita'
      ? r.revenue
      : report.metric === 'Pedidos'
        ? r.orders
        : r.orders
          ? r.revenue / r.orders
          : 0
  const total = rows.reduce(
    (a, r) => ({ revenue: a.revenue + r.revenue, orders: a.orders + r.orders }),
    { revenue: 0, orders: 0 },
  )
  return {
    groups: Array.from(groups, ([label, group]) => ({ label, value: value(group) })).sort(
      (a, b) => b.value - a.value,
    ),
    total: value(total),
    orders: total.orders,
  }
}
export function formatValue(value: number, metric: Metric) {
  return new Intl.NumberFormat(
    'pt-BR',
    metric === 'Pedidos'
      ? {}
      : {
          style: 'currency',
          currency: 'BRL',
          maximumFractionDigits: 2,
        },
  ).format(value)
}
export function describeReport(report: Report) {
  return report.metric + ' · ' + report.dimension + ' · ' + report.period
}
export function makeId() {
  return crypto.randomUUID()
}
