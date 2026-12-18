# ÓRBITA — Especificação-mestra do produto

> Fonte central de verdade. Consolida a documentação central elaborada com Claude em 17/12/2026, decisões e refinamentos registrados nas conversas seguintes e o estado técnico conhecido em 18/12/2026.
>
> Nada marcado como proposta, pendência, hipótese ou ideia futura pode ser tratado como decisão aprovada. Decisões explícitas posteriores da Camilla prevalecem sobre resumos antigos. Este documento deve ser atualizado continuamente, não substituído por resumos menores.

## 0. Status e preservação do histórico

- **APROVADO:** decisão/requisito explicitamente definido pela Camilla.
- **PROPOSTA:** sugestão ainda não aprovada.
- **PENDENTE:** decisão em aberto.
- **IDEIA FUTURA:** possibilidade sem compromisso de entrega.
- **VALIDAR:** informação técnica, legal, comercial ou de fornecedor a conferir.
- **ADIADO:** assunto deixado para etapa posterior.

Ao atualizar: preservar decisões e motivos; registrar novas decisões com data; não apagar ideias antigas (mover para histórico/adiado); sinalizar contradições; separar especificado, codificado, testado e publicado; nunca afirmar que algo funciona só porque existe uma tela, arquivo ou configuração.

## 1. Identidade e visão

ÓRBITA é o Produto 2 do ecossistema ORVYA: um SaaS independente de gestão inteligente de clientes e operações para pequenas empresas e empreendedores de diferentes segmentos.

Não é apenas CRM nem painel de WhatsApp. Integra relacionamento, vendas, atendimento, propostas, agenda, tarefas, documentos, automações, IA, indicadores e integrações. Deve organizar pessoas e empresas, acompanhar oportunidades, evitar clientes sem resposta e propostas esquecidas, organizar operação, automatizar rotinas, apoiar decisões com IA e mostrar resultados.

### 1.1 Ecossistema e independência

- ORVYA: marca-mãe/ecossistema.
- ORBE: produto independente de organização pessoal.
- ÓRBITA: produto independente de gestão empresarial.
- Cliente em Dia: projeto separado. Não reutilizar seu código, banco, repositório ou implementação no ÓRBITA. Podem ser aproveitados aprendizados e conceitos, sem importar implementação.
- Não compartilhar código, banco ou funcionalidades implementadas com ORBE ou com o site institucional da ORVYA.
- Não alterar domínio, DNS, nameservers, e-mail, site institucional ou infraestrutura do ORBE sem pedido expresso.

### 1.2 Público e segmentos

**APROVADO:** atender pequenas empresas e empreendedores de vários segmentos, não um único nicho. A experiência deve se adaptar ao negócio. Exemplos discutidos: espaço de eventos, salão de beleza com vários profissionais, negócios de serviços, pacotes e vendas B2B/B2C. Cada empresa configura campos, etapas, recursos, agendas, horários, preços, duração e regras operacionais.

### 1.3 Modelo comercial

**Direção aprovada:** SaaS por assinatura, com ambiente isolado por empresa.
**PENDENTE:** planos, preços, teste grátis, limites, cobrança, inadimplência, cancelamento, módulos incluídos, consumo de IA e integrações pagas. Não inventar preços nem prometer gratuidade de serviços de terceiros.

## 2. Princípios inegociáveis

