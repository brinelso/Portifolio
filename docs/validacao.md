# Build Log · Validação inicial da Fase 3

> Registro histórico da primeira entrega. A [revisão das interações](interacoes.md) documenta a versão atual, incluindo as prévias ilustrativas, a foto, o formulário e as novas medições.

**Resultado local** — As três execuções de cada perfil atingiram a meta de 95 ou mais nas quatro categorias. A mediana móvel de LCP permaneceu praticamente igual. A redução mais clara apareceu nos bytes transferidos e no tempo de exibição do maior elemento no desktop.

## Ambiente e protocolo

- Base `f0d478d` (mesma aplicação do merge `1663111`, com documentação) em `http://127.0.0.1:3431/`. Versão final `daff902` em `http://127.0.0.1:3434/`. Ambas em modo de produção local.
- macOS 27.3.1, Node 24.18.1, npm 12.2.3, Next.js 15.5.27, Lighthouse 13.9.1 e HeadlessChrome 159. As execuções foram feitas em 27/12/2026 UTC em horários diferentes. As condições de carga podem variar.
- Três processos independentes por perfil, com armazenamento do navegador reiniciado e limitação simulada do Lighthouse. Mobile usa o perfil padrão. Desktop usa `--preset=desktop`. O cache do servidor de imagens pode persistir entre rodadas.
- A base compilou e gerou a página inicial com 153 kB de JS inicial segundo o Next. O comando de lint original encerrou com código 1 no assistente interativo de configuração.
- A versão final passou em `npm ci`, `npm run lint` sem avisos, `tsc --noEmit`, `npm run build`, `npm run start` e `git diff --check`. O Next reportou 140 kB de JS inicial. O npm avisa que o ESLint 9 está fora de suporte. É a maior série compatível com o intervalo declarado por eslint-config-next 15.5.27. Rever em conjunto ao atualizar o Next.

## Resultados

### Medianas das três execuções

| Versão e perfil | Desempenho | Acessibilidade | Boas práticas | SEO | LCP (ms) | CLS | TBT (ms) | Transferência (bytes) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Base mobile | 100 | 91 | 96 | 100 | 755,1 | 0 | 0 | 872.272 |
| Final mobile | 100 | 100 | 100 | 100 | 755,2 | 0 | 5 | 259.974 |
| Base desktop | 100 | 91 | 96 | 100 | 619,4 | 0 | 0 | 872.272 |
| Final desktop | 100 | 100 | 100 | 100 | 304,6 | 0 | 0 | 270.058 |

O peso transferido caiu cerca de 70% no mobile e 69% no desktop. Parte dessa diferença vem da substituição das cinco ilustrações por texto e gráficos vetoriais. Repetir a auditoria ao inserir as capturas reais. O tempo de bloqueio mediano mobile aumentou de 0 para 5 ms. Os valores são de laboratório. A avaliação não mede INP de campo nem garante uma nota na hospedagem pública.

### Execuções individuais

LCP indica o tempo para apresentar o maior elemento visível, CLS indica a instabilidade do layout e TBT indica o tempo total de bloqueio. Os tempos estão arredondados a uma casa decimal quando necessário.

| Execução | Desempenho | Acessibilidade | Boas práticas | SEO | LCP (ms) | CLS | TBT (ms) | Bytes |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| antes/mobile-1 | 100 | 91 | 96 | 100 | 758,1 | 0 | 1,5 | 872.272 |
| antes/mobile-2 | 100 | 91 | 96 | 100 | 754,3 | 0 | 0 | 872.272 |
| antes/mobile-3 | 100 | 91 | 96 | 100 | 755,1 | 0 | 0 | 872.272 |
| antes/desktop-1 | 100 | 91 | 96 | 100 | 619,4 | 0 | 0 | 872.272 |
| antes/desktop-2 | 100 | 91 | 96 | 100 | 619,6 | 0 | 0 | 872.272 |
| antes/desktop-3 | 100 | 91 | 96 | 100 | 613,8 | 0 | 0 | 872.272 |
| final/mobile-1 | 100 | 100 | 100 | 100 | 764,7 | 0 | 5,5 | 259.976 |
| final/mobile-2 | 100 | 100 | 100 | 100 | 755,2 | 0 | 2,5 | 259.974 |
| final/mobile-3 | 100 | 100 | 100 | 100 | 754,9 | 0 | 5 | 259.974 |
| final/desktop-1 | 100 | 100 | 100 | 100 | 304,6 | 0 | 0 | 270.058 |
| final/desktop-2 | 100 | 100 | 100 | 100 | 305,1 | 0 | 0 | 270.058 |
| final/desktop-3 | 100 | 100 | 100 | 100 | 304,6 | 0 | 0 | 270.058 |

O anexo local `docs/relatorios-locais/lighthouse.zip` contém os 12 pares de arquivos HTML e JSON e o script utilizado. O pacote foi validado com `unzip -t` e ficou fora do histórico Git. Para repetir, instale Lighthouse 13.9.1 em um diretório de auditoria separado, execute a build com `npm run start -- --hostname 127.0.0.1 --port 3434` no projeto e rode `bash measure.sh nova-rodada 3434` no diretório de auditoria.

## Inspeções adicionais

- **Responsividade.** Não houve rolagem horizontal nas larguras 320, 390, 640, 768, 900, 1101, 1366 e 1440 px. Em 1366 × 768, o nome do primeiro projeto e a nota sobre permissões aparecem na abertura. Em 390 × 844, aparecem nome, formação, projetos e currículo.
- **Teclado.** Nos seis diálogos, Enter abriu a ficha, o título recebeu foco e Esc devolveu o foco ao botão de origem em desktop e 320 px. Conferidos também Tab e Shift+Tab na ficha do SciTec OS. Foi corrigida uma disputa de foco ao fechar e reabrir fichas rapidamente.
- **Conteúdo e mídia.** O HTML pré-renderizado inclui um H1, seis artigos, links e âncoras válidos internamente. Sem vídeo montado ou telas ilustrativas na abertura. O jogo reproduziu no navegador com controles nativos. Nas seis auditorias finais, o MP4 não foi solicitado ao carregar a página. Na primeira rodada mobile o pôster chegou como AVIF de 750 px. No desktop o pôster veio em 640 px e o retrato em 384 px.
- **Compartilhamento.** Uma build separada com origem de teste local confirmou canonical, metadados OG/Twitter, URL de Person, robots e sitemap. Imagem social conferida em 1200 × 630. A build auditada usa a configuração sem domínio. O sitemap permanece vazio e os endereços absolutos ficam omitidos até a confirmação de SITE_URL.
- **Limites.** A inspeção usou um navegador de desktop com larguras simuladas. Não houve teste em dispositivo físico, VoiceOver, zoom nativo de 200% ou preferência de movimento reduzido habilitada no sistema. O suporte à redução foi revisado no código. As notas automáticas não substituem esses testes.

## Pendências de conteúdo

1. Confirmar a origem pública antes de configurar `SITE_URL` e repetir a verificação de compartilhamento.
2. Obter autorização e capturas sem dados sensíveis de SciTec OS e Leads integrado. Enviar as telas reais de Bit-AI, Portal SUS e Voidware. Os antigos `tela.webp` continuam classificados como ilustrativos e não são exibidos.
3. Confirmar a tarefa individual no Voidware. O crédito atual é coletivo.
4. Se existirem, fornecer exemplo liberado e critério de avaliação da IA, demonstrações públicas, link do Portal SUS, estados e períodos ausentes. Nenhuma dessas lacunas foi preenchida com suposições.

Consulte o [plano de captura](plano.md) e as [instruções de manutenção](../README.md).
