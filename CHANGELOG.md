# Changelog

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
