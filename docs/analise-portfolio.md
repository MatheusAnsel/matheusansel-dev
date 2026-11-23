# Análise e plano de melhorias do portfólio

Branch: `docs/analise-melhorias-portfolio`. Este documento não altera o site: é uma análise com propostas para você escolher o que entra.

## Status (14/10/2026)

Já implementado na `main`:

- Menu em quatro destinos, com Segurança, Testes e Experiência agrupados (resumo, itens 3 e 4; seção 3).
- Topo mais leve: GitHub e LinkedIn como ícones, cartões de prova rolando no celular (item 3).
- Botão "Pausar animação do fundo" no rodapé (item 5; seção 23).
- Fontes hospedadas no próprio site, sem Google Fonts (item 7; seção 9).
- Valor de reserva dos testes do Syre atualizado para 280, e CSS `.noise` removido (seções 1 e 15).
- Fundo animado também no modo leve, sem aceleração de hardware.

Implementado na branch `melhorias-recrutador` (15/10/2026): pré-renderização da Home no build (item 6), prova no topo, cartões compactos para os projetos 3 a 6 e CV em inglês.

Ainda pendente: formulário de contato com envio real (item 1), promoção do ITSM e do brasil-econ-dashboard (item 2), demo somente leitura do Syre (item 8), papel nas colaborações (item 9) e revisão do telefone exposto (item 10). As seções que pedem informação sua estão marcadas como **Preencher**.

## Como ler este documento

- **Base da análise:** li o código-fonte e o conteúdo do site (`src/content`, seções, `index.html`, CSS, sitemap, workflows). Não abri o site renderizado em um navegador, então qualquer ponto de aparência marcado com "verificar" precisa de uma checagem visual sua.
- **Regra do projeto mantida:** nada de métrica, experiência, depoimento, prêmio ou tecnologia que não exista no seu currículo, no LinkedIn ou nos READMEs. Onde o pedido original exigiria inventar (depoimentos, feedbacks reais, resultados de negócio, histórias de clientes, prêmios), entrego o formato e rascunhos feitos só com fatos já publicados, e marco com **Preencher** o que só você sabe.
- **Adaptação de perfil:** os prompts originais falam de "designer". Você é desenvolvedor e busca vaga de Back-end, Full Stack ou Analista de Sistemas Júnior, então as sugestões visuais servem a esse público: recrutador técnico, gestor de engenharia e RH.
- **Sem emojis**, conforme sua regra para materiais de carreira.

## Resumo: as 10 melhorias de maior retorno

| # | Melhoria | Esforço | Por quê |
| --- | --- | --- | --- |
| 1 | Formulário de contato que não dependa de cliente de e-mail | Médio | Hoje o envio usa `mailto:`; quem não tem app de e-mail configurado perde a mensagem sem aviso |
| 2 | Promover o ITSM e o brasil-econ-dashboard a projetos curados | Médio | Hoje só aparecem na lista automática de repositórios; o ITSM é o projeto mais alinhado à vaga de Analista de Sistemas Júnior |
| 3 | Reduzir o peso do topo no celular (4 botões + 4 cartões antes do primeiro projeto) | Baixo | O visitante precisa rolar bastante para chegar ao conteúdo |
| 4 | Reordenar a navegação e expor Segurança e Testes | Baixo | `#security` e `#quality` existem, mas não estão no menu |
| 5 | Botão "Pausar animação do fundo" | Baixo | Acessibilidade (WCAG 2.2.2) e conforto; complementa o `prefers-reduced-motion` |
| 6 | Pré-renderizar a Home (HTML estático no build) | Médio | O conteúdo hoje só existe depois do JavaScript; prévias de link e rastreadores de vagas leem pouco |
| 7 | Hospedar as fontes no próprio site | Baixo | Remove dependência do Google Fonts (desempenho e LGPD) |
| 8 | Dar acesso de demonstração somente leitura ao Syre | Baixo | Hoje a demo exige pedir credencial pelo LinkedIn, o que derruba o clique |
| 9 | Declarar o seu papel nos trabalhos em colaboração | Baixo | JotaJogaDBD cita a colaboração, mas não diz o que foi seu |
| 10 | Revisar a exposição do telefone | Baixo | Número pessoal em texto aberto atrai spam e golpes de recrutamento falso |

---

## 1. Análise e melhorias para a atratividade visual

O que já funciona bem: tema escuro com uma única cor de destaque, hierarquia clara no topo, imagens reais dos projetos com legenda honesta ("dados fictícios de demonstração"), diagrama de camadas por projeto.

Pontos específicos:

- **Topo carregado.** `Hero.tsx` tem 4 botões (Explorar projetos, GitHub, LinkedIn, CV) e logo abaixo 4 cartões de prova. No celular são várias linhas antes do primeiro projeto. Proposta: manter "Explorar projetos" como botão primário e "Baixar CV" como secundário; GitHub e LinkedIn viram ícones discretos (já estão no menu e no rodapé). Os 4 cartões de prova podem virar uma linha horizontal rolável no celular.
- **Fundo e diagrama na mesma região (verificar).** Em tela larga a forma 3D do fundo fica deslocada para a direita (`points.position.set(1.55, 0, 0)`), e o `LayerStack` do hero ocupa as 5 colunas da direita. Os dois competem pelo mesmo espaço. Verifique em 1440 px se o diagrama continua legível sobre os pontos; se não, reduza a opacidade do fundo apenas enquanto o hero está visível, ou desloque a forma para o centro-esquerda abaixo do hero.
- **Cobertura de imagens desigual.** Oficina tem só capturas de celular; Telecall não tem imagem (a lista antes/depois cumpre o papel, mas não aparece na prévia); Barbearia tem uma imagem. Proposta: uma captura desktop da gestão da Oficina e uma imagem simples do antes/depois do Telecall para uso no cartão de projeto.
- **Moldura das capturas.** Capturas de sites com cores próprias (Barbio em preto e dourado, Jota em laranja) disputam atenção com o vermelho do portfólio. Manter a moldura neutra (borda de 1 px `--hairline`, sem sombra colorida) faz as capturas serem o destaque.
- **Código morto.** A classe `.noise` está definida no CSS, mas nenhum componente a usa. Remova ou aplique; em 3% de opacidade o efeito seria quase invisível, então remover é o mais simples.

## 2. Estilo visual

Um estilo que reflete o que você faz, em vez de imitar um portfólio de designer: **"sistema legível"**. Engenharia exposta, sem enfeite.

- **Metáfora central:** camadas de um sistema (já presente: `LayerStack`, forma 3D que se transforma de camadas a hélice). Manter e levar a mesma ideia à tipografia e aos espaçamentos.
- **Regras de uso (para ficar coerente):**
  - Vermelho `--signal` apenas para ação e estado: link, botão primário, foco, linha de conexão. Nunca decoração.
  - Mono (`.mono`) apenas para metadado: anos, nomes de tecnologia, status.
  - Superfícies planas com `--hairline` de 1 px; sem degradês coloridos, sem neon.
  - Movimento só para explicar (a forma que se transforma conforme a seção, o fluxo de uma requisição), nunca para chamar atenção.
- **Tom do texto:** frases curtas, verbos concretos, o que foi feito e como é verificável. Já é o tom do `profile.ts`; o ajuste é cortar adjetivos onde sobrarem.

## 3. Estrutura de seções e navegação

Hoje a Home segue: Hero, Projetos, Stack, Segurança, Testes, Experiência, Sobre, Contato. O menu tem: Início, Projetos, Stack, Experiência, Sobre, Contato.

Problemas:

- Segurança e Testes são diferenciais declarados, mas não têm item de menu.
- "Sobre" fica depois de "Experiência", mas concentra os fatos que mais interessam a quem filtra candidatos (suporte desde 2019, NASA Space Apps, formação, inglês avançado).
- Quatro itens de menu logo após "Início" em tela pequena.

Proposta, com a mesma ordem de leitura de um recrutador (quem é, o que provou, como é por dentro, como falar):

1. **Projetos** (`#projects`)
2. **Como construo** (`#stack`, com subseções Segurança e Testes ancoradas dentro; o menu aponta para `#stack` e a rolagem passa pelas três)
3. **Trajetória** (Experiência + Sobre juntas, `#experience`)
4. **Contato** (`#contact`)

O botão "Baixar CV" já existe no header e fica. A ordem interna dos projetos (Oficina, Syre, JotaJogaDBD, EcanBuy, Telecall, Barbearia) segue a sua prioridade e não muda.

## 4. Descrição dos projetos

Princípio: impacto = o que o sistema faz + a decisão técnica verificável. Sem número de negócio que o README não traga. Os textos abaixo substituem o `pitch`; nos projetos sincronizados, o texto do README tem prioridade (`applySynced`), então a edição fica no README do repositório ou em `projects.ts` como reserva.

