# Opções para escolher

Isto não é um prompt para colar inteiro. É um cardápio: veja **sobre o que é o seu site**, escolha o que combina e leve só a sua escolha para o agente, junto com o [`PROMPT.md`](./PROMPT.md). Nada aqui é obrigatório.

## 1. Sobre o que é o seu site?

Pontos de partida, não regras. Os números de menu são os do passo 5.8 do prompt.

| Seu site é... | Paleta | Menu no celular | Movimento que ajuda |
|---|---|---|---|
| Loja ou catálogo | A, C, E ou N | 1 (encolhe ao rolar) e 6 (busca embaixo) | produto voa para a sacola, card vira a tela |
| Painel, sistema ou SaaS | A ou D | 7 (menu lateral) | quase nenhum: ação repetida abre na hora |
| Finanças | F ou D | 2 (pílula flutuante) | números rolando, confirmação clara |
| Saúde e bem-estar | D, J ou G | 2 (pílula flutuante) | poucas animações, curtas e calmas |
| Comida, café ou delivery | E, O ou G | 1 (encolhe ao rolar) | carrossel com encaixe, pulsar ao adicionar |
| Academia, esporte ou evento | B, A, H ou K | 3 (cresce e vira menu) | entrada em sequência |
| Portfólio, música ou cultura | C, A, K ou N | 9 (título que encolhe) | revelar imagem, elemento compartilhado |
| Conteúdo, blog ou notícias | C ou D | 9 (título que encolhe) | o mínimo |
| Arquitetura ou imóveis | C ou A | 9 (título que encolhe) | revelar foto, pouco texto animado |
| Turismo ou hospedagem | E, A, H ou M | 1 (encolhe ao rolar) | carrossel com encaixe, revelar foto |
| Serviços | D, B, I ou L | 6 (busca embaixo) ou 1 | o mínimo, confirmação clara |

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
| G | Cereja e rosa | `#FFE8F0` | `#7A0019` | `#D60026` | branco |
| H | Pôr do sol | `#5B1A6B` | `#FFE08A` | `#FF6B4A` | escuro `#111111` |
| I | Mirtilo e campo | `#E6F7C8` | `#1E2A68` | `#4169E1` | branco |
| J | Floresta clara | `#F9FCF8` | `#0F3D2E` | `#166534` | branco |
| K | Ameixa e lima | `#542C5F` | `#F5F1E8` | `#C7E84B` | escuro `#111111` |
| L | Cobalto, sálvia e creme | `#FFF4DC` | `#3155FF` | `#A8D5BA` | escuro `#111111` |
| M | Marinho e âmbar | `#0B132B` | `#F4D6B0` | `#D97706` | escuro `#111111` |
| N | Ardósia e rosa | `#121212` | `#F1F5F9` | `#EC4899` | escuro `#111111` |
| O | Café, manteiga e coral | `#24211F` | `#F4D06F` | `#E85D3F` | escuro `#111111` |

- O texto sobre o destaque, na tabela, passa o contraste AA (4,5:1).
- Na paleta B, o amarelo quase some sobre a base: use-o só como **fundo** com texto escuro, nunca como texto ou borda fina.
- Na paleta L, o verde-sálvia sobre o creme dá só 1,5:1: use-o **só como fundo** de bloco ou botão, com texto escuro. O azul cobalto é o que serve de texto e de destaque forte (5,0:1 sobre o creme; texto branco sobre ele, 5,4:1).
- Nas paletas G, H, I e O, o destaque sobre a base fica entre 4,1:1 e 4,6:1: serve para botão e ícone grande, mas não para texto pequeno solto.
- As paletas H, K, M, N e O são escuras ou de contraste forte: peça o tema claro derivado se o produto precisar dos dois.
- Roxo e azul em degradê brilhante, ou o arco-íris completo, são o visual genérico que o prompt manda evitar. Por isso ficaram de fora, mesmo que o agente os encontre por aí.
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

**Outro método, com a sequência de Fibonacci** (1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144). Também parte de uma cor sua, em HSB:

| Papel | Como derivar | Exemplo a partir de `#6690E3` (220°, 55%, 89%) |
|---|---|---|
| Principal | a sua cor, com saturação e brilho tirados da sequência (ex.: 55 e 89) | `#6690E3` |
| Texto | mesmo matiz, saturação e brilho trocados (89 e 55) | `#0F398C` |
| Fundo | mesmo matiz, saturação 5% e brilho 100% | `#F2F6FF` |
| Destaque | matiz + 144°; se passar de 360°, subtraia 360 | `#E36E66` |

- Neste exemplo o texto sobre o fundo dá contraste de 9,8:1, mas a principal e o destaque sobre o fundo ficam abaixo de 3:1. Use-os como **fundo de botão e bloco**, com texto escuro por cima, e confira o contraste.
- Para comparar, peça ao agente os dois métodos e escolha pelo que ficar melhor na sua marca.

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
- [ ] **Seleção com identidade própria:** caixa de marcar e botão de escolha desenhados (por exemplo, um círculo que vira "check" com uma transição curta), em vez do controle padrão do navegador. Mantenha o foco visível e a área de toque de 44px.
- [ ] **Esboço antes da tela:** rabisque a tela no papel (ou em caixas simples) antes de abrir a ferramenta; decide a hierarquia sem cair no primeiro layout que vem.
- [ ] **`multiply` em foto de fundo branco:** `mix-blend-mode: multiply` faz o branco sumir sobre fundo claro.

## 4. Ideias de página e de movimento

Referências de estilo, para inspirar. Recrie do seu jeito, com seus textos e imagens; não copie código de terceiros sem conferir a licença.

**Abertura do site**
- [ ] Foto real em tela cheia, marca grande, uma frase e um único botão.
- [ ] Menu reduzido à palavra "Menu" no canto, quando há poucas páginas.
- [ ] Menu em pílulas flutuantes no topo, com busca (atalho `Ctrl+K` ou `⌘K`).
- [ ] Bloco de apresentação em texto grande, com muito respiro e um link com seta.

**Contato (quando o site precisa gerar mensagens ou pedidos)**

Cada campo a mais é um motivo para desistir. Em vez do formulário longo de sempre, escolha um destes:
- [ ] **Uma pergunta por vez:** "Com o que você precisa de ajuda?" com 3 ou 4 opções grandes para tocar, um botão de continuar e um indicador de etapa (1 de 4). Nada digitado até a última etapa, e o que já foi respondido não se perde ao voltar.
- [ ] **Resumo e mensagem pronta:** a última tela agradece pelo nome, mostra o que a pessoa escolheu e abre o WhatsApp (ou o e-mail) com a mensagem já escrita, para ela só enviar. Ofereça também "copiar os detalhes" e "recomeçar".
- [ ] **Atalho direto:** um botão de WhatsApp fixo, com o texto "Falar agora" e a mensagem inicial preenchida.
- [ ] **Formulário curto, se for inevitável:** no máximo 3 campos (nome, contato e mensagem), rótulos claros, erro dito em palavras ao lado do campo e sem código de letras difíceis de ler.
- Em qualquer um: diga o que acontece depois ("respondemos em até 1 dia útil") e confirme o envio na tela. Quem escolheu a mensagem pronta precisa saber que ainda falta apertar enviar no aplicativo.
- Dá para **medir**: compare quantas pessoas chegam ao contato antes e depois da troca, no mesmo período. Não prometa um percentual antes de medir no seu site.

**Painel ou sistema com dados**
- [ ] Título simples no topo, sem faixa de boas-vindas; a data ou o período ao lado.
- [ ] As ações principais (por exemplo, depositar, sacar, transferir) juntas e perto do que afetam.
- [ ] Um bloco central com a cor de destaque (o gráfico principal); o resto neutro.
- [ ] Sem número repetido: o que o gráfico já mostra não precisa de cartão próprio.
- [ ] Itens do mesmo tipo empilhados em um lugar só (por exemplo, os cartões), em vez de um bloco para cada.
- [ ] Gastos por categoria em lista ou em cartões pequenos com o valor escrito; rosca só com poucas fatias.
- [ ] Gráfico com o valor do ponto escolhido em destaque, lido sem precisar adivinhar pela escala.
- [ ] Transações ou registros em lista com o status escrito (Concluída, Em andamento), não só pela cor.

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

## 5. Estilos visuais

