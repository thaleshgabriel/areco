# Medir performance

## Executar o build para auditoria

```bash
npm run perf:serve
```

Abra `http://localhost:4173` no Chrome e execute Lighthouse. O comando compila a aplicação e serve os arquivos de produção. Para desenvolvimento com atualização automática, continue usando `npm run dev`.

O servidor de desenvolvimento inclui React em modo de desenvolvimento e recursos do Vite. A auditoria de entrega deve usar o build. O Vite Preview serve o build para conferência local. Em uma publicação, use hospedagem estática com compressão de texto e cache para os arquivos com nomes versionados.

## Medições locais

Lighthouse móvel com throttling simulado, Chrome local e página inicial do estúdio. A pontuação pode variar com a máquina e as condições de execução.

| Métrica       | Build anterior | Build após ajustes    |
| ------------- | -------------- | --------------------- |
| Performance   | 100            | 100 em três execuções |
| FCP           | 1,4 s          | 1,4 s                 |
| LCP           | 1,4 s          | 1,4 s                 |
| TBT           | 0 ms           | 0 ms                  |
| CLS           | 0              | 0                     |
| Transferência | 84 KiB         | 84 KiB                |

No servidor de desenvolvimento, a transferência medida caiu de aproximadamente 8.495 KiB para 3.901 KiB após trocar a importação do catálogo completo de ícones por importações individuais. O ambiente de desenvolvimento ainda inclui o runtime de desenvolvimento do React e pode obter uma pontuação baixa no Lighthouse.

As páginas secundárias são carregadas sob demanda. A página inicial usa fontes do sistema e não possui imagem de conteúdo principal para pré-carregar. O relatório de produção deve ser medido novamente quando o layout ou a hospedagem mudar.
