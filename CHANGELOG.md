# Changelog

## [1.19.0] - 2026-12-19

- Prompt, passo 4: montar em cinza antes de colorir e regras para painéis (número em um lugar só, ação perto do que afeta, botão com contexto, lista no lugar de rosca com muitas categorias).
- Sinais de interface genérica: faixa de boas-vindas, fileira de cartões de métrica repetidos e rosca com muitas fatias.
- `OPCOES.md`: ideias para painel ou sistema com dados.

## [1.18.0] - 2026-12-17

- Prompt: pergunta de servidor e dados no briefing; passo 5.14 (bastidores) com segredos, validação, permissões, login, banco, pagamento, erros, abuso, arquivos, LGPD e dependências; três casos novos no Plano B; sinais genéricos e conferência de bastidores; na auditoria, segredo no código vem primeiro.
- `OPCOES.md`, seção 10 "Bastidores": opções por necessidade (contato, login, dados, pagamento, e-mail, arquivos, agenda) e o que o verificador pega e não pega.
- Verificador: 9 regras novas lendo só o texto (segredo de formato conhecido, senha escrita no código, `.env` fora do `.gitignore`, segredo em variável pública, CORS aberto, erro técnico enviado ao navegador, SQL montado com texto, cookie sem proteção, segredo do JWT no código). Nunca imprime o valor de um segredo e nunca lê o conteúdo de um `.env`.
- Testes: os casos de bastidores são montados em pasta temporária, com os "segredos" fabricados em pedaços, para o repositório não ter texto com cara de chave.
- A regra "não altere lógica nem banco" agora vale ao ajustar o visual; bastidores só com pedido.

## [1.17.0] - 2026-12-17

- `OPCOES.md`, seção 7: virou "Antes de entregar e depois de publicar", com blocos de arquivos e rastreamento, cada página, velocidade e estabilidade, limpeza e pós-publicação (de 10 para cerca de 30 itens).
- Prompt, passo 10: itens de site público ampliados (imagem de compartilhamento, H1 único, nada pulando na tela, sem noindex, sem rastros de IA).

## [1.16.0] - 2026-12-17

- `OPCOES.md`: seção "Contato" nas ideias de página, com alternativas ao formulário longo (uma pergunta por vez, resumo e mensagem pronta no WhatsApp, atalho direto, formulário curto) e a orientação de medir antes de prometer resultado.

## [1.15.0] - 2026-12-17

- `OPCOES.md`: nove paletas novas (G a O) em 60/30/10, com contraste calculado e as limitações de cada uma anotadas; tabela por assunto atualizada.
- Duas ideias novas nos detalhes de acabamento: seleção com identidade própria e esboço antes da tela.
- Ficaram de fora, de propósito, as paletas em degradê roxo-azul e arco-íris (visual genérico de IA).

## [1.14.0] - 2026-12-17

- `OPCOES.md`: seção de fontes, com pares por assunto, onde encontrar (Google Fonts, Fontsource, Bunny Fonts, Fontshare), como escolher e como carregar.
- Prompt: fonte escolhida de propósito e com cobertura de pt-BR; regra de carregamento (3.6b); Plano B para fonte sem acento ou que atrasa; fonte padrão do framework entra nos sinais de interface genérica.
- `estilo-base.css`: comentário e exemplo de `@font-face`.

## [1.13.0] - 2026-12-17

- Briefing: nova pergunta de plataforma (site, webapp instalável ou app nativo).
- Passo 5.12 (webapp instalável) e 5.13 (app nativo, em qualquer tecnologia): convenção da plataforma, tokens em tema único, áreas seguras, texto do sistema, voltar, rede, permissões, leitor de tela e regras das lojas.
- Plano B: conflito entre plataforma e padrão visual; site e app com uma só fonte de tokens.
- Conferência: aviso de que o verificador cobre pouco em app nativo.

## [1.12.0] - 2026-12-17

- README: nova seção "Comece por aqui", com glossário e três caminhos (criar, auditar, conferir), cada um com a frase para escrever, o que o agente pergunta e o que a pessoa recebe.
- Skill: novo modo `conferir`, que roda o verificador sem alterar nada e explica o resultado em português simples; a skill pergunta qual modo quando não ficar claro.

## [1.11.1] - 2026-12-17

- README: instalação da skill em quatro passos, avisando que o passo 1 pode já instalar o plugin.
- Prompt: pergunta sempre se a pessoa quer instalar o kit como plugin, a menos que a skill já esteja instalada.

