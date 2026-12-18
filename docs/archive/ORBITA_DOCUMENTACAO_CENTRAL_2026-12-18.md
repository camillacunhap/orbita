# ÓRBITA — Documentação Central do Projeto

> **Versão:** 0.1 (consolidação do planejamento inicial)
> **Data de criação:** 17/12/2026
> **Responsável pelo produto:** Camilla (Orvya)
> **Elaborado com:** Claude (assistente de planejamento)
> **Situação do projeto:** somente planejamento. **Nenhum repositório, banco de dados, serviço ou código foi criado para o ÓRBITA.**

Este documento é a memória permanente do projeto. Foi escrito para que o trabalho possa continuar mesmo que as conversas anteriores sejam perdidas. Ele separa com cuidado o que foi **aprovado**, o que foi apenas **proposto** e o que está **pendente**.

---

## Como ler este documento

### Legenda de status

| Marca | Significado |
|---|---|
| ✅ **APROVADO** | Confirmado pela Camilla (aprovação explícita ou requisito dito por ela). |
| 🟡 **PROPOSTA** | Sugerido por Claude e ainda **não** confirmado. Não deve ser tratado como decisão. |
| ❓ **PENDENTE** | Pergunta em aberto ou assunto ainda não discutido o suficiente. |
| 💡 **IDEIA FUTURA** | Ideia a considerar depois, sem compromisso de entrega. |
| ⚠️ **CONFIRMAR** | Contradição, ambiguidade ou informação externa que precisa ser conferida. |
| ⏸ **ADIADO** | Assunto deliberadamente colocado em espera. |

### Regra de ouro deste documento

Nada aqui é inventado para preencher lacunas. Onde não houve discussão, o texto diz "ainda não detalhado". Sugestões de Claude nunca aparecem como decisões. Quando o histórico tem contradições, elas estão sinalizadas na **Seção 9.3** para a Camilla decidir.

### Índice

1. Visão geral do ÓRBITA
2. Identidade e separação dos projetos (ORVYA, ORBE, ÓRBITA)
3. Visão do produto
4. Arquitetura e decisões técnicas
5. Regras gerais do projeto
6. Módulos planejados
7. Especificações funcionais (módulo a módulo)
8. Decisões aprovadas (consolidado)
9. Decisões pendentes, propostas e contradições
10. Ideias futuras
11. Glossário
12. Histórico de decisões
13. Ponto atual do planejamento
- Apêndice A: Fontes externas a reconferir
- Apêndice B: Conferência deste documento com o histórico

---

# 1. Visão geral do ÓRBITA

## 1.1 O que é

O **ÓRBITA** é uma **plataforma SaaS multiempresa de gestão inteligente de clientes e negócios** para pequenas empresas e empreendedores. É a evolução conceitual do protótipo **Cliente em Dia** (do qual só se aproveita o conceito, nunca o código).

Várias empresas contratam o mesmo sistema. Cada uma entra no **seu próprio ambiente**, com seus próprios usuários, clientes, contatos, atendimentos, oportunidades, propostas, documentos e configurações.

**O que o ÓRBITA não é** (esclarecimento dado pela Camilla): não é um simples painel para WhatsApp, nem apenas um CRM tradicional. É uma **plataforma de gestão empresarial integrada** (atendimento, CRM, vendas, automações, agenda, tarefas, relatórios e inteligência artificial) que **possui integração com WhatsApp**. ✅

## 1.2 Propósito

Conforme descrito pela Camilla:

- Gerenciar clientes e negócios de pequenas empresas em um só lugar. ✅
- Não deixar o cliente "abandonado" ou sem resposta: o sistema alerta a equipe quando um cliente está muito tempo sem responder e mantém o relacionamento com envio de conteúdo ("nutrir" o cliente). ✅
- Usar IA para ganhar tempo (conversar, preencher o CRM, montar orçamentos), com controle humano nos pontos críticos. ✅

## 1.3 Público

- **Pequenas empresas e empreendedores**, de **diferentes segmentos**. O produto **não** deve ser limitado a um segmento específico. ✅
- Exemplos citados nas conversas: salão de festas e salão de beleza (exemplos da Camilla), agência que atende empresas com vários contatos (citada pela Camilla ao descrever o modelo de cadastro), além de clínica, loja e prestador de serviço (exemplos de Claude para ilustrar) e aulas/turmas (exemplo de Claude).
- Cada negócio usa o sistema de um jeito diferente (por exemplo, o salão de beleza talvez nunca use orçamentos). Por isso o ÓRBITA deve ser **configurável por empresa**. ✅ (ver Seção 3.6)

## 1.4 Modelo SaaS multiempresa

- Uma empresa contrata o acesso e recebe um **ambiente privado**. ✅
- Cada empresa tem seus próprios logins, funcionários, clientes, atendimentos, oportunidades, propostas, documentos e configurações. ✅
- Funcionários acessam apenas o ambiente da empresa à qual pertencem, conforme suas permissões. ✅
- **Uma empresa nunca vê, acessa, modifica ou exclui dados de outra.** (Princípio nº 1, Seção 5.) ✅
- Venda por **assinatura em planos com limites** e período de teste: padrão observado nas referências de mercado. A definição dos planos pertence à parte SaaS e **ainda não foi decidida**. ❓

### Referências de mercado (apenas para entender o modelo)

A Camilla pediu que **Pipefy, Kommo e RD Station** sirvam de referência para compreender o modelo de negócio e a estrutura de uma plataforma multiempresa, **sem copiar funcionalidades ou interfaces**. ✅

As lições resumidas por Claude (conhecimento geral, sem conferência de planos e valores atuais; conferir quando chegarmos à parte SaaS):

| Referência | Lição |
|---|---|
| Pipefy | Flexibilidade na estrutura de fases do processo, formulários e regras automáticas. |
| Kommo | Canais de mensagem integrados ao cartão do cliente (um canal alimenta o CRM). |
| RD Station | Segmentação, ciclo de vida do lead e relatórios integrados para pequenas e médias empresas. |

Em comum: cada empresa é uma conta própria; usuários têm papéis; os dados pertencem à conta; venda por assinatura com limites e teste; existe uma área interna do fornecedor para administrar as contas.

## 1.5 Duas áreas do produto

✅ A Camilla concordou com a separação entre:

1. **Conta da empresa**: o ambiente de trabalho de cada empresa cliente (Módulos 1 a 14).
2. **Administração da plataforma (Orvya)**: área interna da Orvya para gerir empresas, planos, assinaturas e suporte (parte SaaS).

Exigência da Camilla: a administração da plataforma deve ter **limites claros de acesso aos dados privados das empresas**, e qualquer acesso excepcional precisa de **autorização e registro**. ✅

Detalhamento proposto por Claude (🟡, ainda não confirmado):
- Por padrão, a Orvya enxerga dados da conta (plano, situação da assinatura, volume de uso), **nunca o conteúdo** (clientes, conversas, propostas, documentos).
- Acesso excepcional: só com autorização da empresa, por tempo limitado, com registro que a própria empresa consegue consultar.

---

# 2. Identidade e separação dos projetos

## 2.1 Os três projetos

| | **ORVYA** | **ORBE** | **ÓRBITA** |
|---|---|---|---|
| **O que é** | Marca-mãe | Produto 1 | Produto 2 |
| **Descrição** | Ecossistema de produtos digitais independentes. Filosofia: tecnologia útil, experiência intuitiva e desenvolvimento inteligente. A ideia é começar com poucos produtos bem feitos e crescer aos poucos. | App de organização da vida pessoal (rotina, finanças, saúde, casa, estudos), nascido do "Meu Mundinho". Já tem autenticação, estrutura de dados e funcionalidades próprias. | Plataforma de gestão inteligente de clientes e negócios para pequenas empresas e empreendedores, evolução do "Cliente em Dia". |
| **Estado** | — | **Já desenvolvido e publicado** em `orbe.orvya.workers.dev`. Repositório: `camillacunhap/meu-mundinho`. | **Em planejamento.** Nenhum código novo. |
| **Público** | — | Pessoas (uso pessoal) | Pequenas empresas (uso profissional, multiempresa) |

## 2.2 Regras de independência

✅ Aprovadas pela Camilla:

- **ORBE e ÓRBITA são independentes**: não se mistura código, banco de dados ou funcionalidades entre eles.
- O ÓRBITA terá **repositório GitHub novo**, criado "quando chegar o momento adequado".
- O ÓRBITA terá **projeto Supabase próprio, novo e exclusivo**.
- O ÓRBITA terá **um Worker (Cloudflare) com nome próprio**. O Worker do ORBE nunca será alterado.
- **Não tocar no ORBE nem no site institucional da Orvya** sem pedido explícito.
- Preservar o funcionamento do **site institucional, do ORBE e dos serviços de e-mail da Orvya**.
- **Nenhuma alteração** em servidores DNS, nameservers ou configurações dos domínios da Orvya sem autorização prévia da Camilla.

## 2.3 Sobre o repositório antigo

✅ Decisão da Camilla: **não será usado** o repositório antigo `camillacunhap/cliente-em-dia` (branch `main`, privado). Não conectar, não alterar, não importar código dele.

- Do protótipo anterior (iniciado com Bolt.new e StackBlitz, com protótipo visual funcional) **mantém-se apenas o conhecimento**: conceito e proposta de valor, funcionalidades planejadas, identidade visual, e as experiências e aprendizados do protótipo.
- O ÓRBITA é desenvolvido **do zero**: arquitetura, interface, banco de dados e funcionalidades.
- ⚠️ A identidade visual do ÓRBITA tem **etapa própria** de definição (ainda não realizada).

## 2.4 Endereços e domínio

| Item | Situação |
|---|---|
| `orvya.com.br` | ⚠️ Marcado como **"a confirmar"** desde o início. Não deve ser usado até a Camilla validar. |
| Onde o domínio da Orvya está registrado | ❓ Ainda não informado. |
| Endereço durante a construção do ÓRBITA | ✅ Gratuito `workers.dev` (domínio próprio fica para depois). |
| DNS na Cloudflare | ✅ Aceito **desde que** nada seja alterado sem autorização prévia da Camilla. |