1. Isolamento entre empresas: uma empresa nunca pode ler, listar, alterar, excluir ou inferir dados de outra, inclusive manipulando IDs, filtros, URLs, requisições, relatórios, buscas, notificações, arquivos ou realtime.
2. Segurança no banco: PostgreSQL RLS e políticas de Storage são a barreira real; filtros de interface não bastam.
3. O ÓRBITA funciona sem WhatsApp ou qualquer canal externo. Integrações são opcionais.
4. Cada empresa tem usuários, membros, contatos, oportunidades, atendimentos, arquivos e configurações próprios.
5. Área operacional da empresa e administração ORVYA são separadas.
6. Por padrão, ORVYA administra conta, plano e metadados de uso, não conteúdo privado. Acesso excepcional ao conteúdo exige autorização, prazo limitado, justificativa e auditoria; detalhes finais pendentes.
7. Experiência completa em computador e celular; mobile pensado desde o início. PWA.
8. IA atua dentro de limites explícitos e não ultrapassa aprovações humanas.
9. Histórico preservado: mudanças, vínculos, atendimentos, propostas, pagamentos e ações relevantes rastreáveis.
10. LGPD, minimização, acesso, retenção, exportação e exclusão a especificar.
11. Logout/troca de usuário limpa dados privados locais; tratar sessão expirada, cache, formulários e modo offline com segurança.
12. Nunca expor service_role, secret keys, tokens ou credenciais no frontend, repositório ou logs.
13. Não armazenar dados de cartão; pagamentos por provedor externo.
14. Construção free-first; explicar custos antes de adotar serviços pagos.
15. Plano gratuito Supabase é para desenvolvimento. Não usar com empresas reais em produção sem avaliar disponibilidade, custos, backups, recuperação, limites e segurança.
16. Acessibilidade, clareza, linguagem simples, estados vazios e erros compreensíveis.

## 3. Jornada de referência

### 3.1 Espaço de eventos

1. Ana chama a empresa pelo WhatsApp.
2. Número novo pode criar contato; número conhecido associa a interação ao cadastro existente sem duplicar histórico.
3. IA coleta tipo de evento, data e quantidade de convidados.
4. Respostas atualizam campos do CRM e/ou oportunidade conforme modelo aprovado.
5. Oportunidade acompanha a negociação no funil.
6. IA prepara proposta com informações e preços/pacotes configurados.
7. **Proposta/orçamento só é enviado após aprovação humana.**
8. Conflito de data gera alerta; IA pode sugerir alternativas, mas resposta definitiva sobre disponibilidade/data exige aprovação humana.
9. Falta de resposta gera alerta conforme regra.
10. Equipe acompanha negociação, agenda, tarefas, proposta e histórico no mesmo ambiente.
11. Pagamento atualiza oportunidade e relacionamento conforme regras comerciais.
12. Empresa acompanha conversão, faturamento, origem dos contatos e gargalos.

### 3.2 Negócio com vários profissionais

Um salão pode ter quatro profissionais, cada um com agenda/recurso, disponibilidade e serviços próprios. Deve ser possível visualizar disponibilidade paralela e configurar duração, intervalos e capacidade. Não limitar a agenda a uma única agenda genérica.

Esses exemplos validam a conexão entre CRM, oportunidades, atendimento, IA, propostas, agenda, tarefas, automações, notificações e relatórios; não restringem os segmentos atendidos.

## 4. Áreas da plataforma

- **Ambiente da empresa:** módulos operacionais, equipe, configurações e dados privados.
- **Administração ORVYA:** gestão de empresas assinantes, planos, limites, status, uso e suporte. Não presume acesso a conteúdo empresarial.
- **PENDENTE:** papéis internos ORVYA, suporte, auditoria, acesso excepcional e autorização.

## 5. Mapa de módulos — ordem aprovada

1. CRM e gestão de clientes.
2. Funil comercial e oportunidades.
3. Central de atendimento multicanal.
4. Orçamentos e propostas.
5. Agenda e gestão operacional.
6. Tarefas e pendências.
7. Automações.
8. Inteligência artificial.
9. Documentos e arquivos.
10. Equipes, usuários e permissões.
11. Painéis, relatórios e indicadores.
12. Integrações externas.
13. Notificações e alertas.
14. Configurações e personalização por empresa.

Gestão comercial do SaaS (contas, planos, assinaturas, limites, pagamentos e cancelamentos) será especificada separadamente; decidir depois se será módulo 15 ou área administrativa. A ordem é de especificação, não comprovação de implementação nem definição do MVP.

## 6. Especificação funcional dos módulos

### 6.1 CRM e gestão de clientes

**Objetivo:** visão organizada de pessoas, empresas, relacionamentos, contatos e histórico.

