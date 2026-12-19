# sem-cara-de-ia

Kit para agentes de IA (Claude Code, Cursor, Codex...) criarem sites e produtos digitais **com direção própria**, em vez da média genérica que a IA entrega sozinha: um prompt, opções por assunto, um estilo base e um verificador.

Feito para quem programa com ajuda de IA e quer que o resultado saia com cara de produto, não com espaçamento aleatório e menus parecendo HTML puro.

## Comece por aqui

Você não precisa entender de código para usar. Escolha o que quer fazer:

| Eu quero... | Caminho |
|---|---|
| criar um site ou uma tela do zero | [Criar](#1-criar-do-zero) |
| melhorar um projeto que já existe | [Auditar](#2-auditar-um-projeto-que-já-existe) |
| só saber se está tudo certo, sem mudar nada | [Conferir](#3-só-conferir) |

**Palavras que aparecem aqui**
- **Agente de IA:** o assistente que escreve o código por você (Claude Code, Cursor, Codex...).
- **Prompt:** o texto de instruções que você dá ao agente. O [`PROMPT.md`](./PROMPT.md) é o nosso.
- **Skill:** um conjunto de instruções que o agente carrega sozinho, quando você chama o nome dela.
- **Plugin:** a embalagem que instala a skill no Claude Code (veja [Instalar como skill](#instalar-como-skill-do-claude-code)).

**Antes de começar, escolha uma das duas formas (uma vez só):**
- **Instalar o plugin** (Claude Code): você passa a chamar `/sem-cara-de-ia:sem-cara-de-ia` e o resto é automático. Os passos estão em [Instalar como skill](#instalar-como-skill-do-claude-code).
- **Colar o prompt** (qualquer agente): abra o [`PROMPT.md`](./PROMPT.md), copie o bloco e cole no agente. Nas frases abaixo, diga "siga o prompt" no lugar de chamar a skill.

### 1. Criar do zero

**Para quem:** vai começar um site ou uma tela nova.

**O que escrever:**
- Com o plugin: `/sem-cara-de-ia:sem-cara-de-ia criar`
- Com o prompt colado: "Siga o prompt e crie o site do meu projeto."

**O que o agente vai perguntar** (responda em frases simples):
- Sobre o que é o site. Ex.: "É o site de um escritório de arquitetura em Belo Horizonte."
- O que ele precisa gerar. Ex.: "Pedidos de orçamento."
- Em que momento está quem chega. Ex.: "Ainda está conhecendo e comparando."

Não sabe responder algo? Diga **"sugira"** e ele propõe 2 ou 3 opções com a recomendação dele.

**O que acontece depois:** ele oferece opções de paleta, estilo visual, menu e movimento para o seu assunto (você escolhe pela letra ou pelo nome, ou pede "sugira"), cria as telas e confere o resultado.

**O que você recebe:** as telas no padrão escolhido, o arquivo `PADRAO-VISUAL.md` com as decisões registradas (o próximo agente segue o mesmo sistema) e o resultado da conferência.

### 2. Auditar um projeto que já existe

**Para quem:** já tem um site ou app e quer deixá-lo com cara de produto, sem refazer tudo.

**O que escrever:**
- Com o plugin: `/sem-cara-de-ia:sem-cara-de-ia auditar`
- Com o prompt colado: "Siga o prompt, passo 11, e faça a auditoria deste projeto."

**O que o agente vai fazer:**
1. Perguntar o assunto do site, o que ele precisa gerar e em que momento está quem chega (o "norte"). Se você não responder, ele deduz do código e pede confirmação.
2. Oferecer opções para o seu assunto, com recomendação.
3. Entregar um **relatório** dos problemas, do mais grave ao menos grave: primeiro o que quebra o uso (estouro no celular, contraste, controles sem estilo, foco), depois a consistência, por último a estética.
4. **Esperar o seu OK** antes de mudar muito o layout.
5. Corrigir de baixo para cima (tokens, componentes, telas) e conferir de novo.

**O que você recebe:** o relatório, as correções aprovadas e o `PADRAO-VISUAL.md` com o norte registrado.

### 3. Só conferir

**Para quem:** quer saber se o visual segue o padrão, sem mudar nenhum arquivo.

**O que escrever:**
- Com o plugin: `/sem-cara-de-ia:sem-cara-de-ia conferir`
- Sem plugin, no terminal: `node scripts/checar-estilo.mjs ./meu-projeto`

**O que você recebe:** uma lista do que está fora do padrão, com o arquivo e a linha de cada item. Ele **só lê**: não muda nada.

**Limite importante:** a conferência lê o texto do código. Ela não abre a tela, então não vê contraste real, rolagem horizontal nem tamanho dos botões no toque. Isso só se confere olhando no navegador, com a janela estreita (360 px) e larga.

### Travou?

- "Não sei o que responder": diga "sugira".
- "O agente mudou mais do que eu queria": na auditoria ele deve esperar o seu OK; se não esperou, peça para desfazer e refazer só o que você aprovar.
- "Quero outra cor ou outro estilo": diga a cor que você quer (ele calcula as outras) ou peça outro estilo do [`OPCOES.md`](./OPCOES.md).

## Por que existe

Dois incômodos me levaram a criar isso:

1. Quando a IA escreve o front, cada componente ganha um espaçamento diferente (`margin: 13px` aqui, `gap: 19px` ali, `padding: 27px` no próximo).
2. Menus, selects e calendários saem "crus", com o visual padrão do navegador.

A ideia é simples: **escrever as decisões antes de desenhar, obrigar o agente a seguir e conferir depois**. Tokens em vez de valores soltos, regras em vez de gosto, e um plano B para quando algo não encaixar.

## Como usar, passo a passo (para quem cola o prompt)

1. Abra o [`PROMPT.md`](./PROMPT.md), copie o bloco e cole no seu agente ao começar um projeto.
2. Preencha só o **briefing** (produto, público, tarefa principal, dados reais). Todo o resto vale para qualquer projeto.
3. Deixe o agente criar o `PADRAO-VISUAL.md` e os tokens. Depois rode o verificador:

```bash
node scripts/checar-estilo.mjs ./meu-projeto
```

Projeto que já existe? Use o **passo 11 (auditoria)** do prompt: ele lista o que está fora do padrão por ordem de gravidade e pede seu OK antes de mudar muito o layout.

## Instalar como skill do Claude Code

Em vez de colar o prompt, instale uma vez e use sempre. No Claude Code:

1. Adicione o repositório como fonte de plugins (em alguns casos este comando já instala o plugin):

```
/plugin marketplace add saviiolima/sem-cara-de-ia
```

2. Instale o plugin (pode ser que o passo 1 já tenha instalado; nesse caso este passo só confirma):

```
/plugin install sem-cara-de-ia@sem-cara-de-ia
```

3. Carregue sem reiniciar:

```
/reload-plugins
```

4. Use. Chame `/sem-cara-de-ia:sem-cara-de-ia` (ou peça para criar ou auditar uma tela, e o Claude usa a skill sozinho). A skill lê o `PROMPT.md`, o `OPCOES.md`, o estilo base e o verificador direto da instalação, então não há cópia para ficar velha.

**Atualizar:** o plugin não tem `version` fixa, então cada commit novo neste repositório conta como atualização. Quem instalou recebe com `/plugin marketplace update sem-cara-de-ia` e `/reload-plugins`, ou liga a atualização automática do marketplace em `/plugin` e depois em Marketplaces. A atualização automática vem desligada por padrão em marketplaces de terceiros.

## O que tem aqui

| Arquivo | Para quê |
|---|---|
| [`PROMPT.md`](./PROMPT.md) | O prompt completo: briefing, identidade visual, tokens, layout, componentes, mínimos, Plano B, sinais de interface genérica, registro, conferência e auditoria. |
| [`OPCOES.md`](./OPCOES.md) | Cardápio por assunto do site: 15 paletas 60/30/10, menu, movimento e detalhes de acabamento, para escolher. |
| [`skills/sem-cara-de-ia/SKILL.md`](./skills/sem-cara-de-ia/SKILL.md) | A skill do Claude Code. Só aponta para os outros arquivos, sem duplicar. |
| [`starter/estilo-base.css`](./starter/estilo-base.css) | Tokens iniciais: espaçamento, raios, tipografia, cores por papel, sombras, camadas e movimento. Tema claro, escuro e `prefers-reduced-motion`. |
| [`starter/PADRAO-VISUAL.md`](./starter/PADRAO-VISUAL.md) | Modelo do arquivo que o agente mantém no seu projeto, para o próximo agente seguir o mesmo sistema. |
| [`starter/CLAUDE-trecho.md`](./starter/CLAUDE-trecho.md) | Trecho curto para o `CLAUDE.md` ou `AGENTS.md`, que reforça as regras em toda sessão. |
| [`scripts/checar-estilo.mjs`](./scripts/checar-estilo.mjs) | Verificador estático, sem dependências. Só lê arquivos (não escreve, não usa rede). |

## O que o prompt decide por você

- **Espaçamento em base de 8** (4, 8, 16, 24, 32, 48, 64) e hierarquia pela proximidade entre os elementos.
- **Raios, tipografia, cores por papel, sombras, camadas e movimento** em escalas fixas, sem valores arbitrários.
- **Menus, dropdowns e selects** customizados e acessíveis. **Calendário e seletor de data** no padrão do projeto, em pt-BR. Nada de controle nativo "cru".
- **Uma cor de destaque** por projeto e um **elemento central** para cada tela, com o motivo escrito.
- **Navegação, login e movimento**: padrões de barra de menu, login com os provedores que você escolher e animações com função.
- **Bastidores**: para quem tem servidor, login, dados ou pagamento: o que perguntar, mínimos de segurança em linguagem simples, opções por necessidade e um verificador que acha segredos escritos no código.
- **Fontes**: pares por assunto, onde encontrar (Google Fonts e outras), como escolher e como carregar sem a página pular.
- **Celular e app**: zona do polegar, áreas seguras, teclado e toque na web; webapp instalável (PWA); e regras gerais de app nativo (iPhone e Android).
- **Mínimos**: texto de 16px, contraste AA, alvo de toque de 44px, 360px sem rolagem horizontal, foco visível e `prefers-reduced-motion`.

## Plano B: "se X não der certo, faça Y"

A parte que mais evita retrabalho. O prompt traz ordens de tentativa para os problemas comuns, do menos para o mais drástico. Alguns exemplos:

- **O texto não cabe?** Quebra a linha, desce um degrau da escala (nunca abaixo de 16px no corpo), reorganiza o layout e só então trunca com tooltip.
- **Estoura na horizontal em 360px?** Grid vira 1 coluna, confere o `min-width: 0`, a tabela vira lista ou rola dentro do próprio contêiner. Nunca `overflow-x: hidden` no body.
- **O contraste reprova?** Ajusta o token. Nunca "resolve" com sombra ou negrito.
- **O menu não cabe na tela?** Inverte ou desloca o popover, limita a altura com rolagem interna e, no mobile, vira gaveta ou folha de baixo.
- **O componente customizado não existe na stack?** Instala o base acessível, pergunta antes se não puder e, só em último caso, usa o nativo com estilo completo e um comentário `exceção: motivo`.
- **Não deu para abrir o navegador?** Escreve "não testei no navegador". Nunca diz que testou sem ter visto.

## O verificador

`scripts/checar-estilo.mjs` aponta, por arquivo e linha: valores arbitrários de espaçamento e raio, classes do Tailwind e valores de CSS (px ou rem) fora da escala, tamanhos de fonte fora da escala, cores soltas, `transition: all`, `z-index` acima da escala, `<select>` e `<input type="date">` nativos, `<div>` clicável, imagem sem `alt`, `dark:` espalhado, foco removido, zoom da página bloqueado e mais.

Nos **bastidores**, também lendo só o texto: chave ou senha escrita no código (AWS, Stripe, GitHub, chave privada e outras de formato conhecido), `.env` que nenhum `.gitignore` cobre, segredo em variável com prefixo público, CORS aberto, erro técnico enviado ao navegador, SQL montado com texto e cookie sem proteção. Ele nunca imprime o valor de um segredo e nunca lê o conteúdo de um `.env`.

```bash
node scripts/checar-estilo.mjs ./meu-projeto           # saída legível
node scripts/checar-estilo.mjs ./meu-projeto --json    # para outro agente ou CI ler
node scripts/checar-estilo.mjs ./meu-projeto --ignorar=legado,vendor
```

- Sai com **código 1** se houver ERRO (serve no CI). AVISO não falha.
- Exceção real? Comente `exceção: motivo` na mesma linha ou na de cima e ela é ignorada.
- Testes: `npm run teste` (roda nas fixtures em `scripts/fixtures/`). Requer Node 18 ou mais novo.

**Limites:** é uma análise de texto, não renderiza nada. Ela não vê contraste real, rolagem horizontal nem alvo de toque. Isso só se confere no navegador (360, 768 e 1280 px, claro e escuro), como manda o passo 10 do prompt. Nos bastidores, "nada encontrado" não quer dizer que o servidor está seguro: ele não vê permissões, validação nem configuração da hospedagem, e não substitui uma revisão de segurança.

## Estado do projeto

É a v1.19 e **ainda precisa de uso real em mais projetos**. Se algo falhar, ficar ambíguo ou faltar um caso no Plano B, abra uma issue contando o que aconteceu: é assim que ele melhora.

## Licença

[MIT](./LICENSE). Pode usar, copiar, adaptar e redistribuir, inclusive em projetos comerciais. Manter o aviso de copyright já basta.