---

# 3. Visão do produto

## 3.1 As quatro camadas

🟡 Organização proposta por Claude para a visão aprovada (a visão em si foi aprovada como princípio do projeto):

1. **Plataforma (fundação multiempresa):** contas de empresa, ambientes isolados, usuários, papéis e permissões, planos, assinaturas e limites.
2. **Módulos de gestão:** clientes (CRM), funil e oportunidades, atendimento, orçamentos e propostas, agenda, tarefas, documentos e relatórios.
3. **Inteligência e automação:** regras automáticas e IA.
4. **Canais e integrações:** WhatsApp primeiro; depois e-mail, site, redes sociais, calendários, pagamentos.

## 3.2 Princípio: o canal é uma peça que se encaixa

✅ **Aprovado como princípio do projeto:** o ÓRBITA precisa funcionar **de ponta a ponta mesmo sem nenhum canal conectado**. Uma empresa deve conseguir contratar a plataforma e usar os módulos normalmente: cadastrar clientes manualmente, organizar oportunidades, criar propostas, gerenciar tarefas, agenda, documentos e relatórios.

O **WhatsApp é uma integração opcional, mas importante**, e a Camilla quer **começar por ele**, sem que o funcionamento do ÓRBITA dependa dele. ✅

🟡 Consequência proposta: o ÓRBITA recebe "mensagens" de forma genérica, e o WhatsApp é o primeiro adaptador. Isso também protege o projeto do maior risco externo (custos e regras da Meta).

## 3.3 Fluxo principal imaginado (com o WhatsApp como integração)

✅ Descrito pela Camilla:

1. Uma empresa contrata o ÓRBITA e possui seu ambiente.
2. Conecta seu WhatsApp à plataforma.
3. Quando um cliente envia mensagem para o número conectado, o ÓRBITA recebe a mensagem e **cria automaticamente um cadastro/card** se for um contato novo.
4. Se o número já está cadastrado, a nova conversa é **associada ao cadastro existente**, preservando o histórico.
5. A empresa vê contatos, conversas, atendimentos e oportunidades no próprio ambiente.
6. A partir do primeiro contato o sistema permite acompanhar o cliente, organizar o atendimento, criar oportunidades, enviar propostas e acompanhar negociações.
7. Outra empresa pode contratar e conectar o **próprio** WhatsApp, com ambiente, usuários, clientes e informações totalmente separados. (O mesmo número de cliente pode escrever para duas empresas e será **dois cadastros totalmente separados**, um em cada ambiente.)

🟡 Consequência de segurança apontada por Claude: o Princípio nº 1 se estende a mensagens, áudios, imagens e documentos recebidos, e o **roteamento da mensagem para a empresa certa** é um ponto crítico.

❓ Em aberto: o "card" criado na primeira mensagem é o cartão do contato, uma oportunidade na primeira coluna do funil, ou os dois? E quem decide o que acontece depois: a equipe ou o sistema automaticamente? (Pergunta feita e **não respondida diretamente**, ver Seção 9.)

## 3.4 Jornada de Referência nº 1 — Salão de festas (cliente "Ana")

🟡 Claude propôs guardar esta história como **Jornada de Referência nº 1**, para que cada módulo fechado seja conferido contra ela. A Camilla seguiu usando a história nas respostas seguintes, mas **não houve confirmação explícita da formalização**.

### Versão principal (contada pela Camilla)

1. A pessoa manda mensagem no WhatsApp do salão.
2. A **IA** pega o contato e salva no CRM.
3. A IA pergunta qual é a festa (casamento, debutante, aniversário...), a data e a quantidade de convidados.
4. Com essas respostas, a IA **atualiza automaticamente o CRM** e **cria um orçamento** para o cliente.
5. O atendente do salão recebe uma **mensagem no aplicativo com o orçamento**, lê, e precisa **clicar para autorizar/validar**. Só depois de aprovado o orçamento é enviado ao cliente.
6. O cliente não pode ficar sem resposta: o sistema gera **alertas quando o cliente está há muito tempo sem responder**.
7. O sistema deve **enviar conteúdo** ao cliente e **nutri-lo**.

### Variação: conflito de data (contada pela Camilla)

1. O cliente fala que quer a festa em **25 de janeiro**, mas já existe uma festa marcada nesse dia.
2. O funcionário recebe um **alerta**: há cliente querendo fechar uma festa, mas a data já está ocupada.
3. A IA já gera uma **mensagem automática de resposta** com alternativas (exemplo da Camilla: "temos horário de meio-dia, às 4 livre, ou então temos no outro dia; das 18h à meia-noite está indisponível").
4. O funcionário só clica para **editar ou enviar**.
5. Para isso é necessária **interligação com o Google Agenda**, para sempre consultar a agenda.

### O que a jornada ensina (análise de Claude, 🟡)

- **A pessoa e a festa são coisas diferentes.** Os detalhes da festa (tipo, data, convidados) devem ficar no **negócio/oportunidade**, não no cadastro da pessoa; uma mesma pessoa pode ter várias festas ao longo do tempo.
- **Os campos mudam conforme o tipo de empresa** (salão: tipo de festa, data, convidados; agência: serviço contratado, verba mensal). Cada empresa precisa configurar seus próprios campos.
- **Disponibilidade por período**, não só por dia (faixas de horário e duração de cada festa).
- **Agenda própria primeiro, Google Agenda depois**: o ÓRBITA precisa ter agenda interna completa; o Google entra como ligação para quem já usa.
- **Alerta com contexto**: o aviso traz o motivo ("data ocupada") e uma sugestão de resposta.
- **IA preenchendo o CRM**: mostrar o que foi preenchido pela IA e permitir correção; o que uma pessoa corrigiu manualmente não deve ser sobrescrito pela IA.
- O salão precisa ter configurada a **tabela de preços e pacotes** para a IA montar o orçamento (Configurações).

## 3.5 Como a IA deve se comportar

✅ Requisito dito pela Camilla (mensagem mais recente do histórico):
> A IA deve **responder coisas aos clientes sem passar por humano**. Porém, **orçamento e data, nesse caso, têm que passar por aprovação humana**.

✅ Já estabelecido antes: no exemplo do salão, o orçamento só sai após o clique de aprovação do atendente, e a resposta sobre conflito de data é editada/enviada pelo atendente.

⚠️ **Isto refina (e em parte contradiz) a regra geral "IA com aprovação humana antes de mensagens externas"**, que constava como funcionalidade planejada desde o início e como regra geral da especificação. Os limites entre o que a IA responde sozinha e o que exige aprovação **ainda não foram definidos** (ver Seção 9.3, item CONF-01).

🟡 Padrão proposto por Claude: "a IA propõe e o humano decide" nos pontos críticos.

## 3.6 Configuração por tipo de empresa

✅ Dito pela Camilla: o ÓRBITA será **configurado para cada cliente**, depois de uma **reunião** com ele. Exemplo dela: um cliente com salão de beleza com 4 cabeleireiras terá **4 agendas** (4 vagas às 14h, por exemplo); isso "vai depender muito do tipo de empresa".

🟡 Consequências levantadas por Claude:
- **Agenda por recurso**: um recurso pode ser uma pessoa, um espaço ou uma turma, cada um com agenda, horários, duração do serviço e capacidade.
- **Módulos ligáveis por empresa**: cada empresa liga só o que usa (ligado também aos planos SaaS).
- **Configurações (Módulo 14) é peça central**: campos, etapas do funil, agendas, tabelas de preços, regras de reserva e de "quando vira cliente", por empresa.
- **Modelos prontos por segmento** (salão de festas, salão de beleza, clínica...) poupariam começar do zero a cada reunião (ver Ideias Futuras).
- Como a Camilla pretende configurar o ambiente do cliente, isso deve seguir o princípio de acesso autorizado: por exemplo, um papel de **"consultor"** concedido pelo cliente por tempo limitado, com registro.
- ❓ Quem configura no dia a dia após a reunião inicial? (A: só a Camilla; B: o cliente sozinho; C: misto. Claude inclina-se para C.) **Pergunta feita, ainda sem resposta.**

## 3.7 Experiência: computador e celular

✅ Requisito da Camilla: experiência **realmente completa tanto no computador quanto no celular**, não um desktop adaptado. Mobile pensado desde o início.

🟡 Diretrizes apresentadas por Claude junto da decisão de interface (aceitas junto com a Decisão 4, sem detalhamento individual; a confirmar no design):

| Elemento | Celular | Computador |
|---|---|---|
| Navegação | Barra inferior | Menu lateral |
| Listas | Cartões | Tabelas com filtros |
| Detalhes | Tela cheia | Painel lateral |
| Funil | Colunas deslizáveis | Quadro completo |
| Toque | Botões grandes, teclados corretos por campo, ações principais ao alcance de uma mão | — |

- Uso com uma mão e ações rápidas no celular (ligar, responder, registrar um retorno).
- Desenhar começando pelo celular e testar em aparelho real.

---

# 4. Arquitetura e decisões técnicas

## 4.1 Mapa de decisões

| # | Decisão | Situação |
|---|---|---|
| 1 | Tipo de aplicativo | ✅ Aprovada |
| 2 | Segurança e isolamento entre empresas | ✅ Aprovada (registrada como fechada) |
| 3 | Banco de dados e login | ✅ Aprovada |
| 4 | Tecnologia da interface | ✅ Aprovada |
| 5 | Hospedagem | ✅ Aprovada (domínio próprio pendente) |
| 6 | Escopo da primeira versão (MVP) | ⏸ **Adiado**: primeiro a especificação funcional completa |
| 7 | Estrutura de pastas e organização do novo repositório | ❓ Não discutida |
| 8 | IA e automações (tecnologia, custos e alternativas gratuitas) | ❓ Não discutida |

