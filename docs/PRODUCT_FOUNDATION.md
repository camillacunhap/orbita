# ÓRBITA — Base oficial do produto

> Fonte: ORBITA_DOCUMENTACAO_CENTRAL.md, elaborado com Claude em 17/12/2026.  
> Este arquivo registra decisões aprovadas e pendências. Propostas não são decisões.

## 1. Visão do produto

ÓRBITA é uma plataforma SaaS multiempresa de gestão inteligente de clientes e negócios para pequenas empresas e empreendedores de diferentes segmentos. Não é apenas um CRM tradicional nem um painel de WhatsApp. Integra CRM, vendas, atendimento, propostas, agenda, tarefas, documentos, relatórios, automações e IA.

ORVYA é a marca-mãe. ORBE é outro produto independente. ÓRBITA é um produto independente. Não compartilhar código, banco ou funcionalidades implementadas com ORBE ou Cliente em Dia. Do Cliente em Dia aproveita-se somente o aprendizado e o conceito; o ÓRBITA é construído do zero.

## 2. Princípios obrigatórios

1. **Isolamento absoluto entre empresas:** uma empresa nunca pode visualizar, acessar, alterar ou excluir dados de outra, inclusive por IDs ou requisições manipuladas. Aplica-se a clientes, usuários, oportunidades, propostas, atendimentos, mensagens, arquivos, agenda, relatórios e auditoria.
2. Segurança aplicada no banco com PostgreSQL RLS e permissões no Storage; não depender apenas de filtros da interface.
3. O ÓRBITA funciona integralmente sem canal conectado. WhatsApp é integração opcional e prioritária, não dependência do produto.
4. Cada empresa tem ambiente, usuários, membros, papéis, dados e configurações próprios.
5. A administração Orvya e a área de trabalho da empresa são áreas separadas. Acesso excepcional da Orvya ao conteúdo exige autorização, tempo limitado e registro.
6. Experiência completa no computador e no celular; mobile pensado desde o início, não desktop espremido. PWA.
7. Acessibilidade, sessões seguras, limpeza de dados privados ao sair/trocar de usuário, tratamento de sessão expirada e cuidado com cache/offline.
8. Não guardar dados de cartão. Pagamentos dependem de provedor externo.
9. Nunca colocar chave Supabase service_role/secret no navegador ou no GitHub.
10. Não colocar empresas reais em produção sem avaliar custos, backups, disponibilidade e segurança. Plano gratuito é para desenvolvimento.

## 3. Jornada de referência: salão de festas

- Uma pessoa chama a empresa pelo WhatsApp; se for contato novo, o sistema cria cadastro e associa a conversa; se já existir, preserva o histórico.
- A IA coleta tipo de evento, data e quantidade de convidados e atualiza os dados do CRM.
- A IA pode preparar um orçamento, mas orçamento só é enviado após aprovação humana.
- A equipe recebe alertas quando um cliente fica tempo demais sem responder; o sistema deve apoiar nutrição do relacionamento.
- Se a data solicitada estiver ocupada, o sistema alerta a equipe e sugere uma resposta com alternativas. A resposta sobre disponibilidade/data exige aprovação humana.
- Integração com Google Agenda é desejada.
- Detalhes do evento pertencem à oportunidade/negócio, não ao cadastro da pessoa (análise de Claude; proposta a validar na especificação).
- Cada segmento precisa de configurações próprias: campos, etapas, recursos/agendas, disponibilidade e preços.

## 4. Comportamento da IA

Requisito da Camilla: IA deve responder clientes autonomamente em casos permitidos. Orçamento e data/disponibilidade exigem aprovação humana. A lista exata de mensagens autônomas e de aprovação ainda está pendente (CONF-01/PEND-05); não ampliar autonomamente o escopo.

## 5. Módulos — ordem aprovada