Para quem quer descobrir uma estética. Foram pensados para pôsteres e peças gráficas; no site, aplique em doses (capa, seções de destaque) e mantenha texto legível e contraste AA. Em estilos de textura e distorção, o texto de leitura fica limpo.

**Estilos gráficos**

| Estilo | Em uma frase |
|---|---|
| Folclore digital | ilustração popular cheia de detalhe, com sol, plantas e rostos |
| Letra trocada | tipografia distorcida ou ondulada que vira textura |
| Rosto em destaque | rosto recortado sobre fundo liso, com etiqueta |
| Suíço pichado | grade suíça limpa com tinta ou spray por cima |
| Manual técnico | esquemas, numeração e peça industrial, em preto e laranja |
| Bolinha | bolinhas grandes e repetidas, em amarelo e preto |
| Grunge | textura suja de xerox, ruído e letras cortadas |
| Traço de criança | desenho ingênuo, em cores primárias |
| Artesanal | colagem de recortes, papel e textura |
| Rosto derretido | rosto distorcido, mistura de recortes e glitch |
| Poesia de dados | linhas e pontos de dados tratados como arte |
| Digital de sonho | céu e nuvens surreais, em cores suaves |
| Nostalgia de PS2 | 3D antigo, verde e azul, interface de console |
| Ciência clean | ilustração científica, fundo branco, muito ar |
| Erro de tela | glitch e aberração de cor |
| Prata metalizada | cromado e metal líquido |
| Borrão de sonho | cenas desfocadas, de movimento ou de lugar vazio |
| Letra em bloco | tipografia enorme em cores primárias |
| Estilo nuvem | céu azul, nuvens e leveza |

**Movimentos do design de produto** (inspiração de forma e de clima)

| Movimento | Ideia |
|---|---|
| Art Nouveau | curva e natureza |
| Futurismo | máquina e velocidade |
| Bauhaus | a forma segue a função, com geometria |
| Art Déco | geometria e luxo |
| Modernismo | menos é mais |
| Anos 50 | orgânico e funcional |
| Pop | cor vibrante e humor |
| Minimalismo | quanto menos, melhor |
| Pós-modernismo | cor sem medo |
| Design emocional | o objeto passa uma sensação |

## 6. Títulos de abertura

Receita para a capa de um site com foto, em seis passos:
1. Imagem em tela cheia.
2. Título gigante, de ponta a ponta.
3. Quebre o título em linhas.
4. Alinhe as linhas de forma escalonada: primeira palavra à esquerda, a do meio ao centro, a última à direita.
5. Deixe a foto "respirar": o título não cobre o assunto principal da imagem.
6. Para dar movimento, um leve desfoque de movimento na imagem, com as letras nítidas.

No celular, volte para linhas curtas e alinhadas à esquerda se o escalonado ficar apertado.

## 7. Antes de entregar e depois de publicar

Para sites públicos. O agente consegue conferir grande parte do primeiro bloco direto no código; marque o que se aplica ao seu site.

**Antes de entregar: arquivos e rastreamento**
- [ ] `sitemap.xml` e `robots.txt` na raiz; o `robots.txt` não bloqueia o que deve aparecer.
- [ ] Nenhuma página com `noindex` esquecido (comum em versão de teste).
- [ ] Endereço canônico em cada página.
- [ ] Endereços (slugs) curtos e legíveis, sem acento nem espaço.
- [ ] HTTPS em tudo, sem conteúdo misto.
- [ ] Opcional: um `llms.txt` que descreve o site para assistentes de IA. É uma prática nova e não há garantia de efeito.

**Antes de entregar: cada página**
- [ ] Título e descrição próprios.
- [ ] Um só título principal (H1) e a hierarquia (H2, H3) sem pular nível.
- [ ] Texto alternativo nas imagens que têm significado; vazio nas decorativas.
- [ ] Links entre as páginas do próprio site e nenhum link quebrado.
- [ ] Dados estruturados conforme o negócio (por exemplo, empresa local com nome, endereço e horário), para o Google entender o site.
- [ ] Imagem de compartilhamento (Open Graph: título, descrição e imagem). Teste colando o link no WhatsApp.