## 4.2 Decisão 1 — Tipo de aplicativo ✅

**Aprovado: aplicativo web responsivo, instalável no celular (PWA).**

- Web responsivo: um sistema único que funciona no computador e no celular pelo navegador; uma só base de código.
- PWA: opção de "instalar" na tela inicial do celular, com ícone, tela cheia e alertas.
- **Alternativa descartada:** app nativo (Android/iOS) exigiria base de código separada, contas de desenvolvedor pagas e aprendizado maior. Se o produto crescer e precisar de recursos que o PWA não oferece, dá para evoluir depois.

## 4.3 Decisão 2 — Segurança e isolamento ✅

### Modelo escolhido
**Tabelas compartilhadas com identificação da empresa (`empresa_id` em cada linha) + Row Level Security (RLS) no PostgreSQL + tabela de membros com papéis.**

Alternativas apresentadas:

| Modelo | Por que não |
|---|---|
| Um banco por empresa | Caro, trabalhoso, inviável no plano gratuito |
| Um conjunto de tabelas por empresa no mesmo banco | Atualizar o sistema vira repetir tudo N vezes |

### Como funciona (resumo)
- Cada pessoa tem uma conta de login (Supabase Auth).
- Uma **tabela de membros** liga pessoas a empresas, com um **papel**.
- Toda tabela de dados de negócio tem a coluna `empresa_id`.
- Em cada tabela há regra no banco: só mostra linhas cujo `empresa_id` esteja entre as empresas das quais o usuário é membro.
- Quem tenta acessar dado de outra empresa recebe resposta como se o dado **não existisse**.

### Funcionários e papéis
- ✅ Cada funcionário tem a **própria conta** (sem login compartilhado, para saber quem fez o quê).
- 🟡 Uma pessoa pode pertencer a **mais de uma empresa** (ex.: contador ou consultor); a tabela de membros permite isso.
- 🟡 Papéis de exemplo: proprietário, administrador, membro (apenas exemplos; definição final no Módulo 10).
- ✅ **No início, todos os funcionários veem todos os dados da própria empresa**, respeitando papéis e permissões. 🟡 A estrutura nasce preparada para restringir depois (por exemplo, vendedor ver só os seus clientes).

### Documentos e arquivos (Supabase Storage)
- Espaço **privado**, organizado em pastas com o `empresa_id`, com o mesmo tipo de regra do banco. Links **temporários**, nunca públicos.

### "Regras de ouro" apresentadas na decisão
1. Toda tabela nasce com RLS ligada; sem regra definida, ninguém acessa nada.
2. Duas chaves no Supabase: a chave pública (`anon`) pode ficar no app porque o RLS a limita; a chave de serviço (`service_role`) **ignora todas as regras** e **jamais** vai ao navegador nem ao GitHub. Quem administra o projeto também tem uma chave assim, guardada com muito cuidado.
3. Testar o isolamento de verdade: duas empresas de teste, uma não enxerga a outra.
4. Pensar em **LGPD** desde o início: dados de clientes das empresas são pessoais; o sistema precisará permitir **exportar e apagar** dados de uma pessoa. (Claude não é advogada; confirmar detalhes legais com especialista.)

### Contrato de isolamento 🟡
Lista de ataques que o sistema precisa resistir, verificados com testes reais entre duas empresas de teste, **automáticos e executados a cada mudança no banco**:
1. Trocar o ID de cliente/proposta/documento na URL por um de outra empresa.
2. Alterar a requisição para gravar dados em nome de outra empresa (o banco deve recusar até a criação).
3. Tentar editar ou excluir registros alheios.
4. Acessar arquivos de outra empresa pelo caminho no Storage.
5. Ver dados alheios por relatórios, totais, buscas, notificações em tempo real ou mensagens de erro.
6. Usar um convite de uma empresa para entrar em outra.

Nota de honestidade registrada por Claude: nenhum sistema promete "zero falhas"; o objetivo é tornar o erro difícil, detectável e testado.

## 4.4 Decisão 3 — Banco de dados e login ✅

**Aprovado:** Supabase em projeto **novo e exclusivo do ÓRBITA**: PostgreSQL (banco) + Supabase Auth (login).

Justificativas apresentadas:
- Dados que se relacionam (cliente → oportunidades → propostas) pedem banco relacional.
- PostgreSQL é código aberto (dá para sair do Supabase sem ficar presa a fornecedor).
- O RLS, base do Princípio nº 1, faz parte do PostgreSQL.

Alternativas descartadas: **Firebase** (NoSQL, sem equivalente direto a RLS, prende ao fornecedor); **banco em servidor próprio** (backup, atualizações e manutenção por conta da Camilla, arriscado para quem está aprendendo); **juntar serviços separados** (mais peças e pontos de falha).

### Login e autenticação — aprovado pela Camilla ✅
- Cadastro e login por **e-mail e senha**.
- **Confirmação de e-mail**.
- **Convites individuais** para funcionários.
- **Recuperação segura de senha**.
- **Estrutura preparada para login com Google** (o login em si pode vir depois).
- **Autenticação em duas etapas (TOTP)**, "especialmente para proprietários e administradores".

⚠️ Claude havia proposto 2FA **obrigatória** para proprietários e administradores; a Camilla escreveu "especialmente". Confirmar se é obrigatória (CONF-05).

🟡 Fluxo proposto por Claude: quem cria a conta cria a empresa e vira proprietário; funcionários entram por convite por e-mail já com papel definido.

### Recuperação de acesso do proprietário
✅ **Requisito da Camilla:** uma empresa **nunca** pode ficar permanentemente sem acesso ao próprio ambiente.

🟡 Ideias iniciais de Claude (não decididas; precisam de verificação do que o Supabase já oferece e do que será construído):
- Proteção do último proprietário: não permitir remover, rebaixar ou excluir o único proprietário sem transferir a posse antes.
- Incentivar pelo menos dois administradores por empresa.
- Códigos de recuperação do 2FA gerados ao ativar o TOTP.
- Recuperação assistida pela Orvya como último recurso, com verificação de identidade e registro de auditoria.

### Backup
✅ **Requisito da Camilla:** estratégia de backup **desde o desenvolvimento**, mesmo que inicialmente com exportações manuais gratuitas.

🟡 Ideias iniciais de Claude:
- Estrutura do banco guardada como código no GitHub, para poder ser recriada.
- Exportações manuais periódicas de dados e arquivos, guardadas **fora do Supabase e protegidas** (contêm dados de todas as empresas; **nunca vão para o GitHub**).
- Teste de restauração de vez em quando.

### Plano gratuito do Supabase e produção
✅ A Camilla entendeu que o plano gratuito basta para **desenvolvimento**, e **não quer colocar empresas reais em produção** sem antes avaliar **custos, backups, disponibilidade e segurança**.

Informações levantadas por Claude (⚠️ reconferir no painel antes de depender delas):
- Só projetos do plano gratuito são pausados por inatividade (cerca de uma semana com pouca atividade no banco); há e-mail de aviso cerca de uma semana antes. Planos pagos não são pausados por isso.
- ⚠️ **Não confirmados:** limites de espaço do plano gratuito e funcionamento de backups nele.
- ⚠️ A documentação mostra prazos diferentes para restaurar projeto pausado (90 dias em algumas páginas, 1 ano em outras).
- Verificar se existe **região do Supabase no Brasil** na hora de criar o projeto (impacta desempenho).

## 4.5 Decisão 4 — Tecnologia da interface ✅

**Aprovado:**
- **React + TypeScript + Vite** como base da aplicação.
- **Tailwind CSS + shadcn/ui** com **design system próprio do ÓRBITA**.
- **Limpeza dos dados privados locais ao sair da conta** (PWA).

Justificativas (Claude):
- O ÓRBITA é um app logado; a segurança fica no banco (RLS), então basta um app estático que conversa com o Supabase, o que custa zero para hospedar.
- TypeScript detecta erros antes de rodar; podem-se gerar os tipos direto do banco.
- Vite é rápido, simples e tem suporte a PWA.
- React tem mais material de estudo, inclusive em português.
- Ponto fraco reconhecido: muitas decisões em aberto e primeira carga pesada; mitigação: dividir o código em partes carregadas sob demanda (importante em Android simples).

Alternativas descartadas (Claude): **Next.js** (mais complexo, mais pontos de vazamento, SEO irrelevante em app logado), **Vue/Nuxt**, **SvelteKit**, **Angular** (ecossistema menor ou curva alta). Para o visual: **Material UI / Ant Design / Chakra** (visual reconhecível, mais difícil de fugir do genérico, mais pesadas).

### Requisitos adicionais da Camilla ✅
1. Acessibilidade e contraste adequado.
2. Interface consistente e responsiva.
3. Experiência mobile pensada desde o início.
4. Tratamento seguro de **sessões expiradas** e **troca de usuários no mesmo dispositivo**.
5. Limpeza de dados privados, formulários temporários e caches ao encerrar a sessão.
6. **Nenhum dado confidencial** disponível offline ou em cache compartilhado sem estratégia de segurança previamente definida.
7. **Design system documentado** (no próprio repositório), para manter consistência conforme o produto cresce.

🟡 Peças a introduzir só quando necessárias (para não sobrecarregar): navegação entre telas, busca e cache de dados, formulários e validação, gráficos, arrastar e soltar do funil.

## 4.6 Decisão 5 — Hospedagem ✅

**Aprovado: Cloudflare Workers com Static Assets.**

A favor (pesquisa de Claude; ⚠️ valores a reconferir na hora de configurar):
- A Cloudflare recomenda Workers Static Assets para projetos novos.
- Arquivos estáticos: requisições gratuitas e ilimitadas. Plano gratuito de Workers: limite diário de 100.000 requisições a scripts e 10 ms de CPU por requisição (relevante só para código de servidor).
- Até 20.000 arquivos por versão, de até 25 MiB cada, no plano gratuito.
- Modo para aplicativos de página única (rotas do React devolvem `index.html`).
- Arquivo `_headers` para cabeçalhos de segurança (CSP etc.) e cache do arquivo do PWA; limite de 100 regras.
- Deploy automático a partir do GitHub; no plano gratuito de Workers Builds: 3.000 minutos de build por mês, um build por vez.
- Crescimento: plano pago de Workers a partir de US$ 5/mês, arquivos estáticos continuam gratuitos.

