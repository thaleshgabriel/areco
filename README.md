# Thales · Estúdio de relatórios

Protótipo de criação de relatórios de vendas com assistência simulada. A pessoa descreve uma análise, revisa a proposta e confirma o salvamento.

[Acessar o protótipo](https://areco-five.vercel.app/) · [Assistir ao vídeo](https://drive.google.com/file/d/1k-gdVZHJLra0V4XRXBepUhwwXIIbwiU3/view?usp=drive_link) · [Repositório](https://github.com/thaleshgabriel/areco/)

## Problema

Uma analista de negócios pode saber qual pergunta precisa responder sem saber como traduzi-la para métrica, agrupamento e período na configuração de um relatório. Uma escolha incorreta pode gerar uma leitura enganosa; conferir todos os campos manualmente também acrescenta esforço. Este protótipo explora se uma proposta editável, acompanhada de uma prévia, ajuda a configurar e conferir o relatório.

O problema e a persona são hipóteses de produto, ainda sem entrevistas ou observações com usuários. O plano de pesquisa e as métricas propostas estão em [docs/discovery.md](docs/discovery.md).

## Decisões de produto e implementação

- Limitar o recorte a relatórios de vendas com dados fictícios, três métricas, dois agrupamentos e períodos definidos. Assim, a proposta e a prévia podem ser conferidas sem acessar dados da empresa.
- Tratar a IA como assistência simulada por regras locais. Ela reconhece termos conhecidos e sugere parâmetros; não é um agente autônomo nem um modelo generativo.
- Manter a pessoa responsável por revisar e editar os campos e por decidir se salva ou remove. Confirmação, estados de erro e vazio e opção de desfazer ajudam a corrigir interpretações ou ações equivocadas.
- Não conectar backend, ERP ou serviço de IA neste protótipo. Isso mantém a demonstração executável com dados locais e permite avaliar o fluxo antes de propor integrações.
- Usar React, TypeScript e Tailwind com componentes reaproveitáveis, tokens visuais e responsabilidades separadas entre interface, modelo e armazenamento local.

O agente não acessa dados reais, não gere permissões, não decide ações de negócio nem altera o ERP. Uma interpretação pode estar errada e precisa ser revisada; uma futura integração também exigiria validar dados, permissões e responsabilidades com as equipes da empresa.

## Executar

Use Node.js 22.18 ou superior na série 22, ou Node.js 24 ou superior, com npm.

```bash
npm ci
npm run dev
```

Abra o endereço exibido pelo Vite. O projeto usa React, TypeScript, Vite e Tailwind CSS 4.

Para auditar o build de produção no Lighthouse, execute `npm run perf:serve` e abra `http://localhost:4173`. Veja [docs/performance.md](docs/performance.md).

## Verificar

```bash
npm run check
npm run lint
npm run format:check
npm run build
npm test
```

Os testes de interface usam Google Chrome instalado. `npm run format` aplica a formatação do Prettier. Os testes usam a porta 5173 por padrão e podem usar outra porta pela variável `PLAYWRIGHT_PORT`.

## Fluxo

1. Escolha uma pergunta de exemplo ou descreva uma análise de receita, pedidos ou ticket médio.
2. Gere a proposta e confira fonte, métrica, agrupamento, período e prévia.
3. Ajuste os parâmetros e confirme o salvamento. Abril não contém dados.
4. Abra um relatório salvo para atualizar seus parâmetros. Consulte a atividade e use **Desfazer** após salvar ou remover.

As páginas têm endereços próprios por fragmento, como `#/relatorios` e `#/fontes`. Relatórios editados usam seu identificador local. A navegação funciona com os botões de voltar e avançar do navegador.

## Organização

- `src/app/App.tsx` reúne a composição da aplicação e a navegação entre páginas.
- `src/features/reports/ReportBuilder.tsx` contém a criação e a edição de relatórios.
- `src/features/reports/model.ts` contém os dados fictícios, a interpretação e as agregações.
- `src/features/reports/storage.ts` valida a leitura e trata falhas de armazenamento local.
- `src/features/reports/useReportWorkspace.ts` coordena alterações, histórico e desfazer.
- `src/features/workspace/WorkspacePages.tsx` reúne as páginas de relatórios, fontes e atividade.
- `src/features/reports/components.tsx` contém prévia, campos da fonte, etapas e confirmações de relatório.
- `src/shared/Dialog.tsx` contém o diálogo genérico compartilhado pela aplicação.
- `src/shared/navigation.ts` define os endereços e acompanha a navegação.
- `src/shared/style.css` reúne tokens Tailwind, estilos de componentes e regras responsivas.
- `src/main.tsx` inicializa o React e carrega os estilos globais.
- `tests` contém testes de domínio e de interface.

## Limites da assistência

A interpretação usa um vocabulário limitado e regras locais. Aceita uma métrica, um agrupamento e um período por pergunta. Pedidos com filtros específicos, múltiplos períodos ou termos desconhecidos recebem orientação para reformular. Quando omitidos, agrupamento e período assumem região e março de 2026. A revisão informa esses padrões.

Os dados são fictícios. Não há modelo de linguagem, backend ou integração com ERP. A pessoa decide quando salvar. Os dados ficam no navegador e o histórico é local. Se o armazenamento falhar ou contiver um formato inesperado, a interface informa a limitação e preserva o conteúdo que não conseguiu ler.

## Produto e discovery

O modelo de produto e a cobertura do enunciado estão em [docs/modelo-produto.md](docs/modelo-produto.md). As referências, hipóteses e o plano de validação estão em [docs/discovery.md](docs/discovery.md).

## Vídeo e roteiro

[Assistir ao vídeo de apresentação](https://drive.google.com/file/d/1k-gdVZHJLra0V4XRXBepUhwwXIIbwiU3/view?usp=drive_link).

## Com mais tempo

1. Entrevistaria analistas para confirmar o problema, entender o fluxo atual e identificar termos e erros recorrentes antes de ampliar a interpretação.
2. Testaria o protótipo com tarefas equivalentes no processo atual, medindo tempo, configuração correta, correções e confiança. Ajustaria as metas depois de observar resultados do piloto.
3. Avaliaria com produto, engenharia e segurança os requisitos de integração com fontes reais, permissões, privacidade e auditoria antes de implementar qualquer acesso ao ERP.
4. Permitiria adicionar ou retirar campos da consulta do relatório, mantendo a prévia sincronizada com as escolhas. Isso mudaria apenas o conteúdo da consulta, sem alterar os campos ou dados da fonte.
5. Expandiria a interpretação e os estados de erro com base nas necessidades observadas, incluindo filtros e comparações apenas quando houvesse regras claras para conferir a prévia.
6. Validaria acessibilidade e desempenho em dispositivos e navegadores usados pelas pessoas participantes.

## Uso de IA no desenvolvimento

O Codex apoiou a estruturação do produto, a implementação e a documentação. A revisão posterior separou responsabilidades, tornou a edição explícita, restringiu interpretações ambíguas e acrescentou verificações de tipos, lint, formatação e testes.