**Antes de entregar: velocidade e estabilidade**
- [ ] Imagens leves (WebP ou AVIF), no tamanho certo, e carregadas só quando aparecem (abaixo da primeira dobra).
- [ ] Nada pulando na tela: reserve largura e altura de imagens, vídeos e fontes.
- [ ] Rode o PageSpeed ou o Lighthouse e anote as notas antes e depois de corrigir.
- [ ] Pixels de anúncio e de análise carregam adiados (por exemplo, depois da primeira interação), para não pesar na abertura. Atenção: isso pode deixar de contar quem sai logo, e o aviso de cookies continua valendo.

**Antes de entregar: limpeza**
- [ ] Sem rastros de IA no código e na tela: comentários "gerado por", `lorem ipsum`, textos e e-mails de exemplo, links `#`, placeholders.
- [ ] Testado em celular, tablet e computador, e em mais de um navegador.

**Depois de publicar**
- [ ] Cadastrar no Google Search Console, verificar o site e enviar o mapa do site.
- [ ] Instalar uma análise de visitas (com aviso de cookies, se couber).
- [ ] Criar o perfil da empresa no Google, se tiver endereço ou atendimento local.
- [ ] Definir as palavras que as pessoas pesquisam e usá-las nos textos.
- [ ] Conseguir links de outros sites.
- [ ] Manter atualizado.

## 8. Formatos de oferta e prova (seções de venda e anúncios)

Ideias por etapa de quem decide, para usar em seções de uma página ou em peças. Escolha poucas.

| Etapa | Formatos |
|---|---|
| Topo (quem ainda não conhece) | lista de sintomas, desenho no caderno, tutorial de criador, pessoa que está vendo a situação |
| Meio (quem compara) | escolha do editor, carta do fundador, produto com setinha, avaliação do cliente, linha do tempo |
| Fundo (quem vai comprar) | oferta no quadro, kit em destaque, título com prazo, faixa de promoção, cartão animado, bloco de notas |

Nunca invente prazo, avaliação ou desconto: valem as regras de dado real do prompt.

## 9. Fontes

A fonte é o que mais dá personalidade a um site. O padrão do framework, sem decisão, é um dos sinais de "cara de IA". Escolha de propósito, com no máximo 2 famílias (mais uma monoespaçada, se precisar), e registre o motivo no `PADRAO-VISUAL.md`.

**Pares por assunto** (títulos + texto). Todas são fontes abertas que costumam estar no Google Fonts; confira a licença e a disponibilidade antes de usar.

| Assunto | Títulos | Texto | Sensação |
|---|---|---|---|
| Arquitetura, cultura, portfólio | Cormorant Garamond | Work Sans | elegante, editorial, calma |
| Editorial, marca autoral | Fraunces | DM Sans | caloroso, com personalidade |
| Blog, conteúdo longo | Source Serif 4 | Source Sans 3 | confiável, confortável de ler |
| Saúde, bem-estar | Lora | Nunito Sans | acolhedora, humana |
| Tecnologia, SaaS | Space Grotesk | IBM Plex Sans | técnica, moderna |
| Finanças, serviços | IBM Plex Sans | IBM Plex Sans | sóbria, de confiança |
| Comida, café | DM Serif Display | DM Sans | apetitosa, próxima |
| Esporte, evento, energia | Barlow Condensed | Barlow | forte, direta |
| Estúdio criativo, estilos gráficos | Bricolage Grotesque | DM Sans | expressiva, atual |
| Uma família só (sem erro) | Plus Jakarta Sans, Manrope ou Figtree | a mesma | limpa e versátil |

Para números e código, uma monoespaçada: JetBrains Mono ou IBM Plex Mono.