Contras assumidos: domínio personalizado exige DNS da zona na Cloudflare (trocar nameservers); painel mais técnico; arquivo de configuração `wrangler` (a ser explicado).

Alternativas descartadas:
- **Cloudflare Pages:** maduro e gratuito, mas a orientação da Cloudflare é começar projetos novos em Workers.
- **Vercel:** plano gratuito (Hobby) é restrito a uso pessoal/não comercial; o ÓRBITA é comercial; há risco de pausa por limites. (Preço do plano Pro não confirmado.)

Desempenho: Claude **não encontrou comparação confiável** entre as três; nenhuma vantagem de desempenho foi afirmada.

### Condições aprovadas pela Camilla ✅
- DNS pode ficar na Cloudflare, **sem nenhuma alteração** em DNS/nameservers/domínios da Orvya sem autorização prévia.
- Usar `workers.dev` na construção; domínio próprio depois.
- Preservar site institucional, ORBE e e-mail.

🟡 Proposta de Claude para quando chegar a hora do DNS: primeira etapa é um **inventário de todos os registros atuais** (site, e-mail e o que mais existir), com conferência de que todos serão preservados (esquecer registros de e-mail é o erro mais comum na troca).

### Cuidados válidos para qualquer hospedagem (🟡, apresentados por Claude)
- Variáveis do Vite com prefixo `VITE_` vão para o navegador e ficam visíveis; **só a chave pública (`anon`)** pode ficar nelas. A `service_role` nunca entra no app.
- Cabeçalhos de segurança (`_headers`) entram na configuração **inicial**.

## 4.7 Correção importante: código de servidor será necessário

⚠️ Em algum momento Claude afirmou que não haveria código próprio rodando no servidor. **Isso foi corrigido:** integrações (WhatsApp, pagamentos, e-mail, IA) exigem **código no servidor** (receber mensagens da Meta, enviar respostas, guardar segredos).

- O Cloudflare Workers pode fazer isso, mas o plano gratuito limita (100.000 requisições/dia e 10 ms de CPU por requisição) e o volume de várias empresas pode ultrapassar.
- **O Supabase também precisa ser avaliado como alternativa** para esse código. ❓ Decisão pendente.
- Segredos de conexão de cada empresa com o WhatsApp ficam no servidor, nunca no navegador. 🟡

## 4.8 O que ainda não existe

Nada foi criado: sem repositório novo, sem projeto Supabase, sem Worker, sem tabelas, sem código. Quando algum for criado, a regra de trabalho é identificar repositório, branch e arquivos antes de mexer.

---

# 5. Regras gerais do projeto

## 5.1 Princípio nº 1 — Isolamento absoluto entre empresas ✅

> Uma empresa **NUNCA** poderá visualizar, acessar, modificar ou excluir qualquer informação pertencente a outra empresa.

- Vale para **todos** os dados, arquivos, documentos, atendimentos, clientes, funcionários, relatórios e demais informações.
- Cada empresa tem seu ambiente privado.
- Nenhum funcionário acessa dados de outra empresa alterando URLs, IDs ou requisições.
- Garantido pelo **banco de dados** (políticas RLS) e pelas **permissões do Storage**, com **testes reais** entre empresas diferentes.
- **Não é funcionalidade opcional nem configuração que o cliente possa desativar:** é princípio estrutural e permanente.
- Estende-se a mensagens e anexos recebidos por canais (🟡 consequência apontada por Claude).

## 5.2 Regras de trabalho com Claude ✅

1. Trabalhar em **etapas**, explicando o que faz e por quê, **sem pressupor conhecimento técnico avançado**. A Camilla quer **aprender** durante o desenvolvimento.
2. **Pedir validação antes de decisões importantes** ou alterações de risco; apresentar alternativas, vantagens e desvantagens e recomendar.
3. **Priorizar soluções gratuitas e seguras**; nenhum serviço pago sem explicar custo e alternativas antes.
4. **Sempre identificar repositório, branch e arquivos antes de mexer**; só considerar algo concluído depois de verificar.
5. **Não tocar no ORBE nem no site institucional** a menos que a Camilla peça.
6. **Não começar a programar, nem criar projetos, bancos ou tabelas**, até a Camilla autorizar.
7. **Conversa guiada**: um tema por vez, uma pergunta por vez; antes de fechar qualquer funcionalidade, a Camilla explica como imaginou e valida. Um item só entra na especificação quando ela disser "fechado".
8. Informações externas (limites, preços, regras de terceiros) mudam: devem ser conferidas na hora de usar.

## 5.3 Regras gerais da especificação

🟡 Proposta de Claude (a Camilla aprovou a estrutura da especificação; a lista abaixo está sujeita a ajuste, em especial a regra de IA):

| Código | Regra | Observação |
|---|---|---|
| RG-01 | Isolamento entre empresas (Princípio nº 1) | ✅ |
| RG-02 | Mobile desde o início | ✅ (requisito da Camilla) |
| RG-03 | Acessibilidade e contraste | ✅ (requisito da Camilla) |
| RG-04 | Português do Brasil | ✅ (idioma de trabalho) |
| RG-05 | IA com aprovação humana antes de mensagens externas | ⚠️ **Em revisão**, ver CONF-01 |
| RG-06 | Limpeza de dados da sessão (logout, troca de usuário, sessão expirada) | ✅ |
| RG-07 | Nada confidencial offline sem estratégia definida | ✅ |
| RG-08 | Gratuito primeiro | ✅ |
| RG-09 | Todo item da especificação tem código e nada é apagado; o que não é prioridade vai para "Ideias futuras" | ✅ |
| RG-10 | O ÓRBITA funciona sem canal conectado; canais são integrações opcionais | ✅ |
| RG-11 | Acesso da administração Orvya ao conteúdo das empresas só com autorização, tempo limitado e registro | ✅ (requisito); detalhes 🟡 |
| RG-12 | Pagamentos exigirão provedor externo; **nunca guardar dados de cartão por conta própria** | 🟡 |

## 5.4 Regras de produto já ditas pela Camilla

- **CRM-RN-01 (rascunho):** quando o **primeiro pagamento** ligado a uma pessoa é registrado, ela deixa de ser lead e passa a ser cliente. A mudança fica no histórico (quem registrou, quando, qual pagamento). Nada se perde. ✅ *(regra dita pela Camilla; ainda não "fechada" formalmente; configurabilidade por empresa é 🟡)*
- **Quando a IA pode agir sozinha e quando não:** ver Seção 3.5. ✅ requisito / ❓ limites.
- **Alerta de cliente sem resposta** e **nutrição do cliente**: ✅ desejados; detalhes no Módulo 7.
- **Alerta de dois orçamentos disputando a mesma data:** ✅ estava na lista original da Camilla (segundo Claude); detalhes nos Módulos 2, 4 e 5.

---

# 6. Módulos planejados

## 6.1 Lista dos 14 módulos ✅ (ordem aprovada)

| Nº | Módulo | Prefixo de código |
|---|---|---|
| 1 | CRM e gestão de clientes | CRM |
| 2 | Funil comercial e oportunidades | FUN |
| 3 | Central de atendimento multicanal | ATD |
| 4 | Orçamentos e propostas | ORC |
| 5 | Agenda e gestão operacional | AGE |
| 6 | Tarefas e pendências | TAR |
| 7 | Automações | AUT |
| 8 | Inteligência artificial | IA |
| 9 | Documentos e arquivos | DOC |
| 10 | Equipes, usuários e permissões | USR |
| 11 | Painéis, relatórios e indicadores | REL |
| 12 | Integrações externas | INT |
| 13 | Notificações e alertas | NOT |
| 14 | Configurações e personalização de cada empresa | CFG |
| — | **Gestão comercial do ÓRBITA como SaaS** (planos, assinaturas, limites, pagamentos, cancelamentos, contas das empresas) | SAAS |

✅ O SaaS é uma **parte reservada ao final da especificação**. ❓ Decidir depois se vira o **Módulo 15** ou uma **área de administração da plataforma**.

Funcionalidades originalmente planejadas (do contexto inicial): CRM, funil de vendas, propostas, atendimento, IA com aprovação humana, automações, agenda, indicadores. Todas são **planejamento, não entrega**: nenhuma existe no ÓRBITA novo.

## 6.2 Ordem e consolidação

✅ Seguir a ordem de 1 a 14. **Permissões (10) e configurações (14) afetam todos os módulos:** em cada módulo anotam-se **permissões provisórias**, consolidadas no Módulo 10.

✅ A **prioridade** (MVP, fase 2, futuro) só será definida quando os 14 módulos estiverem especificados. Depois: dividir em fases e separar o que fica para versões futuras. Nenhuma funcionalidade planejada será descartada só por não entrar no MVP.

## 6.3 Modelo de documentação de cada módulo ✅

Cada módulo será documentado com os itens abaixo (versão final, com os acréscimos da Camilla):

1. Objetivo e quem usa.
2. Relação com os demais módulos (o que recebe, o que disponibiliza, dependências).
3. Telas.
4. Estados da tela: vazio, carregando, erro, confirmação e sucesso.
5. Campos e informações.
6. Ações do usuário.
7. Fluxos, passo a passo.
8. Regras de negócio.
9. Busca, filtros, ordenação e exportação.
10. Situações excepcionais e tratamento de erros.
11. Permissões (provisórias).
12. Histórico e rastreabilidade: quem fez, quando e o que mudou.
13. Automações.
14. Integrações.
15. Notificações e alertas.
16. Desktop e celular.
17. Acessibilidade e consistência.
18. Privacidade e LGPD.
19. Limites por plano (o que pode ser limitado conforme o plano: número de usuários, espaço de arquivos, uso de IA...).
20. Ideias futuras e dúvidas em aberto.

