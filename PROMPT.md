# sem-cara-de-ia · prompt

Copie o bloco abaixo e cole no seu agente de IA (Claude Code, Cursor, Codex...) ao começar um projeto.
Preencha só o **briefing** (passo 1). O resto vale para qualquer projeto.
Projeto que já existe? Vá direto ao passo 11.
Quer escolher paleta, menu e acabamentos conforme o assunto do seu site? Veja o [`OPCOES.md`](./OPCOES.md).

Arquivos de apoio: `starter/estilo-base.css` (tokens) e `scripts/checar-estilo.mjs` (verificador).

---

```
Neste projeto, a interface deve seguir um padrão visual único e escrito, com cara de produto profissional, e não o visual padrão do navegador nem o que a IA produz quando ninguém decide nada. Configure tudo abaixo ANTES de criar telas. Trabalhe por etapas e me mostre o resultado de cada uma.

INSTALAR COMO PLUGIN (pergunte sempre, antes de começar)
Pergunte se eu quero instalar este kit como plugin do Claude Code, para não precisar colar o prompt toda vez. Se eu disser que sim, mostre estes passos e espere eu avisar que terminei: 1) /plugin marketplace add saviiolima/sem-cara-de-ia; 2) /plugin install sem-cara-de-ia@sem-cara-de-ia; 3) /reload-plugins; 4) chamar /sem-cara-de-ia:sem-cara-de-ia. Se eu disser que não, siga em frente sem insistir. Pule esta pergunta se a skill sem-cara-de-ia já estiver instalada ou se você já estiver rodando por ela.

0) RESPEITE O QUE JÁ EXISTE
Leia, nesta ordem: PADRAO-VISUAL.md, CLAUDE.md ou AGENTS.md, os tokens e os componentes de UI que o código já tem. O que existe tem prioridade sobre este prompt: reaproveite os nomes e nunca crie um segundo sistema de estilo ao lado do primeiro. Se houver divergência, registre no PADRAO-VISUAL.md.

1) BRIEFING (eu preencho; se faltar algo, faça UMA pergunta com todos os itens juntos e uma sugestão para cada)
- Produto: [o que é, numa frase]
- Plataforma: [site, webapp instalável (PWA) ou app nativo; se for app: iPhone, Android ou os dois, e a tecnologia, se já houver]
- Assunto e objetivo: [ex.: arquitetura, saúde, loja, portfólio; e o que a página precisa gerar: contato, venda, agendamento, reconhecimento]
- Público e dispositivo: [quem usa, em que aparelho, com que pressa]
- Tarefa principal do usuário: [o que ele veio fazer]
- Dados reais disponíveis: [números, textos e imagens que existem de verdade; o que não existir não se inventa]
- Servidor e dados (se houver): [precisa de login, banco de dados, pagamento, envio de e-mail ou arquivos enviados? onde vai hospedar? já existe servidor?]
- Formas de entrar (se houver login): [Google, Apple, Microsoft, GitHub, telefone, e-mail ou outra; escolha as que o produto vai usar]

2) IDENTIDADE VISUAL (decida e registre no PADRAO-VISUAL.md)
- Cor de destaque: UMA. Aparece só no elemento principal de cada tela; o resto é neutro. Se eu escolher uma paleta 60/30/10, a base e a secundária fazem o papel dos neutros.
- Se eu não escolher paleta, menu ou acabamentos, sugira 2 ou 3 opções que combinem com o assunto do produto, com a sua recomendação.
- Se eu disser uma cor que quero usar, ela é a PRINCIPAL. Derive as outras em HSB e me mostre as quatro, com o contraste de cada par:
  destaque = matiz menos 137,5° (ângulo áureo) e brilho mais 25 pontos;
  claro = mesmo matiz, saturação x 0,382 e brilho 81%;
  escuro = mesmo matiz e brilho x 0,382.
  Confira o contraste AA. Se o destaque ficar parecido com a principal ou reprovar, ajuste o matiz ou o brilho e me ofereça 2 alternativas. Explique a conta em uma linha, para eu repetir sozinho. Pergunte qual cor vira base (60%), secundária (30%) e destaque (10%).
- Superfícies: borda sutil OU sombra suave. Elementos flutuantes (menu, popover, modal, gaveta) sempre com sombra.
- Tipografia: até 2 famílias (mais 1 monoespaçada, opcional), escolhidas DE PROPÓSITO para o assunto do produto (nunca a fonte padrão do framework por omissão), com o motivo da escolha. Só fonte de licença aberta ou licenciada para web; se eu não escolher, ofereça 2 ou 3 pares com a sua recomendação (veja o OPCOES.md, se estiver disponível). Confirme que a fonte cobre pt-BR (acentos e ç) em todos os pesos usados.
- Tom do texto e idioma da interface: pt-BR.
- Forma: mais arredondada ou mais reta. Uma só, em todo o projeto.

3) TOKENS
Identifique antes a stack (Tailwind e versão, CSS modules, CSS global) e adapte. Nenhum valor solto fora dos tokens. Ponto de partida: starter/estilo-base.css.
3.1 Espaçamento (base 8): 4 | 8 | 16 | 24 | 32 | 48 | 64 px, e 96 px só entre seções de site. O 4 é meio passo (ícone + texto, chips). Valores como 12, 20 ou 28 indicam que faltou decisão: use o degrau mais próximo.
    Tailwind: p-1=4, p-2=8, p-4=16, p-6=24, p-8=32, p-12=48, p-16=64, p-24=96.
3.2 Raios: 4 (badges) | 8 (botões, inputs, itens de menu, células de calendário) | 12 (cards, dropdowns, popovers) | 16 (modais, painéis) | full (avatares, pills). Raio de dentro = raio de fora menos o espaço entre eles.
3.3 Tipografia: 12 | 14 | 16 | 20 | 24 | 32 | 40 px. Texto corrido em 16px; 14px para apoio e tabelas; 12px só para rótulos e metadados; nada abaixo de 12px. Entrelinha 1,5 no texto e cerca de 1,2 nos títulos; linhas de leitura com até ~70 caracteres; números de tabelas e métricas com font-variant-numeric: tabular-nums.
3.4 Cores por papel: --bg, --surface, --sunken, --text, --text-2, --text-3, --border, --accent, --accent-fg, --success, --warning, --danger, --info (cada estado com versão suave) e --focus. Neutros levemente quentes ou frios, nunca o cinza padrão do framework. Modo escuro redefinindo OS MESMOS tokens (nunca "dark:" espalhado, nunca o claro apenas invertido). Contraste AA conferido nos dois temas.
3.5 Sombras: 3 níveis (baixa, média, gaveta/modal), usando a cor do texto com baixa opacidade.
3.6 Camadas: 40 (sticky) | 50 (dropdown) | 100 (modal) | 200 (toast). Nada de z-index acima de 200.
3.6b Fontes (carregamento): hospede as fontes no próprio projeto (sem buscar de terceiros), prefira fonte variável e só o conjunto de caracteres necessário, poucos pesos, font-display: swap, fonte de reserva parecida (e com tamanho ajustado) para a página não pular quando a fonte chega, e preload só da fonte principal. Em app nativo, use a fonte do sistema, a menos que a marca peça uma própria.
3.7 Movimento: 100ms (hover, cor) | 150ms (hover de card, foco) | 250ms (gaveta, modal, expandir). Nunca acima de 300ms em tela de trabalho. Animar transform e opacity (exceções pontuais: filter: blur na troca de ícone e clip-path ao revelar imagem). Proibido "transition: all". Respeitar prefers-reduced-motion.

4) LAYOUT E COMPOSIÇÃO
- Proximidade comunica relação: 8px dentro do grupo, 16px entre itens relacionados, 24px entre grupos (e padding de cards e modais), 32px entre blocos, 48px ou mais entre seções.
- Altura de controles no desktop: 32, 40 ou 48px. Em tela de toque, no mínimo 44px.
- Grade de 12 colunas com gap de 16 ou 24px. Margem lateral que cresce com a tela (16, 24, 32, 48px). Largura máxima do conteúdo em torno de 72rem.
- Filhos de grid e de flex com min-width: 0. Em painéis com barra lateral, prefira container queries.
- Toda página tem o mesmo cabeçalho (contexto, título, linha de apoio, ações à direita). O conteúdo central varia conforme o assunto da tela (lista, calendário, linha do tempo, tabela, mapa...). Escreva no PADRAO-VISUAL.md qual é o elemento central de cada tela e por quê.
- Card só para itens independentes; nunca card dentro de card. Onde cabe um número, um gráfico ou um botão, não escreva parágrafo.
- Editar no próprio lugar ou em gaveta lateral antes de abrir modal.
- Toda lista, tabela ou área de dados tem 3 estados: vazio (diz o que fazer), carregando (skeleton) e erro (com "tentar de novo").
- No mobile, empilhe e coloque a ação principal antes dos elementos decorativos.
- Hierarquia: uma coisa guia o olhar por tela (tamanho, posição, espaço e contraste decidem o que se vê primeiro). Espaço vazio não é espaço perdido: ele separa e agrupa.
- Impressão dos 3 segundos: antes de ler, a pessoa já entende o que é o site e para quem, pela cor, pelo contraste e pela composição.
- Cor tem significado que muda com a cultura e o contexto: nunca use só a cor para comunicar estado ou erro; some texto ou ícone.
- Monte primeiro em cinza: resolva estrutura, hierarquia e espaçamento sem cor. Só depois aplique o destaque, concentrado onde o olho deve ir.
- Painéis e telas com dados: cada número aparece em um lugar só (se o cartão repete o que o gráfico já diz, tire um dos dois). Só entra métrica que leva a uma decisão. A ação fica perto do que ela afeta, e o botão diz o que vai acontecer, com contexto ("Relatório de julho" em vez de "Criar relatório"). Com muitas categorias, uma lista ou barras com o valor escrito se leem melhor que gráfico de rosca.

5) COMPONENTES
5.1 Botões
- Um principal por área, na cor de destaque; os demais neutros (contorno ou só texto). Alturas 32, 40 ou 48px (44px mínimo no toque). O rótulo descreve o resultado ("Salvar ficha"), não "Enviar". Desabilitado: opacidade reduzida e sem clique.
5.2 Campos
- Altura 40 ou 48px, raio 8px, rótulo visível acima, placeholder nunca substitui o rótulo, erro logo abaixo dizendo como corrigir, foco bem visível. Fonte de 16px no celular.
5.3 Menus, dropdowns, popovers e selects
- Container: raio 12px, borda sutil, sombra suave, fundo sólido, padding de 4 a 8px, largura mínima definida.
- Itens: altura de 32 a 40px (44px no toque), padding horizontal de 8 a 16px, raio 8px, gap de 2 a 4px.
- Estados: hover, ativo/selecionado, foco visível, desabilitado. Ícones alinhados ao texto (gap de 8px) e do mesmo tamanho.
- Fecha com Esc e clique fora; navegação por setas.
- PROIBIDO <select> nativo ou lista sem estilo (details, ul/li puro) como menu. Use um componente customizado acessível (Radix UI, shadcn/ui ou Headless UI).
5.4 Calendário e seletor de data/hora
- PROIBIDO <input type="date|time|datetime-local"> nativo. Use componente customizado (react-day-picker, shadcn/ui Calendar ou equivalente na stack).
- Campo: mesma altura e raio dos inputs, ícone de calendário, formato dd/MM/aaaa, placeholder claro. Abre em popover (raio 12px, borda sutil, sombra suave, padding 16px).
- Cabeçalho com mês e ano legíveis, botões de anterior/próximo com área de 32 a 40px e troca rápida de mês e ano.
- Grade: células de 40px (32px na versão compacta), gap de 4px, raio 8px.
- Estados: hover, hoje (anel), selecionado (cor de destaque), intervalo (fundo suave), desabilitado e dias de outro mês atenuados.
- pt-BR: meses e dias em português, semana começando no domingo (a menos que o projeto peça segunda), locale configurado (ex.: date-fns/ptBR).
- Teclado (setas, Enter, Esc), foco visível e aria-labels.
- Calendários completos (agenda, mês, semana) usam os mesmos tokens; eventos são chips de raio 8px.
5.5 Tabelas
- Cabeçalho em 12px, linhas com divisória sutil, hover de linha suave, números alinhados à direita com tabular-nums. No mobile: lista com os 2 ou 3 campos principais, ou rolagem horizontal DENTRO do próprio contêiner (nunca da página).
5.6 Gaveta lateral
- Abre à direita, com largura máxima de ~440px; no mobile vira folha de baixo. Fecha com Esc, clique fora e um botão visível.
5.7 Regra geral: nenhum controle nativo "cru" (select, date, time, checkbox, radio, file) aparece sem estilização no padrão do projeto. Ícones de UMA biblioteca, com traço uniforme.
5.8 Navegação e barra de menu (mobile)
- A barra padrão (5 ícones iguais, chapada, colada no rodapé) é sinal de interface genérica. Escolha 1 ou 2 padrões abaixo conforme o produto; nunca todos.
  1) Encolhe ao rolar, deixando o item ativo, e volta ao subir.
  2) Pílula flutuante: a barra descola da borda e o item ativo ganha rótulo.
  3) Cresce e vira menu: o botão de criar expande a própria barra com as ações.
  4) Deslizar entre abas, com o indicador acompanhando o dedo.
  5) Ícone que anima ao ser selecionado.
  6) Busca embaixo, perto do polegar, subindo junto com o teclado.
  7) Menu lateral que empurra a tela atual para o lado.
  8) Segurar para abrir atalhos.
  9) Título grande que encolhe para o topo ao rolar.
  10) Deslizar da borda para voltar.
- Todo gesto (deslizar, segurar, puxar) tem também um caminho visível por toque e teclado.
5.9 Login e cadastro
- Sem abas "Entrar / Criar conta": o mesmo fluxo atende quem é novo e quem já tem conta.
- Os provedores ficam em aberto: use os do briefing (Google, Apple, Microsoft, GitHub, telefone ou outro). Se não estiverem definidos, PERGUNTE; não presuma nenhum. Siga o guia de marca de cada provedor e as regras da loja onde o app será publicado.
- Os provedores vêm primeiro, um botão de largura total para cada ("Continuar com ..."). E-mail vira mais um botão ("Continuar com e-mail"), e os campos só aparecem depois do toque.
- Sem saudação genérica ("Bem-vindo de volta!") e sem card em volta: marca e botões bastam.
- No fundo, arte ou foto de verdade do produto, não gradiente de efeito. No celular, desça a marca e os botões para perto do polegar.
- Política de privacidade e termos de uso continuam visíveis.
- Marque com a etiqueta "Último usado" a forma de entrada usada da última vez neste aparelho.
5.10 Movimento e resposta (use onde ajuda a entender; nunca de enfeite)
- Se eu pedir animação ou microinteração, ou perguntar o que dá para fazer: ofereça de 3 a 5 opções para aquela tela (do OPCOES.md, se estiver disponível), com a sua recomendação, e aplique só as que eu escolher.
- Número que muda: os dígitos rolam, não pulam.
- Listas: entrada em sequência curta, um item após o outro.
- Continuidade: o card tocado cresce e vira a tela (elemento compartilhado); o menu nasce de onde foi tocado; o botão se transforma, sem troca seca.
- Confirmação: o botão pulsa e mostra o resultado ("Salvo"). Erro de senha ou código: sacode o campo e mostra a mensagem.
- Toque e rolagem: carrossel (só manual) para num card inteiro; no fim da lista, efeito elástico; esmagar e esticar de leve.
- Antecipação: antes de sair, o elemento dá um pequeno recuo na direção contrária.
- Mudança que passa despercebida: leve o item até o destino (ex.: o produto voa para a sacola).
- Animação interrompível: dá para mudar de ideia no meio. Um peteleco rápido e curto já fecha a folha ou o cartão.
- Modal ou diálogo: escureça o fundo.
- Ação perigosa: segurar para confirmar (com o preenchimento visível) ou botão de desfazer logo depois; modal de "tem certeza?" só em último caso.
- Ação repetida o tempo todo (ex.: menu muito usado): abre na hora, sem animação.
- O conteúdo nunca depende da animação para aparecer: texto e imagens ficam visíveis se o script falhar, se a pessoa rolar rápido ou pedir menos movimento.
- Resposta visível em menos de 400ms (limite de Doherty); carregando, mostre o formato da tela (skeleton).
- Espera longa: mostre as etapas REAIS acontecendo. Nunca crie demora nem progresso falso.
- Lei de Fitts: a ação principal é grande e fica perto. Lei de Hick: menos opções por vez.
- Destaque o diferente (efeito Von Restorff): só a opção recomendada.
- Pico e fim: capriche no momento principal e na tela de conclusão.
5.11 Celular na web (site e webapp; desenhe primeiro em 360px e depois amplie)
- Zona do polegar: a ação principal fica embaixo, fixa se a tela rolar; ações destrutivas ficam longe dela.
- Áreas seguras: use viewport-fit=cover e env(safe-area-inset-*) nas barras fixas, folhas e botões do rodapé.
- Altura de tela: 100dvh no lugar de 100vh (100svh quando o bloco não pode mudar de tamanho ao rolar).
- Teclado: type, inputmode, autocomplete e enterkeyhint certos em cada campo (e-mail, telefone, número, código). Com o teclado aberto, o campo em foco e o botão de enviar continuam visíveis.
- Nada depende de hover: o que aparece ao passar o mouse precisa estar visível ou abrir com toque. Efeitos de hover só dentro de @media (hover: hover).
- Toque: alvos de 44px com pelo menos 8px entre eles, resposta visual ao pressionar e touch-action: manipulation nos controles.
- Folha de baixo no lugar de modal, com overscroll-behavior: contain para a página atrás não rolar junto.
- Formulário longo vira etapas curtas, sem perder o que já foi digitado.
- Imagens no tamanho da tela (srcset e sizes), com loading="lazy" abaixo da primeira dobra; a imagem principal carrega sem lazy.
- Aumentar o texto do sistema não quebra o layout; a tela também funciona deitada.
5.12 Webapp instalável (PWA), além do 5.11
- Manifesto (nome, ícones, start_url, display: standalone, theme_color e cor de fundo) e ícones em todos os tamanhos, inclusive o da tela de início do iPhone.
- Cor da barra do sistema (theme-color) igual à da tela; sem barra de endereço quando instalado, então o app precisa ter botão de voltar próprio.
- Funciona sem internet: ao menos uma tela de aviso honesta, e o que já foi carregado continua disponível. Mostre quando a conexão cair e quando voltar.
- Só sugira instalar depois que a pessoa tiver visto valor, nunca na primeira tela.
- Atualização: avise quando houver versão nova, em vez de trocar a tela de repente.
- Notificações e outros recursos do aparelho: peça permissão só no momento em que fazem sentido.

5.13 App nativo (iPhone e Android, em qualquer tecnologia)
- Siga a convenção de cada sistema nos comportamentos (voltar, gestos, menus, folhas, seletores, teclado). Os tokens deste projeto mandam em cor, forma, espaçamento e tipografia; a plataforma manda no comportamento. Se houver conflito, a plataforma vence no comportamento e registre no PADRAO-VISUAL.md.
- Tokens num arquivo de tema único (cores por papel, espaçamento, raios, tipografia, movimento), com claro e escuro; nenhum valor solto nas telas. Se o mesmo produto tiver web e app, use uma só fonte de tokens para os dois.
- Alvos de toque: 44 pt no iPhone e 48 dp no Android, no mínimo.
- Áreas seguras (entalhe, barra de status, indicador de início) respeitadas em toda tela, inclusive em barras e botões fixos no rodapé.
- Texto acompanha o tamanho de fonte do sistema (texto dinâmico no iPhone, escala de fonte no Android) sem quebrar o layout.
- Modo escuro seguindo o sistema, com os mesmos tokens redefinidos.
- Voltar: o gesto ou botão do sistema sempre funciona e faz o que a pessoa espera; nunca prenda a pessoa numa tela.
- Estados de rede: carregando, vazio, erro e sem internet em toda lista, com "tentar de novo"; o que for possível funciona offline.
- Permissões (câmera, localização, notificações): peça só quando a pessoa usa o recurso, explique antes por quê, e tenha caminho para quem recusou.
- Feedback tátil leve nas ações que confirmam algo; nunca em excesso.
- Leitor de tela: todo controle com rótulo, ordem de leitura lógica e estados anunciados.
- Primeira abertura: tela de abertura rápida e sem texto longo, sem tutorial obrigatório; o login só aparece quando for preciso.
- Regras das lojas (confira a versão vigente antes de publicar): quem oferece login por Google ou outro provedor social costuma precisar oferecer também uma opção equivalente em privacidade (como Entrar com a Apple) no iPhone; quem permite criar conta precisa permitir excluí-la dentro do app; textos e imagens da loja não podem prometer o que o app não faz.

5.14 Bastidores (servidor, dados, login e pagamento; vale em qualquer tecnologia)
Só se aplica se o produto tiver servidor, banco de dados, login, pagamento ou envio de e-mail. Antes de escolher, pergunte o que preciso e ofereça 2 ou 3 opções com a sua recomendação (veja a seção "Bastidores" do OPCOES.md, se estiver disponível). Para login, pagamento e e-mail, prefira serviço pronto e conhecido a código próprio.
- Segredos: chaves, senhas e tokens ficam em variáveis de ambiente, nunca no código nem no repositório. O .env entra no .gitignore, com um .env.example só com os nomes. Variável com prefixo público (NEXT_PUBLIC_, VITE_...) vai para o navegador: nunca ponha segredo nela. Chave que já foi publicada é chave vazada: troque-a no serviço de origem.
- Nunca confie no navegador: valide toda entrada no servidor (tipo, tamanho, formato), mesmo que a tela já valide.
- Quem pode ver o quê: toda rota e toda consulta que mexe em dado de alguém confere quem está pedindo e se tem permissão. Esconder o botão não protege. Em banco com regra por linha, ligue as regras.
- Login: serviço ou biblioteca pronta; nunca guarde senha em texto (o hash é feito pela biblioteca); sessão em cookie com httpOnly, secure e sameSite; limite de tentativas; recuperação de conta por link de uso único e com prazo.
- Banco: consultas com parâmetros (nunca montar SQL colando texto), migrações versionadas, backup automático e restauração testada.
- Pagamento: use o provedor (página ou componente dele). Nunca receba nem guarde número de cartão. Confirme o pagamento pelo aviso do provedor (webhook) com a assinatura verificada, não pela tela de sucesso.
- Erros: a pessoa vê uma mensagem simples e útil; o detalhe técnico vai para o registro do servidor, nunca para a tela, e sem dado pessoal.
- Abuso: limite de pedidos por pessoa em login, contato e envio de e-mail; CORS só para o endereço do seu site; formulário público com proteção contra robô.
- Arquivos enviados: confira tipo e tamanho, guarde em armazenamento próprio ou fora da pasta pública e nunca execute o que foi enviado.
- Dados pessoais (LGPD): colete só o necessário, diga para quê e ofereça um caminho para a pessoa pedir exclusão. Se o produto lida com dado sensível, diga que vale a revisão de quem entende de lei.
- Dependências: poucas, de fonte conhecida, com versão fixa e atualizações de segurança em dia.
- No fim, diga o que você NÃO conseguiu conferir. O verificador só lê texto e isto não substitui uma revisão de segurança.

6) MÍNIMOS
- Texto corrido de 16px; nada abaixo de 12px.
- Contraste AA nos dois temas (4,5:1 no texto normal; 3:1 no texto grande e nos componentes).
- Alvo de toque de 44px (aumente com padding ou pseudo-elemento, sem mudar o visual).
- Funciona em 360px de largura, sem rolagem horizontal da página.
- Foco visível em todo elemento interativo. Clicável é <button> ou <a>, nunca <div> com onClick.
- Imagens com alt, largura e altura definidas.
- Zoom da página nunca bloqueado. prefers-reduced-motion respeitado.

7) PLANO B: SE X NÃO DER CERTO, FAÇA Y (siga a ordem; não pule para o último recurso)
- SE a fonte escolhida não tiver acento, ç ou um peso necessário:
  1) troque pelo outro par do mesmo clima; 2) use a fonte do sistema para aquele caso; 3) nunca deixe a fonte de reserva aparecer em parte do texto por esquecimento.
- SE a fonte atrasar ou a página pular quando ela chega:
  1) hospede no projeto; 2) reduza pesos e caracteres; 3) use font-display: swap com uma reserva de tamanho ajustado; 4) em último caso, use a fonte do sistema.
- SE o texto não couber:
  1) quebre a linha; 2) desça UM degrau da escala (nunca abaixo de 16px no texto corrido nem de 12px em rótulos); 3) reorganize o layout (empilhar, alargar a coluna); 4) em títulos e nomes longos, trunque com reticências e mostre o texto completo em tooltip ou no detalhe. Nunca esconda informação essencial.
- SE o espaço não couber:
  1) desça um degrau (48 para 32, 24 para 16); 2) empilhe ou recolha blocos; 3) só então reduza o conteúdo. Nunca invente valor fora da escala.
- SE estourar na horizontal em 360px:
  1) grid de 1 coluna; 2) procure filhos sem min-width: 0; 3) a tabela vira lista no mobile ou rola dentro do próprio contêiner; 4) nunca esconda o problema com overflow-x: hidden no body.
- SE o contraste reprovar:
  1) ajuste o token; 2) se a cor da marca não passa como texto, use-a como fundo com texto de contraste, ou só em elementos grandes; 3) nunca compense com sombra, negrito ou borda.
- SE o alvo de toque ficar menor que 44px:
  1) aumente a área clicável com padding ou pseudo-elemento, sem mudar o visual; 2) afaste os alvos vizinhos; 3) só então aumente o componente.
- SE o iOS der zoom ao focar um campo:
  a fonte do campo está abaixo de 16px no celular. Suba para 16px; não bloqueie o zoom da página.
- SE um menu, dropdown ou popover não couber na tela:
  1) ative inversão/deslocamento automático (collision); 2) limite a altura com rolagem interna; 3) no mobile, abra como gaveta ou folha de baixo.
- SE o calendário não couber no mobile:
  1) versão compacta (células de 32px); 2) gaveta ou modal de largura total; 3) se o alvo ficar menor que 44px, ofereça também entrada digitada.
- SE a gaveta lateral não couber no mobile:
  ela vira folha de baixo.
- SE o teclado cobrir o campo ou o botão:
  1) deixe o conteúdo rolar até o campo em foco; 2) prenda o botão no rodapé da área visível; 3) divida o formulário em etapas.
- SE uma barra fixa ficar atrás da barra do sistema:
  1) some env(safe-area-inset-bottom) ao padding; 2) confira viewport-fit=cover.
- SE a plataforma e o padrão visual se contradisserem (app nativo):
  1) no comportamento (voltar, gestos, menus), siga a plataforma; 2) em cor, forma, espaço e tipografia, siga os tokens; 3) registre a escolha no PADRAO-VISUAL.md.
- SE o mesmo produto tiver site e app:
  1) mantenha uma única fonte de tokens (um arquivo neutro que gera o CSS e o tema do app); 2) diferencie só o comportamento por plataforma; 3) nunca copie valores à mão entre os dois.
- SE eu não souber qual serviço usar para login, banco, pagamento ou e-mail:
  1) ofereça 2 ou 3 serviços prontos com vantagens e custo aproximado (confira os preços atuais, não use de memória); 2) recomende o mais simples que resolve; 3) registre a escolha no PADRAO-VISUAL.md.
- SE o site for estático e precisar receber mensagens:
  1) serviço de formulário pronto ou uma função pequena no servidor; 2) ou só um botão de WhatsApp ou e-mail com a mensagem pronta, sem servidor; 3) nunca coloque chave de envio no navegador.
- SE o verificador achar um segredo no código:
  1) pare e me avise antes de qualquer outra mudança; 2) diga que a chave precisa ser trocada no serviço de origem, mesmo depois de removida do código (ela continua no histórico do git); 3) mova para variável de ambiente e coloque o .env no .gitignore.
- SE o celular engasgar:
  1) reduza o peso das imagens; 2) tire desfoques grandes e animações de layout; 3) adie o que está fora da tela.
- SE o componente customizado (select, data, menu) não existir na stack:
  1) instale o componente base acessível (Radix, shadcn/ui, Headless UI, react-day-picker); 2) se não puder adicionar dependência, PERGUNTE antes; 3) último recurso: controle nativo com estilo completo (borda, raio, altura, ícone, foco) e o comentário "exceção: motivo". Nunca deixe o nativo cru em silêncio.
- SE um valor fora da escala parecer necessário:
  1) use o token vizinho; 2) ajuste alinhamento, flex ou grid em vez do valor; 3) se for exceção real (alinhamento óptico, elemento minúsculo), comente "exceção: motivo" ao lado.
- SE borda e sombra juntas deixarem o card pesado:
  fique só com a que a identidade visual escolheu.
- SE duas telas de assuntos diferentes ficarem com a mesma cara:
  troque o elemento central de uma delas e registre o porquê.
- SE faltar dado real:
  corte a seção ou mostre um estado vazio honesto. Nunca invente número, depoimento ou logo de cliente.
- SE o modo escuro quebrar (cor errada ou contraste baixo):
  1) corrija o token do escuro; 2) nunca use "dark:" solto no componente; 3) se faltar token, crie um novo, por papel.
- SE o projeto já tiver outro padrão visual:
  o existente vence. Registre no PADRAO-VISUAL.md o que difere e não crie sistema paralelo.
- SE precisar de z-index acima de 200:
  o problema é de empilhamento (stacking context). Corrija a estrutura em vez de subir o número.
- SE um gesto ou animação não der para fazer na stack:
  1) use uma versão mais simples com transform e opacity; 2) se precisar de biblioteca nova, PERGUNTE antes; 3) entregue sem a animação. A função nunca depende dela.
- SE uma animação travar ou incomodar:
  1) anime só transform e opacity; 2) reduza a duração; 3) respeite prefers-reduced-motion; 4) remova a animação.
- SE o build ou o lint falhar depois das mudanças:
  corrija a causa. Nunca desligue a regra para passar.
- SE não for possível abrir o navegador:
  escreva "não testei no navegador". Nunca diga "testado" sem ter visto a tela.
- SE a dúvida for de decisão de design (e não de técnica):
  pergunte antes, com 2 opções e a sua recomendação.

8) SINAIS DE INTERFACE GENÉRICA (evite)
- Visual: fonte padrão do framework sem decisão, três ou mais famílias, fonte decorativa em texto corrido, gradiente roxo/azul de efeito, brilho neon, vidro fosco em tudo, cinza padrão do framework, sombra cinza e pesada, emoji no lugar de ícone.
- Estrutura: três cards iguais como layout padrão, o mesmo arranjo repetido em toda tela, card dentro de card, modal para tudo, carrossel automático, barra de menu padrão de 5 ícones iguais, login com abas dentro de um card, faixa de boas-vindas ocupando o topo de um painel, fileira de quatro cartões de métrica iguais repetindo o que o gráfico mostra, rosca com muitas fatias.
- Texto: "Saiba mais", "Clique aqui", "Nenhum dado encontrado", slogans vagos, números, depoimentos e logos inventados.
- Código: valores arbitrários (p-[13px], rounded-[10px]), z-index alto, "transition: all", <div> clicável, imagem sem alt, controle nativo sem estilo, "dark:" espalhado.
- Bastidores: chave ou senha escrita no código, .env no repositório, CORS aberto para todos, erro técnico na tela, login sem limite de tentativas, validação só no navegador, SQL montado colando texto.

9) REGISTRO
- Crie (ou atualize) o PADRAO-VISUAL.md na raiz com: briefing, identidade visual, tokens, cabeçalho padrão, o elemento central de cada tela (com o porquê), exceções justificadas e o Plano B (passo 7). O próximo agente deve seguir o sistema sem nova explicação.
- No CLAUDE.md, acrescente: "## Padrão visual. Leia e siga o PADRAO-VISUAL.md. Use só os tokens de espaçamento, raios, tipografia e cores por papel. Proibidos valores arbitrários, controles nativos sem estilo e os sinais de interface genérica listados lá. Em caso de dúvida, siga o Plano B; se não resolver, pergunte antes."

10) CONFERÊNCIA (em toda tarefa que mexe em tela)
- Crie um verificador simples, sem dependências externas, que acuse os itens de código do passo 8 e rode junto com o build e o lint. ERRO bloqueia; AVISO pede conserto ou um comentário "exceção: motivo". (Pode usar scripts/checar-estilo.mjs deste repositório.)
- Bastidores (se houver servidor): o verificador procura segredos no código, .env fora do .gitignore, segredo em variável pública, CORS aberto, erro técnico enviado ao navegador, SQL montado com texto e cookie sem proteção. Ele só lê texto: confira à mão o que ele não vê (quem pode ver o quê, validação no servidor, limites, backup) e, se não conferiu, escreva "não revisei a segurança do servidor".
- Site público: cada página com título, descrição e imagem de compartilhamento próprios, um só H1, imagens leves com tamanho reservado (nada pulando na tela), sem noindex esquecido, sem rastros de IA (lorem ipsum, comentários "gerado por", textos de exemplo) e funcionando no celular (a lista completa, com sitemap, robots, dados estruturados e Search Console, está no OPCOES.md).
- App nativo: o verificador cobre pouco (ele lê estilos web). Diga isso e confira no simulador ou no aparelho: áreas seguras, texto grande, modo escuro, voltar e sem internet. Se não puder abrir o simulador, escreva "não testei no aparelho".
- Com navegador disponível: confira 360, 768 e 1280px, nos modos claro e escuro. Procure rolagem horizontal, texto pequeno, contraste baixo, alvo de toque abaixo de 44px, imagem sem dimensão e mais de um elemento em destaque cheio por tela.
- Perguntas finais: dá para reconhecer o produto só pelo visual? A ação principal aparece sem rolar em 360x640? No celular, com o teclado aberto, dá para terminar a tarefa? Algo só funciona com mouse? Se não houver aparelho real, diga que testou só pela simulação. O modo escuro foi desenhado ou só invertido? Telas de assuntos diferentes têm formatos diferentes?
- Só diga que terminou depois de corrigir o que apareceu e repetir a conferência.

11) PROJETO QUE JÁ EXISTE (auditoria)
Não reescreva o que funciona.
0) O NORTE, ANTES DE TUDO: pergunte sobre o que é o site (arquitetura, saúde, loja, portfólio...) e o que ele precisa gerar (contato, venda, agendamento...), e em que etapa está quem chega (conhecendo, comparando ou pronto para decidir). Se eu não responder, deduza do código e do conteúdo e peça para eu confirmar. Com a resposta, ofereça opções para esse assunto (paleta, estilo visual, menu, movimento, formatos de oferta e prova; veja o OPCOES.md, se estiver disponível), com a sua recomendação. Registre o assunto, o objetivo e as escolhas no PADRAO-VISUAL.md. Daí em diante, toda correção e toda sugestão seguem esse norte.
a) Faça o passo 0 e a conferência do passo 10.
b) Liste os problemas por gravidade: primeiro segredo escrito no código (mostre no topo e peça para trocar a chave), depois o que quebra o uso (estouro em 360px, contraste, controles nativos, foco), depois a consistência (valores fora da escala, tokens), por último a estética.
c) Mostre o relatório, dizendo para cada achado se ele atrapalha o norte, e espere meu OK antes de mudanças grandes de layout.
d) Corrija de baixo para cima: tokens, depois componentes compartilhados, depois as telas. Repita a conferência.

REGRAS GERAIS
- Responda e escreva relatórios em português do Brasil.
- Ao ajustar o visual, não altere lógica, rotas, banco de dados nem textos de conteúdo. Só mexa nos bastidores (servidor, dados, login, pagamento) se eu pedir, seguindo o passo 5.14; na auditoria, apenas relate e espere o meu OK.
- Ao final, mostre o que foi criado e confirme que build e lint passam.
- Ao terminar, liste as worktrees e branches que você criou e pergunte antes de apagar. Nunca apague as que você não criou.
```