- **Oficina Mecânica (Parada 799), em produção.** "Site com orçamento automatizado pelo WhatsApp e sistema de gestão para uma oficina real: ordens de serviço, clientes, veículos e dashboard de faturamento. Levantei os requisitos com o dono e entreguei até o deploy. O webhook do WhatsApp é validado por HMAC com deduplicação, e um teste falha se uma tabela nova nascer sem RLS."
- **Syre.** "Controle financeiro com clientes, fornecedores, estoque, vendas e contas a receber. API REST própria com JWT, rate limiting e regras críticas no banco (triggers e transações): venda sem estoque é recusada e recebimento nunca passa do saldo. 280 testes, a maior parte contra PostgreSQL real, rodando no CI." (280 vem do sync; veja a nota no item 15 sobre o valor de reserva.)
- **JotaJogaDBD.** "Site para um streamer de Dead by Daylight, feito em colaboração com Marina Barbs. Links, textos e agenda ficam em arquivos de configuração, então o cliente atualiza sozinho. **Preencher:** o que você fez e o que ela fez."
- **EcanBuy.** "Loja headless integrada à Shopify pela Storefront API: catálogo, carrinho e cupons vêm da Shopify; checkout hospedado por ela. Server Actions com entrada validada e modo demonstração com catálogo local."
- **Telecall / ConnectCall.** "Projeto acadêmico em grupo que revisitei sozinho para uma auditoria de segurança: cinco classes de falha corrigidas (SQL Injection, senhas em texto puro, credenciais versionadas, sessão, IDOR), cada uma com antes e depois no README."
- **Barbearia do Barbio.** "Monorepo com Next.js e API REST em camadas (Clean Architecture, Repository Pattern, Prisma, PostgreSQL) para uma barbearia. Código privado; o agendamento segue no Trinks, que continua sendo a fonte oficial da agenda."

## 5. Feedback de usuários (simulação)

Isto é uma **simulação de leitura crítica**, não dado real, e não deve ser publicada no site. Serve para antecipar objeções. Cada persona aponta o que um perfil típico notaria ao ler o portfólio.

- **Recrutador técnico (10 minutos por candidato):** gosta de ver stack, repositório e demo rápido. Estranha que a demo do Syre exija login e que o Telecall não tenha demo. Pergunta qual parte do JotaJogaDBD é sua. Procura o telefone e o e-mail rápido.
- **Gestor de engenharia:** valoriza testes, CI e débito técnico documentado, que são seus pontos fortes. Quer ver um fluxo ponta a ponta funcionando, não só o código. Pergunta por que o ITSM, que parece o mais alinhado à vaga, não está entre os projetos principais.
- **RH / generalista:** lê o topo e a trajetória. Precisa entender em uma frase o cargo desejado (já está no eyebrow) e achar o CV sem procurar. Pode se perder na densidade de siglas (HMAC, RLS, IDOR) sem uma frase em linguagem comum.

Como validar de verdade: mostre o site a 3 a 5 pessoas por 5 segundos e pergunte o que lembram; peça que alguém ache o contato e o CV cronometrando. Isso gera dado real e custa uma tarde.

## 6. Apresentação visual dos projetos

O formato atual (cartão com camadas, pontos de engenharia por tag, capturas) é bom. Para elevar o engajamento sem inchar:

- **Abertura em 3 linhas:** problema do cliente, o que foi entregue, a decisão técnica mais forte. Tudo o mais fica recolhido ("Ver arquitetura", "Ver pontos de engenharia").
- **Selo de evidência no topo do cartão**, só com fatos: "Em produção", "Cliente real", "Código público", "Código privado", "280 testes". Os campos `status` e `kicker` já existem.
- **Links de ação padronizados:** Ver publicado, Ver código, Ver README. Quando não houver demo (Telecall, Barbearia), o motivo aparece em uma linha, como já é feito em `note`.
- **Página por projeto (opcional):** URL própria (`/projetos/syre`) para compartilhar no LinkedIn com a prévia certa. Exige roteamento (o `react-router-dom` já está no projeto) e pré-renderização (item 6 do resumo).

## 7. Identidade visual

A identidade já existe, falta registrá-la para não derivar:

- **Marca:** o nome em texto (Matheus Ansel) é suficiente. Um monograma "MA" só vale se for tão simples quanto o favicon atual; evite símbolo decorativo.
- **Sistema:** tokens do `index.css` (`--background`, `--surface`, `--hairline`, `--signal`) como única fonte de verdade. Documentar em um parágrafo no README.
- **Imagem de compartilhamento:** `og-image.png` é uma só. Para cada projeto com página própria, gerar uma versão com o título do projeto no mesmo estilo.
- **Consistência com os outros materiais:** o README do GitHub, o LinkedIn e o CV (`cv-matheus-ansel.pdf`) devem usar a mesma frase de posicionamento ("Desenvolvedor Full Stack. Node.js, TypeScript, React, PostgreSQL.") e a mesma ordem de projetos.

## 8. Uso de cores

Paleta atual e contraste calculado (WCAG, sobre `--background` hsl(0 0% 4%)):

