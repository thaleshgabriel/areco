# Discovery · criação assistida de relatórios

## Pessoa, problema e relevância

A pessoa escolhida é uma analista de negócios que conhece os indicadores da empresa, mas não necessariamente sabe transformar uma pergunta comercial nos campos de configuração de um relatório. Ela precisa consultar os pedidos de venda e comparar resultados por período, região ou produto. Consultores que apoiam a configuração do ERP podem ter a mesma necessidade, mas não são o foco principal desta proposta.

O problema de trabalho proposto é converter uma pergunta como “qual foi a receita por região em março?” em um relatório com a métrica, o agrupamento e o período corretos. A pessoa precisa configurar esses campos e conferir se a prévia responde à pergunta original.

Um agrupamento ou período interpretado incorretamente pode produzir uma comparação enganosa e influenciar uma decisão do negócio. Conferir cada configuração também cria esforço adicional para quem conhece o negócio, mas não quer depender de conhecimento técnico de relatórios. Essa relevância é uma hipótese, não um resultado observado.

O que se sabe é que o enunciado descreve uma plataforma usada para configurar consultas e gerar relatórios, inclusive por pessoas que não são necessariamente técnicas. O enunciado não informa com que frequência a dificuldade ocorre, quanto tempo ela consome ou quais erros são mais comuns. Não realizei entrevistas, observações ou análise quantitativa de relatórios existentes.

## Referências estudadas e aplicação

- [Microsoft Research, Guidelines for Human-AI Interaction](https://www.microsoft.com/en-us/research/project/guidelines-for-human-ai-interaction/). As orientações abordam o que a pessoa deve saber quando começa a usar a IA e como deve interagir quando o sistema falha. Apliquei essa referência identificando a assistência como simulada, mostrando os parâmetros propostos e deixando a decisão de salvar com a pessoa. A publicação orienta o desenho da interação. Ela não confirma que esta persona tenha o problema descrito.
- [Microsoft HAX Toolkit, Support efficient correction](https://www.microsoft.com/en-us/haxtoolkit/guideline/support-efficient-correction/). A diretriz recomenda facilitar a edição e a recuperação quando uma saída da IA está incorreta. A proposta torna métrica, agrupamento e período editáveis e oferece desfazer após salvar ou remover. No protótipo, a IA é uma interpretação local limitada, e não um modelo generativo.
- [Nielsen Norman Group, Progressive Disclosure](https://www.nngroup.com/articles/progressive-disclosure/). O artigo explica como revelar opções secundárias sob demanda para reduzir a complexidade inicial. Apliquei o princípio aos campos da fonte, ocultos até a pessoa pedir para vê-los. Mantive métrica, período e prévia juntos na revisão porque são usados em conjunto para conferir a resposta.

Estas referências são princípios para formular e avaliar a experiência. Nenhuma delas constitui pesquisa com usuários do produto ou evidência de que esta solução funciona melhor no contexto específico do ERP.

## Hipótese e como medir

**Hipótese.** Se a analista puder expressar a pergunta em linguagem comum e conferir uma proposta editável com fonte e prévia, ela produzirá o relatório correto com menos esforço do que configurando cada campo desde o início.

**Estudo proposto.** Primeiro, conversar com 6 a 8 analistas que criem ou solicitem relatórios no fluxo atual. Pedir que descrevam uma tarefa recente, reconstruam como escolheram os campos e apontem onde precisaram confirmar uma interpretação. Registrar diferenças entre pessoas e situações antes de presumir que todos seguem o mesmo fluxo.

Em seguida, testar uma tarefa equivalente no fluxo atual e no protótipo, alternando a ordem entre participantes. Usar exemplos com métricas e períodos diferentes. O protótipo usará somente dados fictícios, então o estudo poderá avaliar a compreensão e a configuração dos campos, mas não comprovará a correspondência com os dados do ERP.

| Medida               | Definição                                                                                |
| -------------------- | ---------------------------------------------------------------------------------------- |
| Tempo                | Tempo do início da tarefa até a pessoa considerar o relatório pronto                     |
| Configuração correta | Métrica, agrupamento e período correspondem ao resultado esperado definido para a tarefa |
| Correções            | Número de alterações feitas após a primeira configuração ou proposta                     |
| Confiança            | Avaliação da pessoa depois da tarefa, acompanhada de uma breve justificativa             |

**Critério inicial de sucesso.** Buscar uma redução de pelo menos 25% no tempo mediano, sem que a taxa de configurações corretas fique mais de 5 pontos percentuais abaixo do fluxo atual. Com uma amostra pequena, os resultados servem para identificar padrões e problemas, não para afirmar significância estatística. A meta deve ser reconsiderada depois do piloto.

Observar se as pessoas notam os padrões de período e agrupamento, detectam uma prévia sem dados e sabem corrigir uma proposta. Se a configuração ficar mais rápida, mas os erros aumentarem, a hipótese não estará apoiada.

## Recorte e escolhas

Escolhi a criação de relatórios porque o resultado pode ser conferido com uma prévia visível. Esse recorte permite observar se a IA interpretou corretamente a pergunta e deixa clara a decisão que continua com a pessoa.

O protótipo cobre uma fonte fictícia de pedidos de venda, três métricas, dois agrupamentos e períodos de janeiro a abril de 2026. A interpretação segue regras locais com vocabulário conhecido. Filtros específicos, comparações entre períodos, fontes adicionais e perguntas ambíguas ficam fora deste fluxo. O sistema pede reformulação quando não entende a pergunta.

Deixei de fora a criação de telas e tabelas, as automações, a execução de alterações no ERP, a integração com um modelo de linguagem e a colaboração entre várias pessoas. Cada uma exigiria um problema e uma forma de avaliação próprios, além de desviar o protótipo do momento de configuração e conferência do relatório.

As entrevistas e o estudo comparativo ainda não foram realizados. Também não foram testados dados de uma empresa nem regras reais do ERP. Antes de expandir o escopo, validaria com analistas se o problema ocorre, como varia entre funções e quais interpretações são mais difíceis de conferir.

## Trabalho agêntico e limites de atuação

O assistente tem uma tarefa estreita: mapear uma pergunta para métrica, agrupamento e período conhecidos e mostrar uma prévia com dados fictícios. No código atual isso é uma simulação determinística local, não um agente autônomo nem um modelo de linguagem.

A analista revisa os campos interpretados e os resultados, corrige a proposta ou pede outra interpretação. Ela mantém a decisão de salvar ou remover. O assistente não deve acessar dados empresariais reais, gerir permissões, decidir ações de negócio ou efetuar mudanças no ERP. Uma leitura errada pode induzir uma análise equivocada; por isso, a proposta é editável, conferível e exige confirmação humana, e qualquer atuação sobre dados ou processos reais fica fora do escopo deste protótipo.