**Requisitos já registrados:**
- Modelo híbrido/flexível para pessoas físicas, empresas e vínculos, atendendo B2B/B2C.
- Pessoas podem existir sem empresa; empresa pode ter várias pessoas de contato.
- Pessoa pode ter vínculo empresarial e também atuar em contexto pessoal.
- Lead vira cliente sem segundo cadastro e com histórico preservado.
- Experiência simples para autônomo; recursos B2B não podem poluir o uso solo.
- Número novo pode originar cadastro; número conhecido deve ser associado ao existente.
- IA pode sugerir/preencher dados coletados; interface identifica origem IA e permite correção.
- **PROPOSTA:** não sobrescrever silenciosamente correção manual com inferência posterior.
- **PROPOSTA:** normalizar telefones e usar telefone/e-mail como sinais de duplicidade.
- **PROPOSTA:** mesclar duplicados preservando histórico, vínculos, atendimentos, oportunidades, arquivos e auditoria.
- Regra informada: primeiro pagamento vinculado é o marco para pessoa passar de lead a cliente; guardar quem registrou, quando e qual pagamento. Estorno e configurabilidade pendentes.
- Dados específicos de evento/serviço pertencem à oportunidade, não ao cadastro genérico da pessoa (modelagem proposta a confirmar).

**Questões concretas já levantadas:**
1. Mesma pessoa cadastrada duas vezes (telefone em formatos diferentes, e-mail repetido): detectar, sinalizar e mesclar sem perder histórico.
2. Cliente B2B: distinguir quem recebe proposta, quem paga e quem decide; atribuir receita corretamente sem contar contatos como clientes pagantes.
3. Pessoa troca de empresa: encerrar vínculo antigo preservando histórico e período.
4. Mesma pessoa em papel pessoal e profissional: organizar interações sem misturar contextos.
5. Arquivar/desativar/excluir: exclusão de empresa não deve apagar automaticamente pessoas existentes em outros contextos; definir LGPD.
6. Importar planilhas com pessoas e empresas, mapear colunas, detectar duplicados e pré-visualizar antes de confirmar.
7. Métricas: contato vinculado à empresa não é automaticamente cliente; definir cliente, lead, contato, pagador e conta.
8. Campos obrigatórios mínimos, campos personalizados por empresa/segmento e origem dos dados.
9. Linha do tempo de interações, alterações, vínculos, oportunidades, propostas, pagamentos e atendimentos.
10. Busca, filtros, etiquetas, responsável, arquivamento e ações rápidas mobile.

**PENDENTE:** modelo técnico final e glossário; campos; papéis B2B; deduplicação/mesclagem; estorno; configuração da conversão lead-cliente; exclusão; importação; permissões; UX mobile.

### 6.2 Funil comercial e oportunidades

- Oportunidade representa venda potencial, com valor, etapa, responsável, origem, datas e histórico configurável.
- Funis e etapas configuráveis por empresa/segmento.
- Oportunidade pode relacionar pessoa física, empresa e contatos envolvidos.
- Dados específicos de serviço/evento ficam na oportunidade quando aplicável.
- Criação manual, por atendimento ou IA é possível; gatilho final pendente.
- Pagamentos relacionados à oportunidade para métricas de receita e conversão.
- **APROVADO:** alerta de conflito de data conforme agenda e regra de reserva.
- **APROVADO:** alerta de oportunidade/cliente sem resposta.
- Quadro deve funcionar em desktop e celular; interação móvel por cartões/colunas é referência a detalhar.
- **PENDENTE:** primeiro registro cria contato, oportunidade ou ambos; criação automática; múltiplos funis; etapas padrão; ganho/perda; motivo de perda; previsão e receita; pagamento/estorno.

### 6.3 Central de atendimento multicanal

- Centralizar conversas e histórico por contato/contexto.
- WhatsApp é primeiro canal desejado, mas opcional.
- Sem canal conectado, CRM e demais módulos continuam funcionais.
- Distinguir conversa contínua de episódio de atendimento (início, fim, status e responsável).
- Vários atendentes podem trabalhar no mesmo número/caixa, com atribuição e histórico.
- **PENDENTE:** múltiplos números, outros canais, distribuição, filas, transferência, reabertura, retenção, anexos, áudio, chamadas, permissões e privacidade.