Cada item recebe um **código** (ex.: `CRM-03` para funcionalidade, `CRM-RN-02` para regra de negócio). Os módulos se verificam contra a **Jornada de Referência nº 1** (🟡). Uma segunda jornada (agência com várias pessoas por empresa) é proposta para depois.

## 6.4 Mapa de dependências (🟡 análise de Claude a partir da Jornada nº 1)

| Funcionalidade | Depende de |
|---|---|
| Salvar contato vindo do WhatsApp | CRM (1), Atendimento (3), Integração WhatsApp (12) |
| Festa/negócio ligada ao cliente | CRM (1), Funil (2) |
| IA perguntar e preencher | IA (8), CRM (1), Atendimento (3) |
| Orçamento gerado pela IA | Orçamentos (4), tabela de preços e pacotes em Configurações (14), IA (8) |
| Aprovação do orçamento pelo atendente | Permissões (10), Notificações (13) |
| Checagem de data livre / conflito | Agenda (5), Configurações (14) (faixas e duração), Google Agenda (12) |
| Primeiro pagamento vira cliente | Registro de pagamento (Orçamentos/Funil), CRM (1) |
| Alerta de cliente sem resposta | Automações (7), Notificações (13), Atendimento (3) |
| Nutrição por conteúdo | Automações (7), Integração WhatsApp (12), consentimento e modelos de mensagem aprovados |
| Planos e limites | SAAS, Permissões (10), todos os módulos |

---

# 7. Especificações funcionais (módulo a módulo)

> **Situação geral:** apenas o Módulo 1 foi iniciado (e ainda não está fechado). Os demais têm apenas o que apareceu nas conversas. Onde não houve discussão, está escrito "ainda não detalhado".

## Módulo 1 — CRM e gestão de clientes (EM ANDAMENTO, não fechado)

### 1.1 Modelo de cadastro (híbrido e flexível)

✅ **Preferência inicial da Camilla** (ainda sem fechar a estrutura técnica):

- **CRM-01:** o sistema permite cadastrar **pessoas físicas**.
- **CRM-02:** o sistema permite cadastrar **empresas**.
- **CRM-03:** uma empresa pode ter **várias pessoas vinculadas** (responsáveis, funcionários, compradores, outros contatos).
- **CRM-04:** uma pessoa pode existir **individualmente**, sem vínculo com empresa.
- **CRM-05:** os cadastros representam **leads, clientes ou outros estados de relacionamento**, **sem segundo cadastro** quando o lead vira cliente.
- **CRM-06:** a evolução de lead para cliente **preserva todo o histórico, interações e informações**.
- **CRM-07:** **evitar duplicidade** de cadastros.
- **CRM-08:** relacionamentos entre pessoas e empresas **sem complicar a experiência** de quem trabalha sozinho ou tem negócio pequeno (campos de empresa e vínculo opcionais e discretos).
- **CRM-09:** o modelo deve servir tanto a um salão que atende pessoas quanto a uma agência que atende empresas com vários contatos.

Comparação feita por Claude (🟡): A) cadastro único (pessoa/empresa + status); B) dois cadastros, leads e clientes (risco de duplicar); C) empresa + pessoas. A proposta da Camilla equivale a um **caminho misto** de A com vínculos de C. Claude considerou "boa" e comum em CRMs consolidados.

### 1.2 Entrada de contatos

- **CRM-10 ✅:** quando chega mensagem de um número novo por canal conectado, o sistema **cria o cadastro automaticamente**; se o número já existe, a conversa é **associada ao cadastro existente**.
- **CRM-11 ✅ (Jornada nº 1):** a IA salva o contato no CRM e **atualiza automaticamente** os campos a partir das respostas do cliente.
- **CRM-12 🟡:** o sistema mostra o que foi preenchido pela IA e permite correção; o que uma pessoa corrigiu à mão não é sobrescrito pela IA.
- **CRM-13 🟡:** o mesmo número em formatos diferentes deve ser reconhecido como o mesmo contato.
- ❓ Outras formas de entrada (digitação, importação de planilha, formulário) ainda não discutidas.

### 1.3 Situação do cadastro (lead, cliente...)

- **CRM-RN-01 ✅ (rascunho):** primeiro pagamento registrado → lead passa a cliente (ver Seção 5.4).
- Na primeira versão, 🟡 o pagamento seria registrado **manualmente** pelo atendente no negócio (ex.: "sinal de R$ 1.000, via Pix"); integração com meios de pagamento seria passo futuro.
- Se a Ana fizer segunda festa: nada muda (já é cliente); a segunda festa é um **novo negócio** ligado a ela. 🟡
- **Outras situações** além de lead e cliente (ex.: inativo): ❓ lista não definida.
- ❓ **Estorno/cancelamento de pagamento:** a pessoa volta a lead, continua cliente, ou o sistema só avisa a equipe?
- 🟡 **Regra configurável por empresa:** clínica poderia considerar cliente quem fez a primeira consulta; agência, quem assinou contrato. "Primeiro pagamento" seria o padrão. A Camilla disse que configurará cada cliente em reunião, mas **não confirmou** essa configurabilidade especificamente.

### 1.4 Situação das pessoas vinculadas a uma empresa (PENDENTE)

❓ Pergunta aberta, ainda sem resposta. Exemplo: a "Padaria Sabor" (empresa) vira cliente da agência; o que acontece com o João (dono) e a Carla (compras)?

| Opção | Como funciona | Prós | Contras |
|---|---|---|---|
| A | Cada um com a própria situação | Mais flexível | Infla contagens ("clientes ativos") e gera alertas desnecessários |
| B | Situação só na empresa; pessoas são "contatos" sem situação própria | Mais limpo para relatórios | Carla não pode ser lead de outra coisa por conta própria |
| C | Pessoas vinculadas começam como "contato" (fora das contagens e alertas de lead/cliente) e podem receber situação própria | Meio-termo | — |

Claude inclina-se para a **C**, mas a Camilla ainda não decidiu. A pergunta só pesa para empresas com várias pessoas (agência); não afeta quem trabalha com pessoas sozinhas (salão).

### 1.5 Situações a prever (lista de Claude, 🟡; nenhuma decidida)

1. Qual a situação de cada pessoa de uma empresa-cliente (ver 1.4).
2. **Duplicidade**: mesma pessoa cadastrada duas vezes (telefone com formatos diferentes, e-mail repetido) e como **juntar dois cadastros** sem perder histórico.
3. **Quem é o "cliente" numa venda para empresa**: quem recebe a proposta, quem paga, quem decide (afeta "faturamento por cliente").
4. **Pessoa que troca de empresa**: o vínculo antigo termina, o histórico permanece.
5. **Mesma pessoa em dois papéis** (cliente pessoal e contato de empresa): em qual histórico aparece cada interação.
6. **Arquivar ou excluir**: apagar uma empresa não apaga as pessoas; pedidos de exclusão por LGPD precisam de regra própria.
7. **Importação de planilhas** que misturam pessoas e empresas.
8. **Simplicidade** para quem trabalha sozinho.
9. **Quando o lead vira cliente** (manual/automático): parcialmente respondido por CRM-RN-01; depende do funil (Módulo 2).

### 1.5.1 Onde ficam os detalhes da festa

🟡 Os detalhes do negócio (tipo de festa, data, convidados) ficam na **oportunidade**, não no cadastro da pessoa (ver Seção 3.4).

### 1.6 Perguntas-guia do Módulo 1 ainda sem resposta ❓

- Informações indispensáveis ao cadastrar.
- Campos personalizados por empresa (a Camilla indicou que cada cliente será configurado; detalhes pendentes).
- O que aparece na linha do tempo (histórico) do cliente.
- Tratamento de duplicados (regra concreta).
- Segmentação: etiquetas, listas, filtros salvos.
- Responsável pelo cliente e se pode mudar.
- LGPD: consentimento, exportação e exclusão a pedido.
- O que a pessoa precisa fazer em segundos no celular (ligar, anotar, registrar retorno).

### 1.7 Itens do modelo ainda não preenchidos neste módulo

Telas, estados de tela, ações, fluxos, busca/filtros/exportação, exceções, permissões, histórico, automações, notificações, desktop/celular, acessibilidade, privacidade, limites por plano: **ainda não detalhados**. Permissões provisórias: tudo visível a todos os funcionários da própria empresa (✅ decisão inicial, Decisão 2).

---

## Módulo 2 — Funil comercial e oportunidades (NÃO INICIADO)

O que já apareceu:
- 🟡 Oportunidade = possível venda ligada a um contato, com **valor** e **etapa** no funil. A festa do salão é uma oportunidade.
- 🟡 Etapas do funil **configuráveis** por empresa (Pipefy como lição de flexibilidade).
- ❓ A oportunidade é criada automaticamente, manualmente ou sugerida pela IA?
- ❓ O "card" criado na primeira mensagem é contato, oportunidade ou ambos? (ver Seção 3.3)
- 🟡 O **registro de pagamento** fica no negócio.
- ✅ Alerta quando dois orçamentos disputam a mesma data (da lista original).
- ✅ Alerta de cliente há muito tempo sem responder.
- ❓ Quando a data fica reservada para os outros (ver Módulo 5).
- Funil no celular: 🟡 colunas deslizáveis; no desktop, quadro completo.
- Todo o restante: **ainda não detalhado.**

## Módulo 3 — Central de atendimento multicanal (NÃO INICIADO)

