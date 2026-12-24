# Modelo de produto · Thales

## Objetivo

Facilitar a criação de um relatório de vendas a partir de uma pergunta de negócio. A pessoa deve conseguir conferir a interpretação, corrigir parâmetros e confirmar o salvamento.

## Público e hipótese

A persona de referência é uma analista de negócios que acompanha vendas e conhece o significado dos indicadores. Consultores podem usar o mesmo fluxo. A hipótese é que aproximar pergunta, parâmetros e prévia reduz o esforço de configuração sem diminuir o acerto. Ainda não há pesquisa com usuários que confirme essa hipótese.

## Jornada proposta

| Etapa      | Pessoa                                       | Sistema                                          | Resultado esperado     |
| ---------- | -------------------------------------------- | ------------------------------------------------ | ---------------------- |
| Descrever  | Escreve a pergunta ou escolhe um exemplo     | Mostra a fonte disponível                        | Intenção inicial       |
| Propor     | Solicita a proposta                          | Interpreta termos conhecidos e sinaliza a espera | Rascunho editável      |
| Revisar    | Confere nome, métrica, agrupamento e período | Recalcula a prévia com os dados fictícios        | Configuração conferida |
| Confirmar  | Confirma o salvamento                        | Guarda o relatório no navegador                  | Relatório na lista     |
| Acompanhar | Reabre, remove ou desfaz uma ação            | Exibe a atividade local                          | Histórico consultável  |

## Estados previstos

- Inicial com pergunta vazia e exemplos.
- Geração em andamento com indicação visual.
- Entrada não reconhecida com orientação para reformular.
- Revisão com prévia calculada e parâmetros editáveis.
- Período sem dados com orientação para escolher outro período.
- Confirmação antes de salvar ou remover.
- Resultado com opção temporária de desfazer e histórico local.

## Cobertura do fluxo no protótipo

- **Carregamento:** a geração simulada informa que está em andamento e impede uma segunda solicitação até concluir.
- **Vazio:** um período sem registros mostra uma prévia vazia e impede o salvamento; a lista de relatórios e a atividade também têm estados vazios.
- **Erro:** perguntas fora do vocabulário disponível recebem orientação para reformular. Falhas de persistência ou parâmetros inválidos exibem uma mensagem recuperável.
- **Confirmação e desfazer:** salvar, atualizar e remover pedem confirmação quando aplicável. As ações de salvar e remover oferecem desfazer temporário.
- **Prevenção de erro:** título obrigatório, limites de entrada, prévia atualizada, revisão editável e botão de salvar desativado quando não há dados úteis.
- **Persistência:** os dados são fictícios e ficam no navegador. Se o armazenamento local falhar, a interface informa que a alteração vale apenas para a sessão.

O protótipo não modela permissões de acesso nem auditoria de segurança. A atividade exibida é um histórico de ações de produto no navegador, sem alegação de controle ou rastreabilidade de segurança.

## Divisão de responsabilidades

**O agente faz:** recebe a pergunta, reconhece apenas o vocabulário previsto e propõe métrica, agrupamento e período usando a fonte fictícia de pedidos. No protótipo, essa etapa é simulada por regras locais; não há modelo generativo nem serviço externo.

**A pessoa revisa:** confere a interpretação, o nome, a fonte, os parâmetros e os resultados da prévia; pode editar os campos ou reformular a pergunta se a proposta estiver errada ou vazia.

**Só a pessoa decide:** se a proposta atende à necessidade, se confirma o salvamento e se remove um relatório. A confirmação é explícita e as alterações podem ser desfeitas quando disponível.

**Onde o agente não entra:** não recebe dados reais ou sensíveis, não define permissões, não decide políticas ou ações de negócio, não publica relatórios e não grava alterações no ERP. Esses limites reduzem o impacto de uma interpretação incorreta e mantêm decisões e efeitos sobre o sistema da empresa sob controle humano. A atuação limitada ao contexto fictício também corresponde ao escopo demonstrável sem integração real.

## Limites

O recorte contempla uma fonte fictícia, três métricas e dois agrupamentos. A interpretação usa regras locais. A demonstração não conecta um modelo real, não opera sobre dados de clientes e não oferece gestão de acesso entre usuários. A implantação em um ERP exigiria avaliar as regras e os processos existentes com os responsáveis pelo produto.

## Critério de sucesso

Comparar tarefas equivalentes no fluxo atual e no protótipo. Medir tempo, acerto dos parâmetros, correções e confiança declarada. A meta proposta é reduzir em pelo menos 25% o tempo mediano, sem deixar a taxa de configurações corretas mais de 5 pontos percentuais abaixo do fluxo atual. A amostra planejada de 6 a 8 participantes servirá para identificar padrões, sem afirmar significância estatística. O plano completo está em docs/discovery.md.

## Cobertura do enunciado

| Ponto solicitado                         | Onde conferir                                                                                      |
| ---------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Pessoa, problema e importância           | Este modelo e discovery                                                                            |
| Referências e decisões                   | `docs/discovery.md`                                                                                |
| Hipótese e medição                       | Este modelo e discovery                                                                            |
| Escopo deixado de fora                   | Este modelo e discovery                                                                            |
| React, TypeScript e Tailwind             | Código em `src`                                                                                    |
| Caminho principal e estados alternativos | `src/features/reports/ReportBuilder.tsx`, `src/features/workspace/WorkspacePages.tsx` e esta seção |
| Dados fictícios, confirmação e desfazer  | `src/features/reports/useReportWorkspace.ts` e esta seção                                          |
| Permissões e auditoria de segurança      | Fora do protótipo; não implementadas                                                               |
| Componentes e padrões reutilizáveis      | `src/features/reports/components.tsx` e `src/shared/style.css`                                     |
| Participação da IA e decisão humana      | Este modelo, README e discovery                                                                    |
| Como executar e evoluir                  | README                                                                                             |
| Uso de IA no desenvolvimento             | README                                                                                             |
| Repositório público e vídeo              | Clipe silencioso e roteiro prontos; publicação do repositório e versão narrada pendentes           |

As permissões reais do ERP e sua auditoria de produção não estão implementadas neste protótipo. O histórico local serve para demonstrar a experiência de acompanhamento.