### 6.4 Orçamentos e propostas

- IA prepara rascunho com respostas e tabela de preços/pacotes configurada.
- **APROVADO:** toda proposta/orçamento exige aprovação humana antes do envio.
- Aviso claro de proposta aguardando aprovação.
- Proposta ligada à oportunidade e contatos/empresa envolvidos.
- B2B permite endereçar à empresa e indicar contato principal.
- Pagamento inicial será registrado manualmente; integração financeira posterior.
- **PENDENTE:** modelos/PDF, identidade visual, versões, validade, descontos, aprovação por valor, permissões, envio, aceite eletrônico, assinatura e ativação por plano.

### 6.5 Agenda e gestão operacional

- **APROVADO:** agenda interna funciona sem Google Calendar.
- Integração Google Calendar desejada, por empresa, nunca dependência.
- Alertar conflitos de data/horário/recursos.
- Suportar múltiplos recursos e agendas (profissionais, salas, equipamentos, espaços).
- Configurar horários, faixas de disponibilidade, duração, capacidade e intervalos.
- Regra de reserva configurável por tipo de negócio.
- **PENDENTE:** o que bloqueia/reserva (proposta, sinal, pagamento, confirmação manual), prazo/expiração, cancelamento, reagendamento, recorrência, fuso e conflito externo.

### 6.6 Tarefas e pendências

Módulo aprovado no mapa, mas sem especificação suficiente. Conectar a contatos, oportunidades, atendimentos, propostas, agenda e automações.
**PENDENTE:** tarefas manuais/automáticas, responsáveis, prazos, prioridades, recorrência, listas, dependências, conclusão, lembretes, visualizações e permissões.

### 6.7 Automações

- Alertas de falta de resposta, acompanhamento de oportunidades e rotinas de relacionamento.
- Regras por empresa, com condições e ações configuráveis.
- WhatsApp: validar janela de atendimento, templates aprovados e opt-in com documentação oficial.
- **PENDENTE:** construtor visual ou regras simples; gatilhos, condições, ações, atrasos, horários, limites, prevenção de loops, logs, pausas, testes e campanhas/nutrição.

### 6.8 Inteligência artificial

**Aprovado:**
- IA responde perguntas autonomamente dentro dos limites autorizados pela empresa.
- Orçamento/proposta exige aprovação humana antes do envio.
- Data/disponibilidade exige aprovação humana antes de confirmação ou resposta definitiva.
- IA coleta respostas, organiza informações, preenche dados e prepara propostas/respostas.
- Valores preenchidos pela IA devem ser identificáveis e corrigíveis.
- Proteger correções manuais; política técnica de conflito ainda pendente.

**PENDENTE:** lista de respostas autônomas e ações que exigem aprovação; limites por empresa/usuário; fontes de conhecimento (serviços, preços, políticas, documentos); baixa confiança e transferência para humano; trilha de mensagens/decisões/fontes; provedor, custos, privacidade, retenção e consumo por plano; ativação e pausa.

### 6.9 Documentos e arquivos

- Arquivos privados por empresa.
- Storage com políticas por tenant e links temporários assinados.
- Arquivos relacionados a contatos, oportunidades, atendimentos e propostas.
- **PENDENTE:** tipos, limites por plano, tamanho, preview, versões, retenção, exclusão, validação/antivírus, exportação e auditoria.

### 6.10 Equipes, usuários e permissões

- Contas individuais; não compartilhar login.
- Convites individuais por e-mail.
- Usuário pode pertencer a uma ou mais empresas com vínculo e papel por empresa.
- Proposta inicial: membros veem dados da própria empresa conforme papel; granularidade será especificada.
- Papéis sugeridos: proprietário, administrador e membro; ainda precisam de validação.
- Preparar Google login e MFA/TOTP, especialmente para proprietário/administrador.
- **PENDENTE:** 2FA obrigatório/recomendado; convite/expiração; revogação; proteção do último proprietário; recuperação assistida/códigos; consultor temporário; aprovação de propostas; auditoria; sessão/dispositivos.

