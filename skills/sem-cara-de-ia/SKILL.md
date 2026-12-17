---
name: sem-cara-de-ia
description: Cria, audita ou confere telas, sites e interfaces com direção própria, em vez do visual genérico de IA. Use quando a pessoa pedir para criar, melhorar, redesenhar, auditar ou conferir front-end, layout, paleta, tipografia, menu, login, animação, versão para celular ou "cara de IA".
argument-hint: "[criar | auditar | conferir] [pasta do projeto]"
---

# sem-cara-de-ia

Esta skill aplica o padrão do repositório sem-cara-de-ia. Os arquivos moram na instalação do plugin, em `${CLAUDE_PLUGIN_ROOT}`. Leia-os de lá; não os copie para a sua memória nem os resuma de cabeça.

## O que fazer

1. Leia `${CLAUDE_PLUGIN_ROOT}/PROMPT.md`. O bloco de texto dentro dele são as instruções do projeto: siga-as passo a passo, com as etapas, o Plano B e as regras gerais.
2. Decida o modo pelo argumento (`$ARGUMENTS`) ou pelo pedido da pessoa:
   - **criar** (projeto novo ou tela nova): comece pelo passo 0 e pelo briefing (passo 1).
   - **auditar** (projeto que já existe): vá ao passo 11, que começa pelo norte.
   - **conferir** (só verificar, sem mudar nada): pule o resto e siga a seção "Modo conferir" abaixo.
   - Se não ficar claro qual dos três a pessoa quer, pergunte em uma linha: criar do zero, melhorar um projeto que já existe ou só conferir.
3. Antes de desenhar, pergunte o assunto do site, o que ele precisa gerar, em que etapa está quem chega e a plataforma (site, webapp instalável ou app nativo; no app, iPhone, Android ou os dois). Se faltar algo, faça UMA pergunta com todos os itens e uma sugestão para cada.
4. Para paleta, fonte, estilo visual, menu, bastidores (servidor, login, pagamento), movimento, página de venda e funil, leia `${CLAUDE_PLUGIN_ROOT}/OPCOES.md` e ofereça de 2 a 3 opções que combinem com o assunto, com a sua recomendação. Aplique só o que a pessoa escolher. Se ela trouxer uma cor, derive o resto pela receita do arquivo.
5. Para tokens e decisões visuais, o ponto de partida é `${CLAUDE_PLUGIN_ROOT}/starter/estilo-base.css`; o modelo do registro é `${CLAUDE_PLUGIN_ROOT}/starter/PADRAO-VISUAL.md` e o trecho do CLAUDE.md está em `${CLAUDE_PLUGIN_ROOT}/starter/CLAUDE-trecho.md`. Copie-os para o projeto, adaptando; o projeto existente tem prioridade (passo 0 do prompt).
6. Para conferir, rode o verificador sobre a pasta do projeto:

```bash
node "${CLAUDE_PLUGIN_ROOT}/scripts/checar-estilo.mjs" <pasta-do-projeto>
```

   Ele só lê arquivos e, além do visual, procura segredos escritos no código e descuidos comuns de servidor (nunca mostra o valor do segredo). ERRO bloqueia; AVISO pede conserto ou o comentário `exceção: motivo`. Ele não substitui olhar a tela no navegador (passo 10).

## Modo conferir

1. Descubra a pasta do projeto pelo argumento; se não houver, use a pasta atual e diga qual usou.
2. Rode o verificador do passo 6 acima nessa pasta. Não altere nenhum arquivo.
3. Explique o resultado em português simples, para quem não programa: primeiro os ERROS, depois os AVISOS; para cada um, diga em uma frase o que está errado, onde (arquivo e linha) e o que fazer. Agrupe os repetidos.
4. Se não houver nada, diga "nada encontrado", sem exagerar: o verificador só lê o texto do código.
5. Avise sempre o limite: ele não vê se o servidor está seguro (só lê texto) nem contraste real, rolagem horizontal nem tamanho do alvo de toque, que só se conferem olhando a tela (passo 10 do prompt). Se não puder abrir o navegador, escreva "não testei no navegador".
6. No fim, ofereça fazer a auditoria completa (passo 11) para corrigir; não corrija sem a pessoa pedir.

## Regras que valem sempre

- Responda e escreva relatórios em português do Brasil.
- Ao ajustar o visual, não altere lógica, rotas, banco de dados nem textos de conteúdo. Só mexa nos bastidores (servidor, dados, login, pagamento) se a pessoa pedir, seguindo o passo 5.14 do prompt; na auditoria, apenas relate e espere o OK.
- Se não conseguir abrir o navegador, escreva "não testei no navegador".
- Nos textos do prompt, "este repositório", `starter/`, `scripts/` e `OPCOES.md` se referem aos arquivos em `${CLAUDE_PLUGIN_ROOT}`, não ao projeto da pessoa.