O que já apareceu:
- 🟡 **Canal** genérico: o sistema recebe "mensagens" independentemente do canal; WhatsApp é o primeiro.
- 🟡 **Conversa** = fio contínuo com um contato num canal; **Atendimento** = episódio com começo e fim, responsável e situação; uma conversa pode ter vários atendimentos ao longo do tempo.
- 🟡 Vários atendentes pelo mesmo número ao mesmo tempo.
- ❓ Uma empresa pode ter vários números? Outros canais no futuro (site, e-mail, Instagram)?
- ❓ Quando um atendimento abre e fecha; como distribuir conversas novas; como transferir entre pessoas (responsável, equipe e fila).
- ❓ O que guardar de mensagens, por quanto tempo e quem pode ver.
- ✅ Funcionários atendem dentro do ÓRBITA; IA participa conforme Seção 3.5.
- Todo o restante: **ainda não detalhado.**

## Módulo 4 — Orçamentos e propostas (NÃO INICIADO)

O que já apareceu:
- ✅ A IA cria o orçamento a partir das respostas do cliente; o atendente recebe aviso no aplicativo, lê e **clica para aprovar**; só então é enviado ao cliente.
- ✅ Orçamento **sempre exige aprovação humana** (reforçado pela Camilla na mensagem mais recente).
- 🟡 Pré-requisito: o salão configura **tabela de preços e pacotes** (Módulo 14).
- 🟡 Situações sugeridas: rascunho, enviada, aprovada, recusada, vencida.
- 🟡 Proposta ligada a uma oportunidade; no caso de empresa, a proposta vai para a empresa com um contato principal.
- 🟡 Registro de pagamento (manual na primeira versão).
- ❓ Quem pode aprovar orçamentos (Módulo 10).
- ❓ O salão de beleza talvez nunca use orçamentos (módulo ligável por empresa).
- Todo o restante: **ainda não detalhado.**

## Módulo 5 — Agenda e gestão operacional (NÃO INICIADO)

O que já apareceu:
- ✅ **Agenda interna completa**, que funciona sozinha (pelo princípio de funcionar sem integrações). 🟡
- ✅ **Interligação com o Google Agenda** desejada pela Camilla, para consultar a agenda. 🟡 Cada empresa conecta o seu próprio Google; a permissão de acesso é protegida como dado privado. Exigências do Google a verificar. ⚠️
- ✅ Detecção de **conflito de data** com alerta ao atendente e resposta sugerida (Jornada nº 1, variação).
- ✅ **Agenda por recurso** (exemplos da Camilla: 4 cabeleireiras = 4 agendas; vagas simultâneas às 14h). 🟡 Recurso pode ser pessoa, espaço ou turma, com horários, duração de cada serviço e capacidade.
- 🟡 Disponibilidade por **faixas de horário** (ex.: 12h às 16h livre; 18h à meia-noite indisponível), definidas nas configurações da empresa.
- ❓ **Quando a data fica reservada**: só com sinal pago; já ao aceitar o orçamento; ou reserva temporária (ex.: 48 h) que vira definitiva com o pagamento. A Camilla respondeu que **depende do tipo de empresa** e que será **configurado por cliente** em reunião. Falta confirmar que a regra será uma **configuração da empresa** e qual o padrão. (CONF-04)
- ❓ Perguntas de Claude anotadas para este módulo: o salão tem um espaço ou mais de um? Há tempo de montagem e limpeza entre festas? Dois eventos no mesmo dia em períodos diferentes? Quem pode alterar a agenda?
- Todo o restante: **ainda não detalhado.**

## Módulo 6 — Tarefas e pendências (NÃO INICIADO)

Citado na lista de módulos e no glossário compartilhado (Tarefa). **Nada foi detalhado.**

## Módulo 7 — Automações (NÃO INICIADO)

O que já apareceu:
- ✅ **Alertas de cliente sem resposta** há muito tempo.
- ✅ **Nutrição**: enviar conteúdo ao cliente para manter o relacionamento.
- 🟡 Regras do tipo "quando acontecer X, faça Y".
- ⚠️ No WhatsApp oficial, depois de 24 horas sem mensagem do cliente só é possível enviar **modelos de mensagem pré-aprovados**, e só a quem aceitou receber. Isso molda a nutrição e o acompanhamento de propostas (ver Módulo 12).
- ❓ A nutrição cabe em Automações ou pede uma área própria ("Relacionamento e campanhas")?
- ❓ Definição de "muito tempo sem responder" e de quem é alertado.
- Todo o restante: **ainda não detalhado.**

## Módulo 8 — Inteligência artificial (NÃO INICIADO)

O que já apareceu:
- ✅ A IA conversa com o cliente: pergunta tipo de festa, data e convidados; salva contato; atualiza o CRM; cria o orçamento; sugere resposta em caso de conflito de data.
- ✅ **A IA responde aos clientes sem passar por humano; orçamento e data exigem aprovação.** (Seção 3.5)
- 🟡 Mostrar o que a IA preencheu e proteger correções manuais.
- ❓ Quais tipos de resposta a IA envia sozinha e quais exigem aprovação (CONF-01).
- ❓ Se a IA cria oportunidade sozinha ou apenas sugere.
- ❓ Tecnologia, custos e alternativas gratuitas de IA: **Decisão 8**, a ser explicada antes de qualquer gasto.
- 🟡 Uso de IA como possível limite por plano (SAAS).
- Todo o restante: **ainda não detalhado.**

## Módulo 9 — Documentos e arquivos (NÃO INICIADO)

O que já apareceu:
- ✅ Arquivos (propostas em PDF, imagens, áudios) ficam em espaço **privado**, organizado por `empresa_id`, com regras de isolamento e **links temporários**. (Decisão 2)
- 🟡 Espaço de arquivos como possível limite por plano.
- Todo o restante: **ainda não detalhado.**

## Módulo 10 — Equipes, usuários e permissões (NÃO INICIADO; consolida permissões provisórias)

O que já apareceu:
- ✅ Contas individuais; convites individuais por e-mail; papéis com permissões; 2FA (TOTP) especialmente para proprietários e administradores.
- ✅ Inicialmente todos os funcionários veem os dados da própria empresa, respeitando papéis.
- 🟡 Papéis de exemplo: proprietário, administrador, membro; só proprietário e administrador convidam, mudam configurações ou apagam dados em massa.
- 🟡 Uma pessoa em mais de uma empresa.
- ✅ Recuperação de acesso do proprietário (requisito) e 🟡 medidas propostas (Seção 4.4).
- ❓ Quem pode aprovar orçamentos e respostas com data.
- 🟡 Papel de "consultor" temporário para a Orvya configurar o ambiente do cliente.
- 🟡 Restrição futura ("cada vendedor vê só os seus") já prevista na estrutura.
- Todo o restante: **ainda não detalhado.**

## Módulo 11 — Painéis, relatórios e indicadores (NÃO INICIADO)

O que já apareceu:
- ✅ "Indicadores" estavam na lista original de funcionalidades.
- 🟡 Cuidado de definição: o número "clientes ativos" não deve ser inflado por pessoas vinculadas a empresas (ligado à pergunta 1.4).
- ✅ Relatórios, totais e buscas **não podem vazar dados de outra empresa** (contrato de isolamento).
- Todo o restante: **ainda não detalhado.**

## Módulo 12 — Integrações externas (NÃO INICIADO)

### 12.1 Integrações citadas
- ✅ **WhatsApp**: primeira integração, opcional.
- ✅ **Google Agenda**: desejado (Módulo 5).
- 💡 Futuras: e-mail, site, redes sociais, calendários, **pagamentos** (provedor externo; nunca guardar dados de cartão).

### 12.2 Pesquisa de Claude sobre o WhatsApp (🟡 informativa, ⚠️ reconferir; nenhuma decisão tomada)

- **Caminho oficial (API da Meta):** a Meta cobra por mensagem entregue, com valores por mercado e categoria, atualizados no primeiro dia de cada trimestre. Segundo fontes consultadas, desde **1º de outubro de 2026** mensagens de atendimento também passaram a ser cobradas individualmente (uma fonte cita 1.000 respostas gratuitas por mês, a confirmar). Fontes de maio de 2026 indicavam, no Brasil, algo como R$ 0,04 a R$ 0,05 por mensagem de utilidade e R$ 0,31 a R$ 0,38 por mensagem de marketing, **anteriores à mudança de outubro**. Esses custos recairiam sobre as **empresas clientes** (parte SaaS).
- **Janela de 24 horas:** quando o cliente escreve, abre-se uma janela de 24 h renovada a cada mensagem dele; dentro dela a empresa responde livremente; depois, só **modelos de mensagem pré-aprovados**, e só a quem concordou em receber mensagens.
- **Coexistência** (manter o celular com o app WhatsApp Business): mensagens enviadas pelo app continuam gratuitas; as enviadas pela API seguem a tabela da API. Condições: abrir o app ao menos a cada 13 dias; só números já usados no WhatsApp Business; dispositivos vinculados além do principal são desconectados.
- **Caminho não oficial (QR code):** mais fácil e comum, mas as bibliotecas avisam que pode violar os termos do WhatsApp e causar **banimento permanente**; exigiria servidor sempre ligado. Claude é **a favor de pesquisar com cautela só o caminho oficial**: 🟡 opinião de Claude, **não decisão**.
- Provavelmente o ÓRBITA precisará se cadastrar na **Meta como provedor de tecnologia**: requisitos **não verificados**.
- Ambiente de teste gratuito para desenvolvimento: **não verificado**.
- Segredos de conexão de cada empresa ficam no servidor (🟡).
- 🟡 Opção a avaliar na priorização: **validar cedo a viabilidade técnica e os custos do WhatsApp**, por ser a parte mais arriscada e dependente de terceiros.

### 12.3 Pendências
- ❓ Escolha entre caminho oficial e outros, provedores intermediários, custos e quem paga.
- ❓ Onde roda o código de servidor (Cloudflare Workers vs. Supabase), ver Seção 4.7.
- Todo o restante: **ainda não detalhado.**

## Módulo 13 — Notificações e alertas (NÃO INICIADO)