### 6.11 Painéis, relatórios e indicadores

- Métricas respeitam isolamento e permissões.
- Contatos vinculados a empresa não podem inflar clientes pagantes.
- Indicadores desejados: contatos, leads, clientes, oportunidades, conversão, propostas, faturamento e pendências, com definições consistentes.
- **PENDENTE:** catálogo/fórmulas, períodos, filtros, comparação, exportação, relatórios agendados e limites por plano.

### 6.12 Integrações externas

- WhatsApp primeira integração desejada, opcional.
- **VALIDAR:** API oficial Meta/WhatsApp, provedores, custos, aprovação, templates, opt-in, janela, limites e termos. Não implementar QR ou solução não oficial sem análise de risco e aprovação.
- Google Calendar desejado; agenda interna independente.
- Futuro possível: e-mail, site, redes sociais e pagamentos.
- Segredos exclusivamente no servidor.
- **PENDENTE:** backend de webhooks (Cloudflare Worker ou Supabase Edge Functions), filas, retries, idempotência, logs e secrets.

### 6.13 Notificações e alertas

- Notificações internas para proposta pendente, conflito de data, falta de resposta e eventos operacionais.
- Push PWA desejado; suporte por navegador/dispositivo precisa ser validado.
- **PENDENTE:** preferências, canais, urgência, agrupamento, lidas/não lidas, snooze, escalonamento, horários silenciosos e histórico.

### 6.14 Configurações e personalização

A empresa configura conforme seu segmento: dados/identidade; campos e etapas; agendas, profissionais e recursos; horários, duração e capacidade; serviços, preços e pacotes; regra de reserva; conversão lead-cliente (se configurável); módulos/integrações; limites e comportamento da IA; notificações e automações.
**PENDENTE:** quem configura no onboarding (ORVYA/Camilla) e quem altera depois (cliente, ORVYA ou misto); templates por segmento; histórico e aprovação de mudanças.

## 7. SaaS e administração

Área separada para empresas assinantes, planos, trial, limites de usuários/armazenamento/integrações/IA, pagamentos, inadimplência, suspensão, cancelamento, consumo e suporte.
**PENDENTE:** módulo 15 versus área administrativa; gateway; preços; limites; upgrade/downgrade; retenção pós-cancelamento; exportação e exclusão.

## 8. Arquitetura e tecnologia

### 8.1 Stack aprovada
- React + TypeScript + Vite.
- Tailwind CSS + shadcn/ui e design system próprio documentado.
- Supabase PostgreSQL + Auth.
- Cloudflare Workers com Static Assets; workers.dev durante construção.
- Web responsiva e PWA.
- Backend de integrações: Cloudflare Worker ou Supabase Edge Functions, decisão pendente.

### 8.2 Multi-tenancy
- Tabelas empresariais com empresa_id (ou chave padronizada equivalente).
- Memberships explícitos ligam usuários a empresas.
- RLS e políticas explícitas para leitura, inserção, atualização e exclusão.
- Validar membership no banco; não confiar em empresa_id enviado pelo cliente.
- Storage privado por empresa.
- Testar acesso cruzado, IDs manipulados, CRUD, arquivos, busca, relatórios, realtime, erros e convites.
- Integridade referencial, exclusão lógica quando apropriado e auditoria.

### 8.3 Autenticação e segurança
- E-mail/senha, confirmação, convites e recuperação segura.
- Preparar login Google e MFA/TOTP, especialmente proprietário/administrador.
- Proteger último proprietário.
- Segredos nunca no navegador.
- Limpar estado local no logout/troca de usuário.
- CSP, headers, sessão e validação server-side.
- Definir recuperação assistida e códigos antes de produção.

