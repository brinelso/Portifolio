# Build Log · Revisão das interações

A versão anterior deixou a forma de abertura quase estática, limitou a stack a três linhas e escondeu o gameplay até a abertura da ficha. O retrato de 1200 × 1600 px chegou ao navegador de desktop em apenas 384 px de largura. O contato dependia de iniciar uma conversa pelo link de e-mail.

## O que mudou

- **Abertura.** O nó se transforma ao passar o mouse. A direção e a proximidade do cursor alteram a curva, a inclinação e a espessura das seções. Clique, toque, Enter e Espaço alternam entre nó, infinito, órbita e hélice. A animação para em repouso e fora de vista. O SVG estático mantém a forma antes da hidratação.
- **Cartões.** A capa tipográfica dá lugar à prévia quando o ponteiro entra no cartão. Cinco telas antigas são marcadas como “Prévia ilustrativa”. O jogo usa a gravação do repositório. As fichas têm visualização manual para teclado e toque.
- **Stack.** A grade de 28 linguagens, ferramentas e tecnologias é filtrável por projeto. Os dados vêm da lista de cada projeto. Os destaques indicam as tecnologias presentes no trabalho, sem atribuir a autoria inteira a João. Java e Spring Boot aparecem como interesses.
- **Retrato.** O navegador carrega o JPEG original por demanda. A foto ganha cor no hover e aparece colorida em dispositivos sem hover.
- **Contato.** Nome, e-mail e mensagem são validados antes da revisão. O visitante pode editar o rascunho, copiá-lo ou abrir o aplicativo de e-mail. O envio direto via Resend está preparado e desligado na prévia. Veja a [configuração](../README.md#contato).
- **Movimento reduzido.** A preferência do sistema desativa entradas, inclinação, rolagem automática, reprodução no hover e deformação contínua. A troca explícita de forma passa a ser instantânea.

## Medições locais

Aplicação do commit `c380cee` em produção local, em `http://127.0.0.1:3434/`. O lint sem avisos, a checagem TypeScript, o build do Next e a verificação de espaços do Git passaram. O Next reportou 146 kB de JS inicial, ante 140 kB na [primeira entrega](validacao.md).

Lighthouse 13.9.1, em três execuções por perfil com processos separados, armazenamento do navegador reiniciado e limitação simulada. Mesmo método da primeira entrega. Na rodada intermediária a entrada dos blocos reduzia o contraste e a nota de acessibilidade foi 96. A versão abaixo conserva o movimento sem reduzir a opacidade do texto.

| Perfil | Desempenho | Acessibilidade | Boas práticas | SEO | LCP (ms) | CLS | TBT (ms) | Bytes |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Mobile 1 | 100 | 100 | 100 | 100 | 916,5 | 0 | 0 | 270.357 |
| Mobile 2 | 100 | 100 | 100 | 100 | 905,0 | 0 | 5 | 270.355 |
| Mobile 3 | 100 | 100 | 100 | 100 | 904,4 | 0 | 5,5 | 270.355 |
| Desktop 1 | 100 | 100 | 100 | 100 | 344,6 | 0 | 0 | 300.395 |
| Desktop 2 | 100 | 100 | 100 | 100 | 343,1 | 0 | 0 | 300.395 |
| Desktop 3 | 100 | 100 | 100 | 100 | 344,7 | 0 | 0 | 300.395 |

O LCP mediano passou de 755,2 para 905,0 ms no mobile e de 304,6 para 344,6 ms no desktop. A transferência mediana aumentou em 10.381 e 30.337 bytes, respectivamente. Essas medições incluem a abertura da página. Em nenhuma das seis execuções o navegador solicitou o retrato, as telas ilustrativas ou o MP4 na abertura. Esses recursos têm custo adicional ao navegar. A auditoria de laboratório não mede a fluidez durante a interação nem garante os resultados da hospedagem pública.

O pacote local `docs/relatorios-locais/lighthouse-interacoes.zip` contém os seis pares de relatórios HTML e JSON e o script de medição. Para repetir, use o servidor na porta 3434 e execute `bash measure.sh nova-rodada 3434` em um diretório de auditoria com Lighthouse 13.9.1 instalado em `node_modules`.

## Verificações e limites

- As seis molduras mantiveram largura e altura positivas, sem rolagem horizontal da página a 320, 390, 520, 640, 767, 768, 820, 899, 900, 1024, 1366 e 1440 px.
- No navegador, foi possível mudar as formas com o ponteiro e pelo teclado, acionar as seis prévias, observar a rolagem, a reprodução do jogo e a retirada do vídeo ao sair do cartão. Testados os filtros da stack e a resolução entregue do retrato.
- A 320 e 1366 px, Enter abriu as seis fichas e Esc devolveu o foco ao botão correto. As cinco telas ilustrativas abriram por teclado.
- A revisão local preservou o texto ao editar e codificou acentos e caracteres especiais no link de e-mail. O teste isolado da ação de servidor simulou o provedor, incluindo falha de rede, recusa, aceitação, validação e controle de frequência. Nenhuma mensagem foi enviada.
- Os testes de largura usaram o navegador de desktop. Ainda falta verificar em aparelho físico, com leitor de tela e com a preferência de redução de movimento ativada no sistema. O tratamento dessa preferência foi inspecionado no código.

## O que ainda depende de João

1. Fornecer capturas reais autorizadas de SciTec OS, Leads integrado, Bit-AI, Portal SUS e Voidware, sem informações privadas. Manter o aviso até a troca.
2. Caso queira receber diretamente pelo formulário, configurar em ambiente privado um remetente verificado e a chave de envio. Validar a entrega real antes de divulgar essa opção.
3. Confirmar a origem pública para `SITE_URL`, a contribuição individual no Voidware e os períodos, estados, demonstrações e links ausentes, se existirem. O Portal SUS segue sem link público.
4. Para reforçar a prova de IA aplicada, fornecer um exemplo anonimizado de qualificação e o critério usado para avaliar a pontuação.