O que já apareceu:
- ✅ O atendente recebe **mensagem/aviso no aplicativo** com o orçamento para aprovar.
- ✅ Alerta de **data ocupada** com sugestão de resposta.
- ✅ Alerta de **cliente sem resposta**.
- ✅ O PWA oferece "alertas" (descrição da Decisão 1). ⚠️ Capacidades e limitações de notificações em PWA em cada sistema **não foram verificadas**.
- 🟡 Alertas com contexto (motivo + sugestão).
- Todo o restante: **ainda não detalhado.**

## Módulo 14 — Configurações e personalização de cada empresa (NÃO INICIADO)

O que já apareceu (🟡 análise de Claude a partir da fala da Camilla):
- Campos próprios por empresa, etapas do funil, agendas e recursos, faixas de horário e duração dos serviços, tabelas de preços e pacotes, regras de reserva de data, regra de "quando vira cliente", módulos ligados/desligados.
- Modelos prontos por segmento (💡).
- ❓ **Quem configura**: A) só a Camilla/Orvya, B) o cliente sozinho, C) misto (configuração inicial na reunião pela Camilla, ajustes do dia a dia pelo cliente). Claude inclina-se para C. **Sem resposta.**
- Acesso da Orvya para configurar: com autorização da empresa (ver 5.3, RG-11).
- Todo o restante: **ainda não detalhado.**

## SAAS — Gestão comercial do ÓRBITA (NÃO INICIADO)

O que já apareceu:
- ✅ Requisito da Camilla: planos, assinaturas, limites de utilização, pagamentos, cancelamentos e gestão das contas das empresas.
- 🟡 Estados da conta de empresa: teste, ativa, suspensa (exemplo, não decidido).
- 🟡 Limites possíveis: número de usuários, espaço de arquivos, uso de IA, números de WhatsApp, mensagens.
- 🟡 Período de teste (padrão de mercado).
- 🟡 Pagamentos exigem **provedor externo**; nunca guardar dados de cartão.
- 🟡 Custos de mensagens da Meta recaem nas empresas clientes (a definir como se refletem nos planos).
- ✅ Separação entre conta da empresa e administração da plataforma (Seção 1.5).
- ❓ Módulo 15 ou área administrativa.
- Todo o restante: **ainda não detalhado.**

---

# 8. Decisões aprovadas (consolidado)

| Código | Decisão | Origem |
|---|---|---|
| DEC-01 | O ÓRBITA começa **do zero**; não usar, conectar, alterar ou importar o repositório `cliente-em-dia`; manter só conceito, funcionalidades planejadas, identidade visual e aprendizados | Camilla |
| DEC-02 | GitHub novo e Supabase novo, ambos exclusivos do ÓRBITA; o GitHub será criado "quando chegar o momento adequado" | Camilla |
| DEC-03 | Não programar nem criar projetos/bancos/tabelas até a Camilla autorizar; primeiro planejar | Camilla |
| DEC-04 | **Web responsivo + PWA**, com experiência completa no desktop e no celular | Camilla |
| DEC-05 | **Princípio nº 1:** isolamento absoluto entre empresas, garantido por RLS e permissões do Storage, com testes reais | Camilla |
| DEC-06 | Todos os funcionários veem os dados da própria empresa inicialmente, respeitando papéis e permissões | Camilla |
| DEC-07 | Modelo de isolamento: tabelas compartilhadas + RLS + tabela de membros com papéis (Decisão 2 registrada como fechada) | Claude propôs; Camilla seguiu e reforçou |
| DEC-08 | **Supabase** (PostgreSQL + Auth), projeto novo e exclusivo | Camilla |
| DEC-09 | Autenticação: e-mail e senha, confirmação de e-mail, convites individuais, recuperação segura de senha, estrutura preparada para Google, 2FA (TOTP) especialmente para proprietários e administradores | Camilla |
| DEC-10 | Requisito: recuperação de acesso do proprietário (empresa nunca fica sem acesso) | Camilla |
| DEC-11 | Requisito: estratégia de backup desde o desenvolvimento (exportações manuais gratuitas no início) | Camilla |
| DEC-12 | Não colocar empresas reais em produção sem avaliar custos, backups, disponibilidade e segurança; plano gratuito do Supabase só para desenvolvimento | Camilla |
| DEC-13 | **React + TypeScript + Vite** | Camilla |
| DEC-14 | **Tailwind CSS + shadcn/ui** com design system próprio do ÓRBITA, documentado no repositório | Camilla |
| DEC-15 | Limpar dados privados locais ao sair da conta; requisitos adicionais de acessibilidade, sessões expiradas, troca de usuário, caches e offline (Seção 4.5) | Camilla |
| DEC-16 | Hospedagem: **Cloudflare Workers com Static Assets** | Camilla |
| DEC-17 | DNS pode ficar na Cloudflare, sem alterações sem autorização prévia; usar `workers.dev` na construção; preservar site institucional, ORBE e e-mail | Camilla |
| DEC-18 | **Especificação funcional completa** dos 14 módulos antes do MVP; um módulo por vez, com validação | Camilla |
| DEC-19 | Estrutura de documentação de cada módulo (Seção 6.3), com códigos; ordem de 1 a 14; permissões consolidadas no Módulo 10 | Camilla |
| DEC-20 | Prefixos de código: CRM, FUN, ATD, ORC, AGE, TAR, AUT, IA, DOC, USR, REL, INT, NOT, CFG, SAAS | Claude propôs; aprovado com a estrutura |
| DEC-21 | Reservar uma parte da especificação para a **gestão comercial do ÓRBITA como SaaS** | Camilla |
| DEC-22 | Conversa guiada: uma pergunta por vez, explicações simples, validação antes de fechar | Camilla |
| DEC-23 | Modelo de cadastro **híbrido e flexível** (pessoas, empresas, vínculos, lead→cliente sem novo cadastro, histórico preservado) | Camilla (preferência inicial, estrutura técnica não fechada) |
| DEC-24 | Visão: **plataforma SaaS multiempresa de gestão**, WhatsApp como integração; funciona sem canal | Camilla |
| DEC-25 | Referências: Pipefy, Kommo, RD Station (sem copiar) | Camilla |
| DEC-26 | Separação entre conta da empresa e administração da plataforma Orvya, com limites de acesso, autorização e registro | Camilla |
| DEC-27 | Primeiro pagamento transforma lead em cliente (CRM-RN-01, rascunho) | Camilla |
| DEC-28 | Orçamento e data exigem aprovação humana; IA responde sem humano nos demais casos (limites a definir) | Camilla |
| DEC-29 | A configuração do ÓRBITA será feita por tipo de empresa, em reunião com o cliente (quem configura o dia a dia é ❓) | Camilla |
| DEC-30 | Agenda por recurso é necessária (4 cabeleireiras = 4 agendas); Google Agenda desejado | Camilla |

---

# 9. Decisões pendentes, propostas e contradições

## 9.1 Decisões pendentes (❓)

| Código | Pendência |
|---|---|
| PEND-01 | **Quem configura** o ambiente depois da reunião inicial (A, B ou C) |
| PEND-02 | **Situação das pessoas vinculadas** a uma empresa-cliente (A, B ou C) |
| PEND-03 | O card criado na primeira mensagem é contato, oportunidade ou ambos? Quem decide o que acontece depois? |
| PEND-04 | **Quando a data da festa fica reservada** (sinal pago / ao aceitar / reserva temporária) e se isso é configuração da empresa |
| PEND-05 | Quais respostas a IA envia **sem aprovação** e quais exigem aprovação (além de orçamento e data) |
| PEND-06 | A oportunidade é criada automaticamente, manualmente ou sugerida pela IA? |
| PEND-07 | Regra de estorno/cancelamento de pagamento sobre a situação lead/cliente |
| PEND-08 | A regra "quando vira cliente" é configurável por empresa? |
| PEND-09 | Domínio da Orvya: onde está registrado e se `orvya.com.br` é definitivo |
| PEND-10 | Onde roda o código de servidor das integrações: Cloudflare Workers ou Supabase |
| PEND-11 | WhatsApp: caminho oficial vs. alternativas, provedor, custos, requisitos da Meta, ambiente de teste |
| PEND-12 | Limites e backups do plano gratuito do Supabase; região no Brasil; prazo de restauração de projeto pausado |
| PEND-13 | Decisão 6: **escopo do MVP**, depois da especificação completa |
| PEND-14 | Decisão 7: estrutura de pastas e organização do novo repositório |
| PEND-15 | Decisão 8: tecnologia, custos e alternativas gratuitas de IA e automações |
| PEND-16 | SAAS: Módulo 15 ou área administrativa; planos, preços, limites, pagamentos e provedor |
| PEND-17 | Nutrição: dentro de Automações ou área própria ("Relacionamento e campanhas") |
| PEND-18 | Papéis e permissões definitivos; quem aprova orçamentos |
| PEND-19 | Identidade visual do ÓRBITA e conteúdo do design system |
| PEND-20 | Estratégia de recuperação de acesso do proprietário e de backup (medidas concretas) |
| PEND-21 | Definição de "muito tempo sem responder" e de quem é alertado |
| PEND-22 | Papel de consultor (acesso temporário para configurar o ambiente do cliente) e política de acesso excepcional da Orvya |
| PEND-23 | Terminologia: como nomear a "empresa contratante" e a "empresa cadastrada como cliente" (ver CONF-02) |
| PEND-24 | Perguntas-guia restantes do Módulo 1 (Seção 1.6) |

## 9.2 Propostas de Claude ainda não confirmadas (🟡)

- Contrato de isolamento (lista de 6 ataques) e testes automáticos a cada mudança no banco.
- Fluxo "quem cria a conta cria a empresa e vira proprietário".
- Medidas de recuperação de acesso e de backup (Seção 4.4).
- Detalhes do acesso excepcional da Orvya (Seção 1.5).
- Diretrizes de design mobile/desktop (Seção 3.7).
- Reconhecimento de números em formatos diferentes; mesclagem de cadastros.
- Detalhes da oportunidade (tipo de festa etc. ficam no negócio).
- Jornada de Referência nº 1 como régua dos módulos.
- Papéis de exemplo (proprietário, administrador, membro).
- Estados de conta (teste, ativa, suspensa) e de proposta (rascunho, enviada, aprovada, recusada, vencida).
- Inventário de registros DNS antes de qualquer troca.
- Validar cedo o WhatsApp; só o caminho oficial.
- Modelos prontos por segmento; papel de consultor.

