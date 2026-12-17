---
name: sem-cara-de-ia
description: Cria ou audita telas, sites e interfaces com direção própria, em vez do visual genérico de IA. Use quando a pessoa pedir para criar, melhorar, redesenhar ou auditar front-end, layout, paleta, tipografia, menu, login, animação, versão para celular ou "cara de IA".
argument-hint: "[criar | auditar] [pasta do projeto]"
---

# sem-cara-de-ia

Esta skill aplica o padrão do repositório sem-cara-de-ia. Os arquivos moram na instalação do plugin, em `${CLAUDE_PLUGIN_ROOT}`. Leia-os de lá; não os copie para a sua memória nem os resuma de cabeça.

## O que fazer

1. Leia `${CLAUDE_PLUGIN_ROOT}/PROMPT.md`. O bloco de texto dentro dele são as instruções do projeto: siga-as passo a passo, com as etapas, o Plano B e as regras gerais.
2. Decida o modo pelo argumento (`$ARGUMENTS`) ou pelo pedido da pessoa:
   - **criar** (projeto novo ou tela nova): comece pelo passo 0 e pelo briefing (passo 1).
   - **auditar** (projeto que já existe): vá ao passo 11, que começa pelo norte.
3. Antes de desenhar, pergunte o assunto do site, o que ele precisa gerar e em que etapa está quem chega. Se faltar algo, faça UMA pergunta com todos os itens e uma sugestão para cada.
4. Para paleta, estilo visual, menu, movimento, página de venda e funil, leia `${CLAUDE_PLUGIN_ROOT}/OPCOES.md` e ofereça de 2 a 3 opções que combinem com o assunto, com a sua recomendação. Aplique só o que a pessoa escolher. Se ela trouxer uma cor, derive o resto pela receita do arquivo.
5. Para tokens e decisões visuais, o ponto de partida é `${CLAUDE_PLUGIN_ROOT}/starter/estilo-base.css`; o modelo do registro é `${CLAUDE_PLUGIN_ROOT}/starter/PADRAO-VISUAL.md` e o trecho do CLAUDE.md está em `${CLAUDE_PLUGIN_ROOT}/starter/CLAUDE-trecho.md`. Copie-os para o projeto, adaptando; o projeto existente tem prioridade (passo 0 do prompt).
6. Para conferir, rode o verificador sobre a pasta do projeto:

```bash
node "${CLAUDE_PLUGIN_ROOT}/scripts/checar-estilo.mjs" <pasta-do-projeto>
```

   Ele só lê arquivos. ERRO bloqueia; AVISO pede conserto ou o comentário `exceção: motivo`. Ele não substitui olhar a tela no navegador (passo 10).

## Regras que valem sempre

- Responda e escreva relatórios em português do Brasil.
- Não altere lógica, rotas, banco de dados nem textos de conteúdo: só o padrão visual.
- Se não conseguir abrir o navegador, escreva "não testei no navegador".
- Nos textos do prompt, "este repositório", `starter/`, `scripts/` e `OPCOES.md` se referem aos arquivos em `${CLAUDE_PLUGIN_ROOT}`, não ao projeto da pessoa.