**Onde encontrar fontes**
- **[Google Fonts](https://fonts.google.com):** a mais fácil. Catálogo grande, pesquisa por estilo e idioma, a maioria com licença aberta e muitas em fonte variável. É um bom começo, sim.
- **[Fontsource](https://fontsource.org):** as mesmas fontes abertas para instalar no projeto (npm) e hospedar você mesmo, sem buscar de terceiros.
- **[Bunny Fonts](https://fonts.bunny.net):** uma alternativa ao Google Fonts, feita com foco em privacidade.
- **[Fontshare](https://www.fontshare.com):** fontes gratuitas, inclusive para uso comercial, com um acervo diferente do comum.
- **Fontes pagas** (fundições, Adobe Fonts): peça a licença **para web** e confira quantas visitas ela cobre.

Confira em cada site a licença e se ele continua no ar; eu não verifiquei isso agora.

**Como escolher**
1. Pelo assunto e pela sensação da tabela acima.
2. Teste com o **seu** texto de verdade (um título e dois parágrafos), não com "lorem ipsum".
3. Confirme que a fonte tem **acentos e o "ç"** em todos os pesos que você vai usar.
4. Veja no celular, com o texto do sistema aumentado.
5. Poucos pesos (por exemplo, regular, médio e negrito).

**Carregamento** (o agente cuida; vale saber)
- Hospede a fonte no próprio site: carrega mais rápido e evita enviar dados de visitantes a terceiros (útil para a LGPD).
- Prefira fonte variável e só o conjunto de caracteres do português.
- `font-display: swap` e uma fonte de reserva parecida, para a página não "pular" quando a fonte chega.
- Em app, a fonte do próprio sistema costuma ser a melhor escolha; fonte própria só quando a marca pede.

## 10. Bastidores (servidor, dados, login e pagamento)

Só se o seu produto precisa de mais que páginas. Para login, pagamento e e-mail, um serviço pronto e conhecido costuma ser mais seguro e mais barato que código próprio. Os nomes abaixo são exemplos, não indicação paga: confira preços, regras e se ainda existem antes de escolher.

| Preciso de... | Opções | Cuidado |
|---|---|---|
| Só receber contatos | A) botão de WhatsApp ou e-mail com a mensagem pronta (sem servidor); B) serviço de formulário pronto; C) função pequena no servidor que envia o e-mail | proteção contra robô e limite de envios; para site simples, A ou B |
| Login e contas | A) login social (Google, Apple e outros) por um provedor; B) link ou código enviado por e-mail; C) e-mail e senha por serviço de autenticação | nunca escreva o seu próprio sistema de senha; pense na recuperação de conta |
| Guardar dados (cadastro, pedidos, agenda) | A) banco gerenciado com autenticação embutida (por exemplo, Supabase ou Firebase); B) banco no seu próprio servidor | regras de quem vê o quê, backup e restauração testada |
| Pagamento | A) página de pagamento hospedada pelo provedor (por exemplo, Mercado Pago, Stripe ou Asaas); B) componente do provedor dentro do seu site | nunca toque no número do cartão; confirme pelo aviso assinado do provedor (webhook) |
| Enviar e-mail do sistema | serviço de envio de e-mail, com o domínio configurado (SPF, DKIM e DMARC) | sem isso, cai em spam |
| Arquivos enviados | armazenamento de arquivos do próprio serviço | limite de tipo e tamanho; nunca executar o arquivo |
| Agendamento | agenda pronta embutida no site | confirmação clara e lembrete |

**Mínimos para qualquer opção** (o passo 5.14 do prompt detalha): segredos fora do código, validação no servidor, quem pode ver o quê, erro sem detalhe técnico na tela, limite de tentativas, backup e cuidado com dados pessoais (LGPD).

**O que o verificador pega e o que não pega**

| Pega (lendo o texto) | Não pega |
|---|---|
| chave ou senha escrita no código; `.env` fora do `.gitignore`; segredo em variável com prefixo público; CORS aberto; erro técnico enviado ao navegador; SQL montado com texto; cookie sem proteção | se o servidor está de fato seguro, quem pode ver o quê, se a validação existe, se há backup, se a configuração na hospedagem está certa |

"Nada encontrado" quer dizer só isso: nada encontrado pelo texto. Para um produto com dados de pessoas ou pagamento, vale uma revisão de segurança de quem entende.

**Se o agente achar uma chave no código:** a chave deve ser trocada no serviço de origem, mesmo depois de removida do código, porque ela continua no histórico do git.

## 11. Como usar com o agente

Cole depois do prompt, trocando o que estiver entre colchetes:

```
Meu site é sobre [assunto] e precisa gerar [contato, venda, agendamento...]. Destas opções, quero: paleta [letra, minha cor ou "sugira"], estilo [nome ou "sugira"], fonte [par ou "sugira"], menu [número ou "sugira"], bastidores [opção da seção 10 ou "não preciso"], e os detalhes [lista].
O que eu marquei como "sugira": me mostre 2 ou 3 opções com a sua recomendação antes de aplicar.
```