### 8.4 Backups e operação
- Schema/migrations versionados no GitHub.
- Nunca dados reais de clientes no GitHub.
- Backups/exportações desde desenvolvimento; automação e teste de restauração pendentes.
- Verificar região, limites, custos, disponibilidade e retenção do Supabase antes de produção.
- Separar ambientes de desenvolvimento, teste e produção quando necessário.

## 9. Identidade visual e experiência

### 9.1 Direção
Interface empresarial confiável, clara, moderna e organizada; não parecer CRM genérico nem protótipo com números decorativos. Design deve apoiar tarefas reais e escalar com os módulos.
**PENDENTE:** identidade visual final, paleta, tipografia, logo, tokens e biblioteca de componentes. Não declarar provisórios como definitivos.

### 9.2 Protótipo visual explorado nas conversas
Foi trabalhada direção com sidebar azul-marinho, tons teal, marca ÓRBITA, seletor de empresa, navegação lateral, topbar/breadcrumb, banner de IA com elemento orbital, indicadores de contatos/clientes/leads, busca, filtros, tabela de contatos, modal e responsividade mobile. Navegação demonstrativa incluía Visão geral, Clientes, Funil de vendas, Atendimentos, Agenda, Tarefas, Propostas, Automações e Relatórios.
**STATUS:** referência/protótipo discutido, não prova de funcionalidade real nem aprovação definitiva do design system. Preservar como referência e não descartar sem comparar com o que a Camilla aprovou visualmente.

### 9.3 Requisitos de UX
Navegação coerente; estados vazios/carregamento/erro/sucesso/permissão; busca e filtros úteis sem sobrecarga; ações principais no celular; formulários progressivos; feedback claro da IA; aprovações visíveis e rastreáveis; dados fictícios identificados como demonstração.

## 10. Método de especificação e entrega

Especificar os 14 módulos antes de decidir MVP. Não descartar funcionalidades por não entrarem na primeira entrega. O MVP será recorte de entrega, não redefinição do produto.

Para cada módulo registrar: objetivo/usuários; entidades e relações; dependências; telas; estados; campos/validações; ações/fluxos; regras; busca/filtros/ordenação/exportação; exceções; permissões; auditoria; automações; integrações; notificações; desktop/mobile; acessibilidade; LGPD; limites por plano; ideias e questões abertas.

Processo:
- Um módulo por vez, sem pedir que Camilla repita contexto já registrado.
- Explicar termos técnicos em linguagem simples.
- Uma pergunta objetiva por vez apenas quando indispensável.
- Não transformar proposta do assistente/Claude em decisão da Camilla.
- Não fazer mudanças arriscadas em banco, autenticação, produção ou domínio sem explicar impacto e obter autorização.
- Antes de editar, identificar repositório, branch, arquivos e estado atual.
- Evitar downloads, instalações, terminal e tarefas técnicas desnecessárias.
- Não declarar conclusão sem verificar.
- “Fechado” significa especificação validada e critérios de aceite registrados.

## 11. Registro consolidado de decisões e pendências

### 11.1 Decisões aprovadas
- SaaS multiempresa para vários segmentos, não apenas CRM/WhatsApp.
- Produto independente no ecossistema ORVYA.
- ORBE, site institucional e Cliente em Dia separados.
- Não reutilizar código ou banco do Cliente em Dia.
- 14 módulos na ordem da seção 5.
- Agenda interna funciona sem integração externa.
- WhatsApp opcional e primeira integração desejada.
- IA responde autonomamente dentro de limites; proposta/orçamento e data/disponibilidade exigem aprovação humana.
- Propostas sempre exigem aprovação antes do envio.
- Alertas de conflito de data e falta de resposta são requisitos.
- CRM híbrido de pessoas/empresas, histórico e conversão sem duplicação.
- Primeiro pagamento registrado é marco indicado para converter lead em cliente; estorno/configuração pendentes.
- React/TypeScript/Vite, Supabase, Cloudflare Workers.
- RLS e isolamento no banco; Storage privado por empresa.
- Desktop, mobile e PWA desde o início.
- Free-first; sem produção real antes de avaliar segurança, backup, disponibilidade e custos.