| Papel | Valor | Contraste | Resultado |
| --- | --- | --- | --- |
| Texto principal | hsl(0 0% 98%) | acima de 15:1 | passa AAA |
| Texto secundário (`--muted-foreground`) | hsl(0 0% 62%) | 7,4:1 | passa AAA para texto normal |
| Destaque (`--signal`) sobre o fundo | hsl(0 80% 64%) | 5,8:1 | passa AA |
| Texto escuro sobre o botão vermelho | hsl(0 0% 4%) sobre `--signal` | 5,8:1 | passa AA |

Recomendações:

- **Manter a cor única.** Você pediu um site profissional e sem cara de IA, e um destaque só é o que sustenta isso. Não adicione uma segunda cor de destaque.
- **Estados funcionais** (sucesso do "Copiado!", erro de formulário) podem usar tons neutros com ícone e texto, em vez de verde e vermelho, para não competir com o destaque.
- **Cada projeto traz a própria cor nas capturas;** a interface em volta fica neutra, e o contraste entre moldura cinza e imagem colorida dá o destaque.

## 9. Tipografia

Hoje: IBM Plex Sans (títulos, pesos 500 e 600), Inter (corpo, 400 a 600) e uma pilha mono do sistema.

- **Manter** o par. Plex nos títulos passa um tom técnico sem ser frio, e Inter é legível em tamanhos pequenos.
- **Hospedar localmente** (por exemplo com `@fontsource/inter` e `@fontsource/ibm-plex-sans`, só os pesos usados): elimina a requisição ao Google Fonts, reduz o tempo de primeira pintura e evita o envio do IP do visitante a terceiros (relevante para LGPD).
- **Mono:** a pilha do sistema muda de aparência entre Windows, macOS e Linux. Se quiser consistência nos anos, status e linha de stack, hospede um mono só com o subconjunto latino (JetBrains Mono 400). Opcional.
- **Tamanhos:** metadados em `text-xs` (12 px) com cor secundária são o ponto mais fraco de leitura, mesmo com bom contraste. Subir para 13 px nos períodos e rótulos mono.

## 10. Elementos gráficos

Lista pensada para o seu perfil (todos construíveis com o que você já tem):

- Diagrama de arquitetura por projeto em SVG leve (hoje é `LayerStack`; exportar a mesma estrutura também como imagem para a prévia de compartilhamento).
- Selos de status e de evidência (item 6), em estilo plano, com borda de 1 px.
- Bloco de código real e curto (por exemplo a comparação do HMAC com `timing-safe`, ou o teste que falha sem RLS), em cartão de terminal. **Preencher:** escolher o trecho do seu repositório; não escrevi código por você.
- Lista antes/depois do Telecall (já existe) com ícones de severidade neutros.
- Linha do tempo (já existe) com marcadores do mesmo vermelho de destaque.
- Ícones de tecnologia (`techIcons.ts` já existe): padronizar tamanho e tom (monocromático) para não parecerem de marcas diferentes.

## 11. Chamadas para ação

Hoje: "Explorar projetos", "Ver GitHub", "LinkedIn", "Baixar CV" no topo e, no contato, a descrição "Aberto a oportunidades como Desenvolvedor Back-end, Full Stack ou Analista de Sistemas Júnior."

Sugestões de texto (escolha uma por local; sem pressão artificial, sem promessa de prazo de resposta que você não possa cumprir):

- **Topo (primário):** "Ver projetos" ou "Explorar projetos" (o atual é bom).
- **Fim de cada projeto:** "Ver o código no GitHub" e "Conversar sobre este projeto".
- **Título do contato:** "Estou procurando minha primeira vaga formal" é mais direto que só "Contato".
- **Subtítulo do contato:** "Desenvolvedor Back-end, Full Stack ou Analista de Sistemas Júnior. Posso começar uma conversa técnica por e-mail ou LinkedIn."
- **Botão do formulário:** "Enviar mensagem" está correto; troque a lógica (item 1 do resumo) para que ele realmente envie.

## 12. Apresentação de habilidades

O mapa interativo da Stack (selecionar uma tecnologia e ver os projetos em que foi usada) é a abordagem certa, porque substitui barras de porcentagem, que você já decidiu não usar. Melhorias:

- **Nível de evidência por tecnologia**, em vez de nível de domínio: "usado em produção", "usado em projeto próprio", "em estudo". Isso responde "até onde vai" sem inventar escala. Os dados já estão em `stack.ts` (`usedIn`, `note`).
- **Estudando agora**, separado do que está provado: C# e .NET (curso Udemy, 2026) e NestJS (no ITSM, em desenvolvimento). Já aparecem em notas, mas um rótulo visível evita que alguém ache que são experiência comprovada.
- **Agrupar por camada** (frontend, API, dados, infraestrutura), como o Hero já faz, em vez de uma lista única.

## 13. Histórias de clientes

Só com fatos dos READMEs. O formato é problema, o que foi feito, decisão técnica, estado atual, e cada bloco deixa explícito o que falta.