1. CRM e gestão de clientes (CRM)
2. Funil comercial e oportunidades (FUN)
3. Central de atendimento multicanal (ATD)
4. Orçamentos e propostas (ORC)
5. Agenda e gestão operacional (AGE)
6. Tarefas e pendências (TAR)
7. Automações (AUT)
8. Inteligência artificial (IA)
9. Documentos e arquivos (DOC)
10. Equipes, usuários e permissões (USR)
11. Painéis, relatórios e indicadores (REL)
12. Integrações externas (INT)
13. Notificações e alertas (NOT)
14. Configurações e personalização por empresa (CFG)

Gestão comercial do SaaS (contas, planos, assinaturas, limites, pagamentos e cancelamentos) será especificada à parte; decidir depois se será módulo 15 ou área administrativa.

## 6. Regras de CRM já estabelecidas

- Modelo de cadastro híbrido/flexível envolvendo pessoas, empresas e vínculos; lead pode virar cliente sem novo cadastro e com histórico preservado. Estrutura final ainda deve ser especificada.
- Regra informada pela Camilla: quando o primeiro pagamento ligado a uma pessoa é registrado, ela passa de lead a cliente; registrar no histórico quem, quando e qual pagamento. Detalhes de estorno e configurabilidade permanecem pendentes.
- Alertas de cliente sem resposta e nutrição são requisitos desejados.
- O módulo 1 é o módulo em andamento na documentação original; completar sua especificação funcional antes de iniciar implementação funcional.

## 7. Decisões técnicas aprovadas

- Aplicação web responsiva + PWA.
- Supabase: PostgreSQL + Auth, projeto novo e exclusivo.
- Autenticação por e-mail/senha, confirmação de e-mail, convites individuais e recuperação segura; preparar estrutura para login Google e 2FA/TOTP, especialmente para proprietários/administradores. Obrigatoriedade de 2FA ainda a confirmar.
- React + TypeScript + Vite.
- Tailwind CSS + shadcn/ui e design system próprio documentado.
- Cloudflare Workers com Static Assets; usar workers.dev durante construção.
- Não alterar DNS/nameservers ou domínios da Orvya sem autorização.
- Backups desde o desenvolvimento; estratégia concreta pendente.
- Repositório GitHub e projeto Supabase próprios e exclusivos do ÓRBITA.

## 8. Pendências — não inventar respostas

- Quem pode ajustar configurações após a implantação inicial.
- Situação de pessoas vinculadas a empresas e glossário de termos ambíguos.
- O que nasce com a primeira mensagem: contato, oportunidade ou ambos.
- Quando uma data fica reservada e regras de cancelamento.
- Lista completa de ações autônomas da IA versus aprovação humana.
- Criação de oportunidades automática, manual ou sugerida.
- Estorno e regra configurável de lead para cliente.
- Onde executar código de servidor das integrações.
- Caminho oficial/provedor/custos/requisitos da integração WhatsApp.
- Escopo do MVP: deliberadamente adiado até a especificação funcional completa.
- Identidade visual final e design system.
- Papéis/permissões definitivos, recuperação de proprietário, backup e alertas.
- Acesso temporário de consultoria Orvya.
- Planos, preços, limites, cobrança e administração SaaS.

## 9. Método de trabalho

- Especificar os 14 módulos completamente antes de decidir o MVP.
- Um módulo por vez, conversa guiada, uma pergunta por vez, linguagem simples e validação antes de fechar.
- Separar sempre APROVADO, PROPOSTA, PENDENTE e IDEIA FUTURA.
- Não transformar sugestão de Claude em requisito aprovado.
- Não criar telas e regras de negócio que preencham lacunas por suposição.
- Testar isolamento entre empresas com testes automatizados, incluindo tentativas de acesso cruzado por ID.
- A jornada do salão de festas é uma referência de ponta a ponta para validar os módulos.

## 10. Estado real do repositório em 18/12/2026

O repositório e a hospedagem foram criados durante uma tentativa prematura de publicação. A interface inicial era um painel genérico com dados fictícios e não representa o produto aprovado. Não considerar esses dados ou telas como funcionalidades entregues. A documentação central é a fonte de verdade para o desenvolvimento a partir daqui.
