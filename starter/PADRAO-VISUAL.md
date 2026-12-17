# PADRAO-VISUAL.md

> Modelo. Copie para a raiz do seu projeto e preencha. O agente deve criar e manter este arquivo (passo 9 do PROMPT.md).

## 0. Norte
- **Assunto do site:** [arquitetura, saúde, loja, portfólio...]
- **O que a página precisa gerar:** [contato, venda, agendamento...]
- **Etapa de quem chega:** [conhecendo, comparando ou pronto para decidir]
- **Opções escolhidas:** [paleta, estilo visual, menu, movimento, formatos de oferta]

## 1. Briefing
- **Plataforma:** [site, webapp instalável (PWA) ou app nativo; iPhone, Android ou os dois; tecnologia]
- **Produto:** [o que é, numa frase]
- **Público e dispositivo:** [quem usa, em que aparelho, com que pressa]
- **Tarefa principal do usuário:** [o que ele veio fazer]
- **Dados reais disponíveis:** [o que existe de verdade; o resto não se inventa]
- **Formas de entrar:** [provedores escolhidos, se houver login]

## 2. Identidade visual
- **Cor de destaque (uma só):** [nome e valor; só no elemento principal de cada tela]
- **Superfícies:** [borda sutil OU sombra suave]
- **Tipografia:** [famílias escolhidas e o motivo]
- **Tom do texto:** [direto, acolhedor, formal...]
- **Forma:** [mais arredondada ou mais reta]

## 3. Tokens
Fonte única: `estilo-base.css` (ou o tema do framework). Nada de valor solto fora dele.
- Espaçamento: 4 | 8 | 16 | 24 | 32 | 48 | 64 (96 só entre seções de site)
- Raios: 4 | 8 | 12 | 16 | full
- Tipografia: 12 | 14 | 16 | 20 | 24 | 32 | 40
- Cores: por papel; o tema escuro redefine os mesmos nomes
- Camadas: 40 | 50 | 100 | 200
- Movimento: 100 | 150 | 250 ms

## 4. Cabeçalho padrão de página
[contexto, título, linha de apoio, ações à direita]

## 5. Telas e elemento central
| Tela | Elemento central | Por quê |
|---|---|---|
| [ex.: Início] | [ex.: número grande + lista] | [uma linha] |

## 6. Componentes
Decisões já tomadas (botões, campos, menus, calendário, tabelas, gaveta).
Navegação: [1 ou 2 padrões do passo 5.8]
Movimento: [o que anima e onde, passo 5.10]
Lembretes: nenhum controle nativo "cru"; um botão principal por área; estados vazio, carregando e erro em toda lista.

## 7. Exceções justificadas
| Onde | Valor | Motivo |
|---|---|---|
| [arquivo ou componente] | [valor fora da escala] | [alinhamento óptico, etc.] |

## 8. Plano B
Cole aqui o passo 7 do PROMPT.md (SE X não der certo, FAÇA Y) e acrescente os casos próprios do projeto.

## 9. Conferência
- Verificador sem ERRO
- Telas vistas em 360, 768 e 1280 px, claro e escuro
- Se não foi possível abrir o navegador: registrar "não testei no navegador"