**Oficina Mecânica (Parada 799).**
- Contexto: oficina real no Rio de Janeiro, sem fluxo organizado para receber pedidos de orçamento.
- O que foi feito: levantamento de requisitos, site com orçamento pelo WhatsApp (perguntas sobre veículo, ano, serviço e foto) e sistema de gestão com ordens de serviço, clientes, veículos e dashboard.
- Decisão técnica de destaque: HMAC no webhook, deduplicação de reenvios da Meta, RLS em todas as tabelas com teste que protege essa regra.
- **Preencher:** quando entrou em produção; se existe um ganho que o cliente confirme (por exemplo, "o dono passou a registrar as ordens no sistema em vez do caderno"), só com autorização dele.

**JotaJogaDBD.**
- Contexto: streamer de Dead by Daylight que precisava de um site e de autonomia para atualizar links e imagens.
- O que foi feito: site em Next.js com conteúdo isolado em arquivos de configuração, seções na ordem do briefing.
- **Preencher:** a divisão de trabalho com Marina Barbs e se ela autoriza o nome e o link.

**Barbearia do Barbio.**
- Contexto: barbearia que já usa o Trinks para a agenda.
- O que foi feito: site e API em camadas; agendamento encaminhado ao Trinks, que segue como fonte oficial.
- **Preencher:** autorização para citar o nome do cliente no portfólio (o site já cita; confirme que está combinado).

## 14. Projetos pessoais

Você já tem projetos próprios suficientes; o ganho está em escolher quais mostram o perfil que busca.

- **ITSM (gestão de chamados e ativos de TI):** é o mais alinhado a Analista de Sistemas Júnior. Hoje aparece só na lista automática. Quando tiver README com arquitetura e uma demonstração, promover a projeto curado.
- **brasil-econ-dashboard:** mostra dados e ETL, um complemento ao perfil de aplicações transacionais. Mesma promoção.
- **SyrePromo (monitor de preço e estoque):** mostra automação e integrações (Playwright, Discord, Telegram), útil para vagas de back-end.
- **Não criar projeto novo só para o portfólio.** Terminar e documentar bem dois é melhor do que ter seis pela metade.

## 15. Usabilidade

- **Formulário de contato.** `ContactForm` monta um `mailto:` e abre o cliente de e-mail. Em um computador sem cliente configurado, nada acontece. Proposta: função serverless na Vercel que recebe o formulário e envia o e-mail por um serviço (Resend, Formspree ou equivalente), com campo anti-spam e mensagem de sucesso. Mantém o botão "Copiar e-mail" como alternativa.
- **Valor de reserva dos testes do Syre.** Em `projects.ts`, o texto estático diz "248 testes", enquanto o sync traz 280. O sync sobrescreve, mas se o sync falhar o número antigo aparece. Atualizar o valor de reserva.
- **Demonstração do Syre.** A nota diz "Para acessar, me chame pelo LinkedIn". Criar um usuário com perfil somente leitura e dados fictícios e publicar a credencial no próprio cartão elimina a fricção e mostra a autenticação em ação.
- **Links externos:** já têm "(abre em nova aba)" para leitores de tela, bom. Manter.
- **Retorno ao topo e indicação da seção atual** no menu (`useActiveSection` já existe); verificar se o item ativo tem contraste suficiente.
- **Estado de carregamento do GitHub:** a mensagem de falha existe (`emptyState`); testar com a rede bloqueada.

## 16. Integração com redes sociais

- **LinkedIn:** adicionar o portfólio à seção "Em destaque" e ao campo de site do perfil; usar o mesmo texto de posicionamento. Não há integração de feed possível sem API; um link bem posicionado é o que funciona.
- **GitHub:** fixar (pin) os mesmos 6 repositórios na mesma ordem do portfólio; no README do perfil, link para o portfólio no topo. A seção "GitHub" do site já mostra atividade recente.
- **Prévia de compartilhamento:** `og:image` por projeto (item 7).
- **`rel="me"` e JSON-LD:** `sameAs` já lista GitHub e LinkedIn em `index.html`; manter sincronizado.
- **Medição:** `data-track` já marca cliques em GitHub, LinkedIn, e-mail e CV; adicionar um parâmetro `?ref=` nos links que você publica no LinkedIn e no GitHub para saber de onde vêm as visitas.

## 17. Depoimentos

Não há depoimentos no site, e não devem ser criados por mim. Formato pronto para quando existirem:

- Cartão com a frase literal do cliente, nome, função e projeto, com link para o projeto.
- Só publicar com autorização por escrito (mensagem de WhatsApp ou e-mail serve), e guardar a prova.
- **Como pedir:** uma mensagem curta ao dono da oficina, ao Jota e à barbearia: "Posso citar uma frase sua sobre o trabalho no meu portfólio? Pode ser sobre o que mudou no seu dia a dia." Se alguém preferir escrever, melhor; se preferir não ser citado, respeitar.
- Enquanto não houver, a seção não aparece. Uma seção vazia ou com texto genérico passa a impressão contrária.