## 9.3 Contradições e pontos a confirmar (⚠️)

| Código | Ponto | O que está em conflito | Sugestão (sem decidir) |
|---|---|---|---|
| **CONF-01** | **Regra de IA** | RG-05 e o contexto inicial dizem "IA com aprovação humana antes de mensagens externas". A Camilla agora quer que a IA responda a clientes **sem humano**, exceto orçamento e data. | A Camilla confirma a nova regra e define quais mensagens são autônomas e quais exigem aprovação. Enquanto isso, RG-05 fica **em revisão**. |
| **CONF-02** | **Termos "Empresa" e "Cliente"** | "Empresa" significa a contratante (ambiente) e também a empresa cadastrada no CRM. "Cliente" é a empresa contratante do SaaS e também o cliente final. | Definir nomes distintos no Módulo 1 (ex.: um termo para o ambiente contratante e outro para o cadastro). Claude havia proposto o glossário compartilhado (Empresa, Usuário, Cliente, Contato, Lead, Oportunidade, Proposta, Atendimento, Tarefa, Compromisso) para fechar no Módulo 1. |
| **CONF-03** | **Código de servidor** | A Decisão 5 foi aprovada com base em "app estático sem código no servidor"; depois Claude corrigiu: integrações exigem código no servidor e os limites do Workers gratuito podem ser insuficientes. | Reavaliar onde roda esse código (Workers vs. Supabase). A escolha de Workers para hospedar o app **continua aprovada**; o que muda é o código de servidor. |
| **CONF-04** | **Reserva de data** | Claude ofereceu três opções (sinal / aceite / reserva temporária); a Camilla respondeu com o exemplo do salão de beleza e disse que será configurado por cliente. Claude interpretou como "configuração da empresa" e pediu correção; **não houve confirmação**. | Confirmar se a regra é configurável por empresa e qual o padrão. |
| **CONF-05** | **2FA obrigatório?** | Claude propôs obrigatório para proprietários/administradores; a Camilla aprovou "especialmente para proprietários e administradores". | Confirmar se é obrigatório ou recomendado. |
| **CONF-06** | **Pergunta sem resposta** | A pergunta "quem configura?" (A/B/C) ficou sem resposta direta; a mensagem seguinte da Camilla tratou de IA autônoma. | Retomar PEND-01 depois de CONF-01. |
| **CONF-07** | **Acesso da Orvya vs. configuração pela Camilla** | A Camilla quer limites claros de acesso da Orvya aos dados das empresas **e** pretende configurar cada cliente. | Definir o acesso de consultor (autorizado, temporário, registrado) em USR/SAAS. |
| **CONF-08** | **Informações externas** | Limites do Supabase gratuito (espaço, backup, 90 dias vs. 1 ano para restaurar); preços e regras do WhatsApp (mudança de outubro de 2026, preços anteriores e 1.000 respostas gratuitas); limites do Cloudflare e da Vercel. | Reconferir nas fontes oficiais antes de qualquer decisão que dependa deles (Apêndice A). |
| **CONF-09** | **Domínio** | `orvya.com.br` ainda "a confirmar". | Camilla informa registro e endereço definitivo. |
| **CONF-10** | **Situação "formal" de itens ditos pela Camilla** | CRM-RN-01 e o modelo de cadastro híbrido foram ditos por ela, mas a regra de "fechado" ainda não foi dada. | Camilla diz "fechado" quando quiser incorporar à especificação definitiva. |

---

# 10. Ideias futuras 💡

Nenhuma ideia abaixo faz parte de decisão fechada. Nada foi descartado.

| Código | Ideia | Origem |
|---|---|---|
| IDEIA-01 | **Modelos prontos por segmento** (salão de festas, salão de beleza, clínica, agência...) para acelerar a configuração em reunião | Claude, a partir da fala da Camilla |
| IDEIA-02 | **Login com Google** (estrutura preparada; ativação depois) | Camilla (aprovado como estrutura preparada) |
| IDEIA-03 | **Integração com meios de pagamento** para registrar pagamento sozinho | Claude |
| IDEIA-04 | **Outros canais:** e-mail, site, Instagram, redes sociais | Claude/visão geral |
| IDEIA-05 | **Segunda Jornada de Referência:** agência com várias pessoas por empresa | Claude |
| IDEIA-06 | **Restringir visibilidade por vendedor** (cada um vê só os seus) | Claude, estrutura já prevista |
| IDEIA-07 | **Evolução para app nativo**, se o PWA não atender | Claude |
| IDEIA-08 | **Área "Relacionamento e campanhas"** para nutrição | Claude |
| IDEIA-09 | **Respostas simples saírem automaticamente** em mais casos, a definir | Claude/Camilla (ver CONF-01) |
| IDEIA-10 | **Tabela de preços/pacotes** gerenciada pela empresa para a IA montar orçamentos | Jornada nº 1 |
| IDEIA-11 | **Agenda por recurso** com capacidade (aulas com várias vagas) | Claude, exemplo adicional |
| IDEIA-12 | **Reserva temporária de data** com liberação automática e aviso | Claude (opção) |
| IDEIA-13 | **Migração futura do Supabase** (sem prender o banco ao fornecedor) | Claude, argumento da Decisão 3 |
| IDEIA-14 | **Plano pago do Cloudflare Workers** se o volume exigir (US$ 5/mês, a reconferir) | Claude |
| IDEIA-15 | Escolha entre **Supabase e Workers** para código de servidor, e futura revisão da estratégia de hospedagem | Claude |

---

# 11. Glossário

## Produto e negócio

| Termo | Explicação simples |
|---|---|
| **ORVYA** | A marca-mãe: ecossistema de produtos digitais independentes. |
| **ORBE** | Produto 1 da Orvya: app de organização da vida pessoal. Já pronto e independente. |
| **ÓRBITA** | Produto 2: plataforma de gestão de clientes e negócios para pequenas empresas. Em planejamento. |
| **SaaS** | "Software como serviço": o cliente não compra o programa, assina e usa pela internet, pagando por plano. |
| **Multiempresa (multi-tenant)** | Várias empresas usam o mesmo sistema, cada uma com seu ambiente separado. "Tenant" é cada empresa-cliente. |
| **Ambiente** | O espaço privado de uma empresa dentro da plataforma. |
| **Empresa (contratante)** | Quem contrata o ÓRBITA. Atenção: veja CONF-02 sobre o duplo uso da palavra. |
| **CRM** | Sistema para guardar e acompanhar clientes e contatos e o histórico do relacionamento. |
| **Lead** | Pessoa que demonstrou interesse e ainda não comprou. |
| **Cliente** | Quem já comprou (no ÓRBITA, pela regra atual, quem fez o primeiro pagamento). |
| **Contato** | Pessoa vinculada a uma empresa cadastrada (ex.: o João, dono da padaria). |
| **Cadastro** | O registro de uma pessoa ou empresa no CRM. |
| **Oportunidade (negócio)** | Uma possível venda ligada a um cadastro, com valor e etapa (ex.: a festa de 15 anos da Ana). |
| **Funil de vendas** | As etapas pelas quais uma oportunidade avança até fechar. |
| **Proposta / orçamento** | Documento enviado ao cliente com valores e condições. |
| **Atendimento** | Episódio de conversa com começo e fim, com responsável e situação. |
| **Conversa** | Fio contínuo de mensagens com um contato em um canal. |
| **Canal** | Por onde chegam mensagens (WhatsApp, e-mail, site...). |
| **Compromisso** | Item da agenda (ex.: uma festa, um horário marcado). |
| **Tarefa** | Algo a fazer, com responsável (Módulo 6). |
| **Recurso (agenda)** | O que se agenda: uma pessoa, um espaço ou uma turma, cada um com sua agenda. |
| **Automação** | Regra "quando acontecer X, faça Y" (ex.: avisar quando o cliente some). |
| **Nutrição** | Manter o relacionamento enviando conteúdo ao cliente. |
| **Aprovação humana** | Um atendente confirma (clica) antes de algo ser enviado ao cliente. |
| **MVP** | Primeira versão útil do produto, só com o essencial. A definir depois da especificação completa. |
| **Jornada de referência** | História de uso completa usada como régua (a da Ana, no salão de festas). |
| **LGPD** | Lei Geral de Proteção de Dados: regras sobre dados pessoais (inclui exportar e apagar dados de uma pessoa). |

## Segurança e banco de dados

| Termo | Explicação simples |
|---|---|
| **PostgreSQL** | O banco de dados do projeto: organiza dados em tabelas que se relacionam. |
| **Supabase** | Serviço que entrega banco PostgreSQL, login e armazenamento de arquivos. |
| **Auth** | O sistema de login (cadastro, entrada, recuperação de senha). |
| **Storage** | O armazenamento de arquivos (PDFs, imagens, áudios). |
| **RLS (Row Level Security)** | Regra dentro do banco que só entrega as linhas que o usuário pode ver. É a "tranca no próprio cofre": mesmo que o programa erre, o banco não entrega dado de outra empresa. |
| **`empresa_id`** | Coluna que marca a qual empresa cada linha pertence. |
| **Tabela de membros** | Liga pessoas a empresas e define o papel de cada uma. |
| **Papel** | O nível de permissão de uma pessoa (ex.: proprietário, administrador, membro). |
| **Chave `anon`** | Chave pública, pode ficar no aplicativo porque o RLS a limita. |
| **Chave `service_role`** | Chave de serviço que **ignora todas as regras**; nunca vai ao navegador nem ao GitHub. |
| **2FA / TOTP** | Segundo passo de login com código temporário gerado por aplicativo no celular. |