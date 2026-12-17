# Opções para escolher

Isto não é um prompt para colar inteiro. É um cardápio: veja **sobre o que é o seu site**, escolha o que combina e leve só a sua escolha para o agente, junto com o [`PROMPT.md`](./PROMPT.md). Nada aqui é obrigatório.

## 1. Sobre o que é o seu site?

Pontos de partida, não regras. Os números de menu são os do passo 5.8 do prompt.

| Seu site é... | Paleta | Menu no celular | Movimento que ajuda |
|---|---|---|---|
| Loja ou catálogo | A, C ou E | 1 (encolhe ao rolar) e 6 (busca embaixo) | produto voa para a sacola, card vira a tela |
| Painel, sistema ou SaaS | A ou D | 7 (menu lateral) | quase nenhum: ação repetida abre na hora |
| Finanças | F ou D | 2 (pílula flutuante) | números rolando, confirmação clara |
| Saúde e bem-estar | D | 2 (pílula flutuante) | poucas animações, curtas e calmas |
| Comida, café ou delivery | E ou C | 1 (encolhe ao rolar) | carrossel com encaixe, pulsar ao adicionar |
| Academia, esporte ou evento | B ou A | 3 (cresce e vira menu) | entrada em sequência |
| Portfólio, música ou cultura | C ou A | 9 (título que encolhe) | revelar imagem, elemento compartilhado |
| Conteúdo, blog ou notícias | C ou D | 9 (título que encolhe) | o mínimo |
| Arquitetura ou imóveis | C ou A | 9 (título que encolhe) | revelar foto, pouco texto animado |
| Turismo ou hospedagem | E ou A | 1 (encolhe ao rolar) | carrossel com encaixe, revelar foto |
| Serviços | D ou B | 6 (busca embaixo) ou 1 | o mínimo, confirmação clara |

Não achou o seu? Diga ao agente o assunto e peça 2 ou 3 opções com a recomendação dele.

## 2. Paletas na regra 60/30/10

60% da tela na cor **base** (fundos), 30% na **secundária** (blocos, texto, superfícies de apoio) e 10% no **destaque** (botão principal e o que precisa chamar atenção).

| | Clima | Base 60% | Secundária 30% | Destaque 10% | Texto sobre o destaque |
|---|---|---|---|---|---|
| A | Noite e coral | `#12141C` | `#C9CED6` | `#FF6B4A` | escuro `#111111` |
| B | Lona, azul e amarelo | `#ECEAE7` | `#1B3A6B` | `#F5C518` | escuro `#111111` |
| C | Marfim, nogueira e índigo | `#F2EFE8` | `#4A3326` | `#3D5AFE` | branco |
| D | Clínico e verde-petróleo | `#F4F8F7` | `#17494D` | `#0F7A6C` | branco |
| E | Creme, café e tomate | `#FBF5EC` | `#3B2418` | `#B83A1B` | branco |
| F | Verde-noite e menta | `#0F1B17` | `#B7C9C1` | `#4ADE80` | escuro `#111111` |

- O texto sobre o destaque, na tabela, passa o contraste AA (4,5:1).
- Na paleta B, o amarelo quase some sobre a base: use-o só como **fundo** com texto escuro, nunca como texto ou borda fina.
- A paleta é o começo. Os demais tokens (bordas, texto de apoio, estados e o outro tema) o agente deriva e confere.

### Partir de uma cor sua

Já tem a cor principal da marca? Dá para derivar o resto dela em HSB (matiz, saturação, brilho):

| Papel | Como derivar | Exemplo a partir de `#003BB2` (220°, 100%, 70%) |
|---|---|---|
| Principal | a sua cor | `#003BB2` |
| Destaque | matiz − 137,5° (ângulo áureo) e brilho +25 pontos | `#97F200` |
| Claro | mesmo matiz, saturação × 0,382, brilho 81% | `#809ACF` |
| Escuro | mesmo matiz, brilho × 0,382 | `#001744` |