## 18. Plano de atualização

O que já é automático: o sync com os READMEs roda a cada 6 horas (`sync-projects.yml`), então descrição, tecnologias, demo e contagem de testes acompanham o GitHub.

O que fica manual, com cadência sugerida:

- **A cada projeto novo ou grande mudança:** capturas (as de `src/assets/projects`), pontos de engenharia e arquitetura (não sincronizados por decisão editorial).
- **Todo mês:** conferir se os links de demo estão no ar, se o status "Em produção" ainda vale e se a frase de disponibilidade (`developerInfo.availability`) está correta.
- **Todo trimestre:** atualizar o CV em PDF, rever a ordem dos projetos conforme a vaga buscada e rodar o checklist do item 30.
- **Registro:** uma linha por mudança no `CHANGELOG` ou no histórico de commits, para você ver a evolução.

## 19. Análise de concorrência (posicionamento)

Não fiz levantamento de portfólios reais de terceiros, então não há comparação nominal aqui. O que dá para dizer com base no seu conteúdo e no padrão geral de portfólios de nível júnior:

- **Padrão comum:** grade de projetos de tutorial (lista de tarefas, clone de rede social), pouca explicação de decisões, nenhum cliente real, testes ausentes.
- **Onde você se diferencia, e já está no site:** clientes reais (oficina, barbearia, streamer), auditoria de segurança com antes e depois, arquitetura por projeto, testes e CI com número verificável, débito técnico documentado em vez de escondido, 280 testes em um único projeto.
- **Onde ainda perde:** poucos links clicáveis que provem o funcionamento (Syre pede login, Telecall sem demo, Barbearia privada), ausência de um projeto de dados ou ITSM em destaque, e falta de um texto de abertura que diga em uma frase "o que eu faço melhor".
- Se quiser, posso pesquisar 5 a 8 portfólios públicos de desenvolvedores juniores brasileiros e comparar estrutura, tempo até o primeiro projeto e chamada de contato.

## 20. Blog

Um blog só compensa se houver regularidade; começar com 3 textos e uma estrutura simples. Temas, todos tirados do que você já fez:

1. Por que o webhook do WhatsApp precisa de validação HMAC e deduplicação.
2. Um teste que falha quando alguém cria uma tabela sem RLS.
3. O que encontrei ao auditar meu próprio projeto acadêmico: SQL Injection, IDOR e senhas em texto puro.
4. Um bug de alias de path do TypeScript que só aparecia no build Docker de produção.
5. Calcular o total da venda no servidor e nunca no cliente.
6. Como documento débitos técnicos no README em vez de escondê-los.

Formato: arquivos Markdown no repositório, rotas `/blog/<slug>`, ou publicar no LinkedIn e no dev.to e linkar do portfólio (menos manutenção). Para o blog ser encontrado em buscas, precisa da pré-renderização (item 6 do resumo).

## 21. Vídeo de apresentação

Roteiro de 75 a 90 segundos, voz sua, com gravação de tela dos projetos reais. Sem inventar nenhum dado.

1. **0:00 a 0:10.** "Oi, eu sou o Matheus Ansel, desenvolvedor full stack no Rio de Janeiro. Faço aplicações web do banco de dados à interface." (rosto ou apenas voz sobre o hero)
2. **0:10 a 0:30.** "Trabalho com Node.js, TypeScript, React e PostgreSQL. Desde 2026 entrego sistemas para clientes reais: uma oficina mecânica, uma barbearia e um criador de conteúdo." (tela: cartões dos projetos)
3. **0:30 a 0:50.** Oficina: "Para a oficina, fiz o orçamento automatizado pelo WhatsApp e um sistema de gestão. O webhook é validado por HMAC e as tabelas têm RLS." (tela: dashboard no celular)
4. **0:50 a 1:05.** Segurança e testes: "Revisitei um projeto acadêmico e corrigi cinco falhas de segurança, documentadas com antes e depois. No Syre, tenho 280 testes rodando no CI." (tela: lista antes/depois e o selo de testes)
5. **1:05 a 1:20.** "Estou buscando minha primeira vaga como Back-end, Full Stack ou Analista de Sistemas Júnior. O portfólio, o código e o contato estão no link." (tela: seção de contato)

Dicas: legenda em português para quem assiste sem som, sem música alta, e subir no LinkedIn e no site apenas se ficar bom; um vídeo ruim é pior que nenhum.

## 22. Design responsivo

O código mostra boa preocupação com mobile (alvos de toque `min-h-11`, grids que colapsam, fundo com menos pontos em tela pequena). Pontos a verificar no aparelho:

- **Topo em 360 px:** 4 botões quebram em várias linhas (item 1 deste documento).
- **`LayerStack` no hero:** em telas estreitas vai para baixo do texto; confirmar que não empurra o primeiro projeto para longe demais.
- **Capturas de celular da Oficina:** são imagens de 560 px de largura; confirmar que não estouram em telas muito estreitas.
- **Lista antes/depois do Telecall:** o texto com `line-through` e rótulo mono pode ficar apertado em 360 px; confirmar quebra de linha sem rolagem horizontal.
- **Formulário de contato:** teclado virtual cobrindo o botão de envio; confirmar com um aparelho real.
- **Teste:** Chrome DevTools em 360, 390 e 768 px, e um Android antigo se tiver; Lighthouse mobile com meta de desempenho acima de 90 e acessibilidade acima de 95.

## 23. Acessibilidade

Já existe uma base sólida: link "Pular para o conteúdo" (`SkipToContent`), `:focus-visible` com contorno vermelho, `prefers-reduced-motion` respeitado em toda a animação, texto alternativo descritivo nas capturas, avisos "(abre em nova aba)" para leitores de tela, `aria-hidden` no fundo decorativo, `lang="pt-BR"` e contrastes acima de AA (item 8).

Ajustes propostos:

- **Botão para pausar a animação do fundo.** A animação começa sozinha e dura mais de 5 segundos em paralelo ao conteúdo; a WCAG 2.2.2 (nível A) pede um mecanismo de pausa nesses casos. O `prefers-reduced-motion` cobre quem configurou o sistema, mas não quem não sabe disso. Um botão discreto no rodapé ou no menu ("Pausar animação do fundo") resolve.
- **Ordem de foco no hero** com a rolagem de cartões no celular (se adotada): garantir que o foco por teclado acompanhe a rolagem.
- **Lista antes/depois do Telecall:** já usa rótulos "Antes" e "Depois" para leitores de tela (`sr-only`), o que está correto; manter esse padrão ao criar o controle deslizante do item 24.
- **Verificação:** rodar axe (extensão) e Lighthouse, navegar a página inteira só com teclado e testar com NVDA ou VoiceOver por 5 minutos. Não declarar "acessível" no site sem essa checagem.

## 24. Seções interativas

O site já tem duas interações com função: o mapa da Stack e o caminho de uma requisição na Segurança. Ideias em ordem de retorno:

1. **Documentação da API do Syre** (o README cita Swagger/OpenAPI): linkar a página `/docs` se estiver publicada. É interativo, real e mostra o back-end.
2. **Demonstração somente leitura** (item 15).
3. **Antes/depois por controle deslizante** no Telecall: arrastar para ver o código vulnerável e o corrigido. **Preencher:** trechos reais do repositório.
4. **Filtro de projetos** por camada ou por tecnologia, ligado ao mapa da Stack: clicar em "PostgreSQL" já destaca os projetos; fechar o ciclo com um filtro persistente.

Evitar: jogos, cursor personalizado e efeitos que não expliquem nada. Em máquina sem GPU, o custo supera o ganho.

## 25. Apresentação de resultados

Sem inventar resultado de negócio. O que é verificável e já está nos READMEs:

- Syre: 280 testes (sincronizado), 8 tabelas, 7 módulos, frontend, API e banco implantados de forma independente (Vercel, Render e Supabase). Dos 280 testes, 255 são de back-end e 25 de front-end.
- Oficina: 6 camadas descritas, RLS em todas as tabelas da gestão com teste que protege a regra, CI com tipos, lint, testes e build.
- Telecall: 5 classes de vulnerabilidade corrigidas.

Formato proposto: **ficha técnica** em cartão, com 3 a 4 números grandes e um rótulo curto cada ("280 testes", "5 falhas corrigidas", "8 tabelas"), linkando ao README que comprova. O componente de Testes (`Quality.tsx`) já faz isso para o Syre; replicar para Oficina e Telecall.

Resultados de cliente (tempo economizado, pedidos recebidos): só se o cliente fornecer ou se vierem do próprio sistema, e com autorização.

## 26. Colaboração com outras pessoas

Há duas colaborações no conteúdo: JotaJogaDBD (com Marina Barbs) e o Telecall (projeto acadêmico em grupo). Formato:

- Linha "Meu papel" e linha "Com" em cada projeto. Exemplo para o Telecall: "Meu papel: auditoria e correção de segurança, feita depois da entrega acadêmica. Com: grupo da faculdade, na versão original."
- Para o JotaJogaDBD: **Preencher:** a divisão exata com Marina Barbs (por exemplo, identidade visual e front-end de cada uma). Peça a confirmação dela e se ela quer o nome ou um link para o portfólio dela. Recrutadores perguntam o que foi seu; responder no site poupa a pergunta.