## [1.11.0] - 2026-12-17

- O repositório vira um plugin do Claude Code, com a skill `sem-cara-de-ia` (`.claude-plugin/` e `skills/`). A skill lê os arquivos do próprio repositório, então não duplica nada.
- Sem `version` no plugin: cada commit novo é uma atualização para quem instalou.

## [1.10.0] - 2026-12-17

- O projeto passa a se chamar `sem-cara-de-ia` (antes `front-sem-ia`): o escopo foi além do front.
- Nova descrição no README e no `package.json`.

## [1.9.0] - 2026-12-17

- Passo 11 (auditoria) do prompt: começa pelo norte (assunto, objetivo e etapa de quem chega), oferece opções para o assunto e registra as escolhas.
- Briefing com "Assunto e objetivo"; `PADRAO-VISUAL.md` com a seção "Norte".

## [1.8.0] - 2026-12-17

- `OPCOES.md`: segundo método de paleta (Fibonacci), estilos visuais e movimentos de design de produto, receita de título de abertura, lista para depois de publicar e formatos de oferta por etapa.
- Passo 4 do prompt: hierarquia, impressão dos 3 segundos e cor com significado variável.
- Passo 10 do prompt: itens para site público.

## [1.7.0] - 2026-12-17

- Passo 2 do prompt: quando a pessoa traz uma cor, o agente deriva as outras (com a conta), confere o contraste e oferece alternativas.
- Passo 5.10 do prompt: o agente oferece opções de microinteração quando a pessoa pedir.

## [1.6.0] - 2026-12-17

- `OPCOES.md`: receita para derivar a paleta a partir de uma cor (ângulo áureo) e microinterações de controles.
- Passo 5.10 do prompt: ação perigosa com segurar para confirmar ou desfazer.

## [1.5.0] - 2026-12-15

- Passo 5.11 do prompt: regras para celular (polegar, áreas seguras, teclado, toque, imagens).
- Plano B e conferência com os casos de celular.
- `estilo-base.css`: tokens de área segura e base de toque.

## [1.4.0] - 2026-12-15

- `OPCOES.md`: mais três assuntos de site e ideias de página, catálogo e movimento por gatilho.
- Passo 5.10 do prompt: o conteúdo não depende de animação para aparecer.

## [1.3.0] - 2026-12-15

- `OPCOES.md`: opções por assunto do site, com paletas na regra 60/30/10 e detalhes de acabamento.
- Passo 2 do prompt: o agente sugere opções quando nada foi escolhido.

## [1.2.0] - 2026-12-15

- Passo 5.8: padrões de navegação e barra de menu no mobile.
- Passo 5.9: tela de login e cadastro, com os provedores à escolha de quem usa o prompt (novo item no briefing).
- Passo 5.10: movimento e resposta (princípios de UX e animação).
- Plano B e sinais de interface genérica atualizados; `PADRAO-VISUAL.md` com os novos campos.

## [1.1.1] - 2026-12-15

Correções no verificador:

- Só `exceção: motivo` silencia um achado; antes bastava a palavra "exceção" num comentário qualquer.
- `<div onClick>` é acusado mesmo com uma arrow function antes, e `<img>` com `alt` não é mais acusado quando há `=>` na tag.
- Cor escrita na definição de uma variável CSS (`--nome: #fff`) não vira mais aviso de cor solta.

## [1.1.0] - 2026-12-15

Correções no verificador: cinco casos passavam sem aviso.

- Classes do Tailwind fora da base 8 (`p-3`, `gap-5`, `py-3.5`), e não só valores entre colchetes.
- `<div onclick>` em HTML puro.
- Valor solto ao lado de `var()`, como `margin: var(--space-2) 13px`.
- `font-size` e `border-radius` em `rem`.

Projetos que passavam na 1.0 podem começar a mostrar erros.

## [1.0.0] - 2026-12-02

Primeira versão pública.

- `PROMPT.md`: o prompt completo (briefing, identidade visual, tokens, layout, componentes, mínimos, Plano B, sinais de interface genérica, registro, conferência e auditoria de projeto existente).
- `starter/estilo-base.css`: tokens iniciais (espaçamento, raios, tipografia, cores por papel, sombras, camadas, movimento) com tema claro, escuro e `prefers-reduced-motion`.
- `starter/PADRAO-VISUAL.md` e `starter/CLAUDE-trecho.md`: modelos dos arquivos que o agente deve gerar.
- `scripts/checar-estilo.mjs`: verificador estático sem dependências, com testes (`npm run teste`).