- É um ponto de partida, não garantia: em algumas cores o destaque fica parecido com a principal (contraste de 1,3:1 em teste). Confira o contraste AA e ajuste o matiz ou o brilho.
- Escolha qual das quatro cores vira base (60%), secundária (30%) e destaque (10%).
- Peça direto ao agente: "minha cor principal é #003BB2; derive as outras e me mostre o contraste".

## 3. Detalhes de acabamento

Servem para qualquer assunto. Marque os que quiser.

- [ ] **Raio concêntrico:** raio de dentro = raio de fora menos o padding.
- [ ] **Borda com transparência:** em vez de uma cor hexadecimal sólida, para se misturar com qualquer fundo.
- [ ] **Paleta em OKLCH:** cores com o mesmo peso visual; em HSL, amarelo e azul "de mesma luminosidade" não parecem iguais.
- [ ] **Gradiente em OKLCH:** `linear-gradient(in oklch, ...)` mantém a cor viva no meio do caminho.
- [ ] **Ícone no peso da fonte:** a espessura do traço acompanha a do texto ao lado.
- [ ] **Máscara com fade:** lista horizontal que continua esmaece na borda, sem corte seco (`mask-image`).
- [ ] **Blur na troca de ícone:** um ícone vira o outro com um desfoque curto.
- [ ] **Profundidade no modo escuro:** sombra quase some; use superfícies mais claras para o que está por cima.
- [ ] **`dvh` no celular:** troque `100vh` por `100dvh`, que acompanha a barra do navegador.
- [ ] **`multiply` em foto de fundo branco:** `mix-blend-mode: multiply` faz o branco sumir sobre fundo claro.

## 4. Ideias de página e de movimento

Referências de estilo, para inspirar. Recrie do seu jeito, com seus textos e imagens; não copie código de terceiros sem conferir a licença.

**Abertura do site**
- [ ] Foto real em tela cheia, marca grande, uma frase e um único botão.
- [ ] Menu reduzido à palavra "Menu" no canto, quando há poucas páginas.
- [ ] Menu em pílulas flutuantes no topo, com busca (atalho `Ctrl+K` ou `⌘K`).
- [ ] Bloco de apresentação em texto grande, com muito respiro e um link com seta.

**Catálogo ou lista grande**
- [ ] Filtros por categoria com a contagem de itens em cada um.
- [ ] Prévia ao vivo dentro do próprio cartão.
- [ ] Favoritos.

**Microinterações de controles** (escolha poucas)
- [ ] Botão de ligar que estica ao pressionar.
- [ ] Segurar para confirmar uma ação perigosa; o preenchimento acompanha o dedo e termina em "Apagado".
- [ ] Botão ímã: no desktop, o botão se aproxima do cursor. Não existe no toque.
- [ ] Seletor segmentado (Dia, Semana, Mês, Ano) com o indicador deslizando.
- [ ] Carregamento de conteúdo: o esqueleto vira o conteúdo no mesmo lugar.
- [ ] Botão que vira barra de progresso e termina em "Pronto".
- [ ] Menu que nasce do botão que foi tocado.
- [ ] Busca que abre suave e mostra a sugestão enquanto se digita.
- [ ] Controle deslizante com o valor acompanhando o dedo.
- [ ] Coração de curtir com animação de enchimento.

**Movimento, por gatilho** (escolha poucos; valem os limites do passo 5.10 do prompt)

| Gatilho | Exemplos |
|---|---|
| Passar o mouse | imagem que reage, rastro de imagens |
| Rolagem | cartões que se empilham, texto ou foto que se revela |
| Clique | cortina entre slides |
| Carregamento | título que se escreve |
| Teclado | atalho de busca, setas no carrossel |

Referência visitada: [oacervo.app](https://oacervo.app/), acervo de templates e componentes animados, com licença própria.

## 5. Como usar com o agente

Cole depois do prompt, trocando o que estiver entre colchetes:

```
Meu site é sobre [assunto]. Destas opções, quero: paleta [letra ou "sugira"], menu [número ou "sugira"], e os detalhes [lista].
O que eu marquei como "sugira": me mostre 2 ou 3 opções com a sua recomendação antes de aplicar.
```