## 27. Análises de projetos (processo e decisões)

Formato por decisão: **decisão, alternativa, motivo, consequência.** Abaixo, os fatos que já estão nos READMEs; o motivo e a alternativa **só você** pode confirmar, então deixei marcado.

- **Syre, total da venda no servidor.** Decisão: o servidor calcula o total. Consequência: o cliente não consegue alterar o valor. **Preencher:** a alternativa considerada e se houve um incidente ou teste que motivou.
- **Oficina, RLS com teste de proteção.** Decisão: um teste falha se uma tabela nascer sem RLS. Consequência: a regra de segurança não depende de memória. **Preencher:** por que fez o teste em vez de só uma checklist.
- **Barbearia, Trinks como fonte oficial da agenda.** Decisão: encaminhar o agendamento ao Trinks. Consequência: não duplica a agenda. **Preencher:** o que foi considerado antes (agenda própria?) e por que foi descartado.
- **JotaJogaDBD, conteúdo em arquivos de configuração.** Decisão: nenhum link ou texto dentro de componente. Consequência: o cliente edita sem programador.
- **Telecall, auditoria feita depois.** Decisão: revisitar o código meses depois. Consequência: cinco classes de falha documentadas. **Preencher:** como você as encontrou (revisão manual, ferramenta?).

Essas linhas viram uma seção curta "Decisões" por projeto, ou posts de blog (item 20).

## 28. Prêmios e reconhecimentos

O único reconhecimento no seu conteúdo é **Galactic Problem Solver, NASA International Space Apps Challenge (2024).** Hoje ele aparece na lista "Certificações e reconhecimento" misturado com cursos da Udemy e disciplinas da UNISUAM.

- Separar em um bloco "Reconhecimento" com um item só, com link para a página oficial do desafio ou da sua equipe, se existir. **Preencher:** o link e o nome do projeto/equipe, para quem quiser verificar.
- Manter os cursos em "Formação e certificações".
- Não criar uma seção de prêmios com um item; um bloco pequeno dentro de Trajetória é suficiente e mais honesto.

## 29. Versão digital interativa

- **CV em HTML e PDF a partir da mesma fonte.** `profile.ts` já guarda cargos, formação e certificações; uma rota `/cv` com folha de estilo de impressão geraria o PDF sempre atualizado e evitaria divergência com o site.
- **QR code no CV** apontando para o portfólio, para o PDF impresso.
- **Modo leve já existe:** em máquina sem aceleração, o site cai em modo leve. Manter um link "?perf=lite" documentado no README para você testar.
- **Instalável (PWA):** sem ganho real para um portfólio; não recomendo.

## 30. Checklist de revisão antes de publicar

Conteúdo
- [ ] Todo número tem fonte (README, LinkedIn ou CV) e bate com ela.
- [ ] Nenhum cargo, nível ("Sênior", "Arquiteto") ou tecnologia que você não usou.
- [ ] Frase de disponibilidade atual (`developerInfo.availability`).
- [ ] Autorização dos clientes e de Marina Barbs para os nomes citados.
- [ ] Nenhum dado sensível: sem tokens, sem credenciais, sem dados pessoais de clientes em capturas.
- [ ] Revisão ortográfica em português, incluindo acentos em todos os textos.
- [ ] Sem emojis nos textos de carreira.

Links
- [ ] Demo de cada projeto abre; os que estão fora do ar têm nota explicando.
- [ ] Links de GitHub, LinkedIn e CV abrem e o CV é a versão atual.
- [ ] `mailto:` e botão "Copiar e-mail" funcionam.

Técnico
- [ ] `npm run lint`, `npm run typecheck`, `npm test` e `npm run build` passam.
- [ ] Lighthouse mobile: desempenho acima de 90, acessibilidade acima de 95, SEO acima de 95.
- [ ] axe sem violações; navegação completa só por teclado.
- [ ] Teste com `?perf=lite` e com `prefers-reduced-motion` ligado.
- [ ] `og-image.png` aparece na prévia do LinkedIn (use o Post Inspector) e do WhatsApp.
- [ ] `sitemap.xml` e `robots.txt` corretos; título e descrição por página.

Visual
- [ ] Topo em 360, 390, 768, 1024 e 1440 px.
- [ ] Fundo animado não prejudica a leitura do hero em tela larga.
- [ ] Capturas nítidas e com texto alternativo.

---

## Sugestão de próximos passos

Se quiser executar, a ordem que recomendo é: 4 (menu), 3 (topo), 5 (pausar fundo), 7 (fontes locais), 1 (formulário), 2 (promover ITSM). Cada uma cabe em um commit pequeno e eu implemento a que você escolher.