### 11.2 Pendências prioritárias registradas
1. Modelo pessoa–empresa e glossário cliente/lead/contato/pagador.
2. Duplicidade e mesclagem.
3. Atribuição B2B: destinatário, pagador, decisor e receita.
4. Troca de empresa e múltiplos papéis.
5. Arquivar, excluir e LGPD.
6. Primeiro evento cria contato, oportunidade ou ambos.
7. Criação de oportunidades manual/automática/IA.
8. Reserva, expiração e cancelamento de datas.
9. Autonomia da IA e exceções.
10. Configuração e permissões por empresa/ORVYA.
11. Papéis e permissões da equipe; MFA.
12. WhatsApp oficial, provedor, custos e requisitos.
13. Backend de integrações.
14. Backup, restauração e produção.
15. Catálogo de indicadores e métricas.
16. Módulo de tarefas sem especificação.
17. Notificações PWA.
18. Planos, limites, trial, pagamento e cancelamento.
19. Identidade visual e design system final.
20. MVP após especificação de todos os módulos.

## 12. Estado técnico conhecido em 18/12/2026

Esta seção descreve evidências disponíveis nessa data e deve ser atualizada após inspeções. Arquivo existente não significa funcionalidade concluída.

### 12.1 GitHub e protótipos
- Repositório independente: camillacunhap/orbita; branch principal: main.
- Arquivos confirmados na árvore atual: `src/App.tsx`, `src/main.tsx`, `src/styles.css`, `src/lib/supabase.ts`, `package.json`, `wrangler.jsonc`, `.env.example`, README e documentação.
- A árvore atual do repositório **não contém** `supabase/migrations`, `tests/db`, `vite.config.ts` com PWA, nem os módulos locais completos relatados na sessão Claude.
- `src/App.tsx` é uma página de apresentação do produto com lista de 14 módulos e status “Produto em estruturação”; não é CRM funcional, não tem autenticação nem persistência.
- `src/lib/supabase.ts` cria cliente somente se URL e chave pública estiverem configuradas; a existência do cliente não comprova autenticação, schema ou políticas.
- `package.json` atual inclui React 18, Vite 6, TypeScript 5.6, Supabase JS, lucide-react e Recharts.
- A especificação original de 87 KB foi preservada em `docs/archive/ORBITA_DOCUMENTACAO_CENTRAL_2026-12-18.md`. O documento atual é a fonte consolidada, mas o arquivo histórico deve continuar preservado.
- A especificação detalhada do primeiro módulo está em `docs/MODULE_01_CRM.md`; continua em elaboração, não fechada.
- Protótipo de dashboard/CRM discutido anteriormente continua sendo referência visual, não funcionalidade comprovada.

### 12.2 Trabalho local relatado pelo Claude — NÃO TRANSFERIDO
A sessão do Claude de 18/12 relatou um projeto local em `/home/claude/orbita`, criado sem acesso remoto:
- Migration `supabase/migrations/20261218000001_fundacao_multiempresa.sql`, com fundação multiempresa, RLS, memberships/vínculos, funções, convites, integridade e auditoria.
- Testes `tests/db/isolamento.test.ts`: 38/38 aprovados na execução final relatada. Três sabotagens foram executadas e detectadas: leitura aberta, insert aberto e tabela sem RLS; depois o arquivo foi restaurado e 38/38 passaram.
- Frontend React/Vite iniciado, com áreas de auth, empresa, clientes, equipe e início; PWA, cabeçalhos de segurança, limpeza de sessão e configuração de Supabase preparados.
- A própria sessão registrou que `gh`, `psql` e Supabase CLI não estavam instalados; não havia autenticação GitHub; a configuração Supabase CLI estava “NÃO TESTADA”; `wrangler.jsonc` estava “PREPARADA, NÃO IMPLANTADA”.
- O diretório local não foi copiado para o Windows nem enviado ao GitHub naquela sessão. O código não está na árvore atual do repositório.
- A documentação central original foi salva separadamente e agora está arquivada no GitHub. O transcript da sessão confirma a sequência e os resultados, mas não contém necessariamente todos os arquivos-fonte completos.

