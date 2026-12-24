import { expect, test } from '@playwright/test'
import { aggregate, defaultReport, propose } from '../src/features/reports/model'

test('calcula totais e período sem dados', () => {
  expect(aggregate(defaultReport).total).toBe(133100)
  expect(aggregate({ ...defaultReport, period: 'Abril 2026' }).groups).toEqual([])
  expect(aggregate({ ...defaultReport, period: '1º trimestre 2026' }).total).toBe(365500)
})

test('calcula ticket médio ponderado e interpreta termos conhecidos', () => {
  const result = aggregate({ ...defaultReport, metric: 'Ticket médio' })
  expect(result.total).toBeCloseTo(133100 / 185)
  expect(propose('Receita dos pedidos por produto em março')?.report).toMatchObject({
    metric: 'Receita',
    dimension: 'Produto',
    period: 'Março 2026',
  })
  expect(propose('Receita em dezembro de 2025')).toBeNull()
  expect(propose('Custos por produto')).toBeNull()
  expect(propose('Receita por região em janeiro e fevereiro')).toBeNull()
  expect(propose('Receita por região em São Paulo')).toBeNull()
  expect(propose('Receita e pedidos por região')).toBeNull()
})