**Conclusão:** os 38 testes são evidência de uma execução local relatada, não de testes executáveis neste repositório nem de segurança validada no Supabase remoto. Não descartar o trabalho; recuperar os arquivos locais pelo ambiente em que foram criados antes de reimplementar a mesma fundação.

### 12.3 Supabase
- Projeto exclusivo ÓRBITA criado; referência: `eonnueknvkcigonumuxt`.
- API de Dados habilitada.
- Exposição automática de novas tabelas no schema público foi desativada para controlar exposição.
- Configuração de RLS automático para novas tabelas foi tratada durante a criação/configuração do projeto.
- A chave publicável foi fornecida durante a configuração; não armazenar chaves no GitHub nem repetir valores neste documento.
- **Não há evidência de migration do Claude aplicada no projeto remoto**, nem de tabelas, políticas completas, Auth ponta a ponta, Storage ou backups testados.
- A ausência da pasta `supabase/migrations` no GitHub confirma que o SQL local ainda precisa ser recuperado e revisado antes de qualquer aplicação.
- Não aplicar migrations ou alterar autenticação/Storage remoto sem revisar o SQL e obter autorização explícita.

### 12.4 Cloudflare
- Worker independente conhecido: `orbita.orvya.workers.dev`.
- A versão do repositório `camillacunhap/orbita` foi implantada com sucesso após correções, conforme confirmação da Camilla em 18/12/2026.
- O conteúdo atual do `src/App.tsx` é a página de apresentação do ÓRBITA; portanto, o deploy bem-sucedido não significa que o CRM, autenticação ou banco estejam funcionando.
- `wrangler.jsonc` no repositório define o Worker independente e o build estático; verificar configuração no painel antes de novos deploys.
- Variáveis `VITE_*` são incorporadas no build; verificar ambiente e não registrar valores secretos.
- O deploy da página atual é distinto do projeto local de Claude, cujo `wrangler.jsonc` estava apenas preparado e não implantado.
- Não alterar DNS/domínio principal da ORVYA, ORBE ou site institucional.

### 12.5 Reconciliação técnica e próximos passos
1. Preservar a documentação original e a especificação CRM (já arquivadas no GitHub).
2. Recuperar do ambiente local original de Claude os arquivos completos de migration, testes e frontend; não reconstruir por suposição a partir de logs parciais.
3. Comparar esses arquivos com o repositório atual e integrar em branch/commits revisáveis, preservando a página atual e as correções de deploy.
4. Executar novamente build, typecheck e os 38 testes no código efetivamente integrado.
5. Revisar SQL, RLS e Storage; só então planejar aplicação ao projeto Supabase remoto.
6. Confirmar autenticação, configuração de URL/chave pública e fluxo de convite sem expor segredos.
7. Após revisão e autorização, implantar a versão funcional e testar isolamento entre duas empresas no ambiente apropriado.
8. Continuar a especificação dos módulos sem marcar o Módulo 1 como fechado antes da validação da Camilla.

## 13. Critérios transversais de aceite

Tela renderizada não é módulo funcional. Validar conforme aplicável: persistência real; isolamento entre empresas; permissões; validação server-side/banco; histórico/auditoria; erros e recuperação; desktop/mobile; acessibilidade; operação sem integrações; segurança de arquivos e segredos; testes automatizados e ponta a ponta; limites por plano; logs sem dados pessoais desnecessários.

## 14. Fontes externas a revalidar

- Supabase: https://supabase.com/docs
- Cloudflare Workers: https://developers.cloudflare.com/workers/
- Meta WhatsApp Cloud API: https://developers.facebook.com/docs/whatsapp/cloud-api/
- Google Calendar API: https://developers.google.com/calendar/api

Preços, cotas, requisitos e políticas mudam. Registrar data e fonte ao incorporar uma validação.

---

**Regra final:** o ÓRBITA não será reduzido ao primeiro protótipo raso. Esta especificação preserva a visão completa, regras operacionais, decisões e pendências. O MVP será apenas uma fase de entrega da plataforma inteira.
