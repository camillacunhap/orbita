# Módulo 01 — CRM e gestão de clientes

> Documento funcional do primeiro módulo do ÓRBITA. Complementa `docs/PRODUCT_FOUNDATION.md`; não substitui nem reduz a visão da plataforma.  
> Status: especificação em elaboração. Requisitos explícitos são separados de propostas e decisões pendentes.

## 1. Objetivo

Ser a fonte confiável de cadastro e relacionamento da empresa: pessoas, empresas, contatos, vínculos e histórico. O CRM deve funcionar para um profissional autônomo com poucos campos e também para operações B2B com várias pessoas, empresas e papéis.

O CRM não é o funil de vendas. Ele guarda **quem é a pessoa/organização e como se relaciona com a empresa usuária**. A oportunidade guarda **uma negociação específica**. Atendimento guarda **uma conversa ou episódio de suporte/venda**. Proposta guarda **uma oferta comercial**. Esses registros se relacionam sem duplicar o cadastro-base.

## 2. Vocabulário do domínio

| Conceito | Significado funcional |
|---|---|
| Pessoa | Ser humano identificado no sistema, independentemente de ser cliente, lead, decisor ou contato. |
| Organização | Empresa ou entidade com a qual a empresa usuária se relaciona. |
| Vínculo | Relação de uma pessoa com uma organização, com papel e período de validade. |
| Contato | Pessoa ou organização com a qual a empresa usuária mantém relacionamento. Não significa necessariamente cliente pagante. |
| Lead | Contato em processo de qualificação/negociação que ainda não atingiu o marco de cliente definido pelo negócio. |
| Cliente | Situação comercial atribuída conforme regra aprovada; regra registrada atualmente: primeiro pagamento vinculado. |
| Oportunidade | Uma venda/negociação específica, ligada a uma ou mais pessoas/organizações. |
| Pagador | Pessoa ou organização responsável pelo pagamento de uma oportunidade. |
| Decisor | Pessoa que influencia ou aprova a compra. |
| Destinatário | Pessoa que recebe a proposta/comunicação comercial. |

**Regra de integridade:** não criar uma pessoa nova apenas porque ela participa de outra negociação, muda de empresa ou assume outro papel. Criar vínculos/contextos adicionais.

## 2.1 Requisitos CRM registrados no planejamento original

Os códigos abaixo preservam a origem e o estado dos requisitos na documentação central. Não transformar propostas em decisões:

- **CRM-01 — APROVADO:** cadastrar pessoas físicas.
- **CRM-02 — APROVADO:** cadastrar empresas/organizações.
- **CRM-03 — APROVADO:** uma organização pode ter várias pessoas vinculadas (responsáveis, funcionários, compradores e outros contatos).
- **CRM-04 — APROVADO:** uma pessoa pode existir individualmente, sem vínculo empresarial.
- **CRM-05 — APROVADO:** cadastros representam leads, clientes ou outros estados de relacionamento sem criar um segundo cadastro quando lead vira cliente.
- **CRM-06 — APROVADO:** evolução lead→cliente preserva histórico, interações e informações.
- **CRM-07 — APROVADO:** evitar duplicidade de cadastros.
- **CRM-08 — APROVADO:** vínculos pessoa–organização sem complicar o uso solo; campos empresariais opcionais e discretos.
- **CRM-09 — APROVADO:** atender tanto negócios B2C quanto B2B com vários contatos por organização.
- **CRM-10 — APROVADO:** quando chega mensagem de número novo por canal conectado, criar cadastro automaticamente; se número já existe, associar conversa ao cadastro existente.
- **CRM-11 — APROVADO:** IA salva o contato no CRM e atualiza automaticamente campos a partir das respostas do cliente.
- **CRM-12 — PROPOSTA NÃO CONFIRMADA:** identificar campos preenchidos por IA e permitir correção; correção manual não deve ser sobrescrita pela IA.
- **CRM-13 — PROPOSTA NÃO CONFIRMADA:** reconhecer o mesmo número em formatos diferentes.

Outras formas de entrada (digitação, planilha, formulário) foram apontadas como não discutidas no planejamento original; a especificação atual propõe importação e cadastro manual, mas os detalhes continuam sujeitos à validação.

## 3. Princípios de modelagem

1. Pessoa e organização são entidades distintas.
2. Uma organização pode ter muitas pessoas vinculadas.
3. Uma pessoa pode ter vários vínculos organizacionais ao longo do tempo e, se necessário, vínculos simultâneos.
4. Uma pessoa pode também ser contato em contexto pessoal, sem vínculo empresarial.
5. Contato, lead e cliente são classificações/estados do relacionamento com a empresa usuária, não tipos permanentes de pessoa.
6. Oportunidade não deve ser armazenada como um conjunto de campos fixos no cadastro da pessoa.
7. Papéis em uma negociação (destinatário, pagador, decisor, solicitante) pertencem à relação com a oportunidade, pois podem mudar entre vendas.
8. Histórico não deve desaparecer quando um vínculo termina, um cadastro é arquivado ou registros duplicados são mesclados.
9. Dados pertencem ao tenant/empresa usuária; nenhum cadastro é globalmente visível a outras empresas assinantes.
10. A interface deve simplificar a experiência solo sem impedir os relacionamentos mais complexos.

## 4. Estrutura conceitual de dados

Este é um modelo lógico para orientar a implementação. Nomes finais de tabelas/colunas devem ser confirmados na migração e não podem ser tratados como schema já aplicado.

### 4.1 Entidades

- **contacts**: registro de pessoa ou organização, tenant, tipo, nome de exibição, dados principais, status, origem, timestamps e metadados.
- **contact_methods**: telefones, e-mails e outros meios de contato normalizados, com tipo, valor original, valor normalizado, principal/verificado e origem.
- **organizations**: dados específicos de organização (razão/nome, nome fantasia, identificadores fiscais quando aplicável).
- **person_organization_links**: pessoa, organização, cargo/função, departamento, início/fim do vínculo, status e fonte.
- **contact_relationships**: relações contextuais adicionais entre registros, quando necessárias e autorizadas pelo modelo.
- **contact_tags**: etiquetas por empresa.
- **contact_notes**: notas internas com autoria e data.
- **contact_timeline / audit_events**: eventos de criação, alteração, vínculo, mesclagem, conversão, arquivamento e atividades relacionadas.
- **opportunities**: entidade do módulo 02, com referências aos contatos envolvidos.
- **opportunity_participants**: papel de cada pessoa/organização em uma oportunidade (destinatário, pagador, decisor, solicitante, contato principal etc.).
- **payments**: registros de pagamento vinculados à oportunidade; fonte manual ou integração futura.

### 4.2 Regras técnicas transversais

- Todas as entidades empresariais têm identificador do tenant e RLS explícita.
- Relacionamentos também precisam validar tenant; não basta proteger apenas a tabela principal.
- IDs não são prova de autorização.
- Telefone/e-mail normalizados ajudam a encontrar possíveis duplicados, mas não são prova suficiente de identidade.
- Não aplicar unicidade global de e-mail/telefone entre pessoas: familiares, recepções e contatos compartilhados podem usar o mesmo dado.
- Preferir unicidade contextual e tratamento de conflito no fluxo, a definir na modelagem final.
- Dados sensíveis ou fiscais só devem ser coletados quando necessários ao uso e com acesso restrito.
- Toda operação de merge deve ser transacional, auditada e reversível por procedimento administrativo quando tecnicamente possível.

## 5. Cadastro de pessoa

### Campos candidatos

**Mínimos para cadastro rápido**
- Nome de exibição (obrigatório).
- Tipo de registro: pessoa ou organização.
- Pelo menos um meio de contato é recomendado, não necessariamente obrigatório em todos os segmentos.
- Origem do cadastro: manual, importação, atendimento, integração ou IA.
- Responsável interno, se a empresa usar atribuição.

**Opcionais / configuráveis**
- Nome completo.
- Telefone(s), com país/DDD e extensão quando aplicável.
- E-mail(s).
- CPF ou outro identificador, somente quando necessário e com justificativa.
- Data de nascimento, endereço, observações.
- Etiquetas, segmento, origem/campanha.
- Preferência de canal e consentimentos aplicáveis.

**Para organização**
- Nome de exibição/nome fantasia.
- Razão social e identificador fiscal, se aplicável.
- Endereço e canais gerais.
- Pessoas de contato relacionadas.
- Observações e etiquetas.

Não tornar todos os campos obrigatórios por padrão. O onboarding deve permitir cadastro rápido e evolução posterior.

## 6. Fluxos principais

### 6.1 Criar pessoa manualmente
1. Usuário escolhe adicionar pessoa.
2. Informa nome e, se disponível, telefone/e-mail.
3. Sistema normaliza os dados e verifica possíveis correspondências dentro da empresa atual.
4. Se houver correspondência provável, apresenta opções: abrir cadastro existente, continuar como novo ou revisar duplicidade.
5. Usuário confirma.
6. Registro é criado com origem e autoria.
7. Sistema registra evento na linha do tempo.

### 6.2 Criar organização e vincular pessoas
1. Usuário cria organização.
2. Pode adicionar pessoas de contato existentes ou cadastrar novas.
3. Para cada vínculo, informa cargo/papel opcional e período de início.
4. A pessoa permanece um único cadastro, mesmo que esteja ligada a outras organizações.
5. O sistema registra a criação/alteração do vínculo no histórico.

### 6.3 Pessoa muda de empresa
1. Usuário encerra o vínculo antigo preenchendo data final.
2. O vínculo anterior permanece consultável no histórico.
3. Usuário cria vínculo com a nova organização.
4. O cadastro da pessoa, conversas e oportunidades anteriores permanecem intactos.
5. Não transferir automaticamente oportunidades ou histórico para a nova organização.
6. Se uma oportunidade estiver em andamento, usuário revisa os participantes e decide se atualiza o vínculo daquela negociação.

### 6.4 Situação da pessoa vinculada a uma organização-cliente — PENDENTE

A documentação original deixou três alternativas sem decisão:

- **A — situação individual:** cada pessoa vinculada mantém sua própria situação de lead/cliente. É flexível, mas pode inflar contagens e alertas.
- **B — situação só na organização:** pessoas vinculadas são contatos sem situação própria. Simplifica relatórios, mas limita uma pessoa que também possa ser lead/cliente por conta própria.
- **C — contato por padrão, situação própria opcional:** pessoas vinculadas começam como contatos (fora de contagens/alertas) e podem receber situação própria quando necessário.

A alternativa C foi uma inclinação sugerida por Claude, não uma decisão da Camilla. Manter como pendência.

### 6.5 Pessoa atua em contexto pessoal e empresarial
- O cadastro da pessoa é único dentro da empresa usuária.
- Oportunidades e atendimentos devem manter o contexto em que ocorreram.
- Uma conversa pessoal não deve ser automaticamente anexada a uma negociação B2B.
- Interface deve permitir identificar claramente o contexto e a organização relacionada.

### 6.6 Converter lead em cliente
- **Regra registrada pela Camilla (CRM-RN-01, rascunho):** o primeiro pagamento registrado é o marco para o lead passar a cliente.
- Na primeira versão, o pagamento é lançado manualmente pelo atendente na oportunidade/negócio (exemplo discutido: sinal via Pix); integração com meios de pagamento fica para etapa futura.
1. O atendente registra o pagamento e o vincula à oportunidade.
2. O sistema aplica a regra do primeiro pagamento e atualiza a situação do relacionamento sem criar outro cadastro.
3. Registra data, oportunidade, pagamento de referência, valor, responsável pelo lançamento e origem.
4. Uma segunda venda da mesma pessoa é uma nova oportunidade ligada ao mesmo cadastro; a pessoa continua cliente.
5. Estorno/cancelamento: comportamento ainda pendente; não reverter automaticamente sem regra aprovada.
6. **PENDENTE:** confirmar se a regra de conversão pode ser configurada por empresa (ex.: primeira consulta ou assinatura de contrato em outros segmentos).

## 7. Detecção de duplicados e mesclagem

### 7.1 Sinais para sugerir possível duplicidade
- Telefone igual após normalização internacional.
- E-mail igual após normalização (trim e comparação sem distinção de maiúsculas).
- Identificador fiscal igual, quando coletado e permitido.
- Nome semelhante combinado com outro sinal.

Nome igual sozinho não deve bloquear cadastro. Telefone/e-mail compartilhados não devem provocar mesclagem automática.

### 7.2 Experiência de revisão
Exibir os dois cadastros lado a lado, com:
- Nome e tipo de registro.
- Telefones/e-mails e indicação de verificação.
- Organização e vínculos ativos/anteriores.
- Oportunidades, atendimentos, propostas, pagamentos e arquivos relacionados.
- Data de criação e origem.
- Campos divergentes.

A pessoa usuária escolhe o cadastro principal e revisa conflitos campo a campo. Não sobrescrever silenciosamente valores.

### 7.3 Mesclagem
**Proposta de comportamento, sujeita à validação:**
1. Exigir permissão específica e confirmação explícita.
2. Definir cadastro sobrevivente (principal) e cadastro absorvido.
3. Transferir/reassociar referências dependentes sem perder autoria, datas ou IDs históricos necessários.
4. Deduplicar meios de contato sem apagar a origem.
5. Preservar todos os vínculos e seus períodos.
6. Preservar timeline, notas, oportunidades, atendimentos, propostas, arquivos e pagamentos.
7. Registrar evento de merge com operador, data, motivo, IDs de origem/destino e campos escolhidos.
8. Marcar cadastro absorvido como mesclado/inativo, sem apagá-lo fisicamente de imediato.
9. Bloquear merge entre tenants.
10. Disponibilizar procedimento de desfazer/reparar, se possível, ou reversão administrativa auditada.

**Nunca:** apagar o registro duplicado antes de reassociar e validar todas as referências; mesclar automaticamente por telefone; combinar informações conflitantes sem revisão.

## 8. B2B: destinatário, pagador e decisor

Cada oportunidade deve poder ter participantes diferentes:
- Organização compradora/contratante.
- Contato que solicita informações.
- Destinatário da proposta.
- Decisor/aprovador.
- Pagador (pessoa ou organização).
- Contato operacional para execução.

Esses papéis são independentes e podem apontar para a mesma pessoa, para pessoas diferentes ou para uma organização. O sistema deve permitir papel principal e múltiplos participantes, com vigência quando aplicável.

**Relatórios:** receita é atribuída à oportunidade e ao pagador/conta definido na regra comercial; nunca contar automaticamente cada pessoa vinculada à empresa como cliente pagante. A definição de “faturamento por cliente” precisa permitir distinguir empresa contratante, pagador e contato.

## 9. Arquivamento, exclusão e LGPD

- Arquivar é ocultar da operação cotidiana sem apagar histórico.
- Desativar vínculo não exclui pessoa nem organização.
- Exclusão deve considerar obrigações legais, dados em outros contextos, referências financeiras e solicitações de titulares.
- Excluir uma organização não deve apagar automaticamente pessoas que também existem em outros contextos.
- Antes de excluir, mostrar consequências e dependências.
- Exportação e atendimento a solicitações LGPD devem ser auditáveis.
- Definir retenção, anonimização, bloqueio e exclusão definitiva com orientação jurídica antes da produção.
- Não prometer exclusão imediata de registros que precisam ser retidos por obrigação legal.

## 10. Importação de planilhas

Fluxo proposto:
1. Enviar CSV/XLSX.
2. Escolher tipo de registros (pessoas/organizações) ou detectar com revisão.
3. Mapear colunas para campos do ÓRBITA.
4. Pré-visualizar linhas e erros.
5. Detectar duplicidades potenciais.
6. Escolher atualizar, ignorar, criar ou revisar conflitos.
7. Confirmar importação.
8. Mostrar resumo: criados, atualizados, ignorados e com erro.
9. Registrar usuário, data, arquivo de origem e resultado.
10. Não executar importação parcial silenciosa sem relatório.

## 11. Telas e componentes

### 11.1 Lista de contatos
- Busca por nome, telefone, e-mail e organização.
- Filtros: tipo (pessoa/organização), status (lead/cliente/arquivado), responsável, etiqueta, origem, vínculo ativo.
- Ordenação por nome, atualização e criação.
- Ações: abrir, editar, arquivar, restaurar, exportar (conforme permissão).
- Indicadores separados: pessoas, organizações, leads e clientes; não somar categorias incompatíveis.

### 11.2 Detalhe da pessoa
- Cabeçalho com nome, status, responsável e ações.
- Meios de contato.
- Vínculos atuais e anteriores com organizações.
- Linha do tempo unificada com filtros por tipo.
- Oportunidades e propostas relacionadas.
- Atendimentos e arquivos relacionados.
- Notas internas e etiquetas.
- Contextos pessoal/profissional identificados.

### 11.3 Detalhe da organização
- Dados principais.
- Pessoas de contato e seus papéis.
- Histórico de vínculos.
- Oportunidades e propostas da organização.
- Pagamentos e indicadores, conforme permissão.
- Linha do tempo.

### 11.4 Cadastro/edição
- Formulário progressivo.
- Campos essenciais primeiro.
- Sugestões de duplicidade antes de salvar.
- Origem de dados IA/importação identificada.
- Em conflito, preservar valor manual e pedir revisão.

### 11.5 Revisão de duplicidade
- Comparação lado a lado.
- Seleção de cadastro principal.
- Resolução de campos conflitantes.
- Prévia dos registros relacionados que serão preservados.
- Confirmação final e recibo de auditoria.

### 11.6 Mobile
- Busca acessível e ação rápida “Adicionar”.
- Lista em cartões compactos.
- Detalhe por seções recolhíveis.
- Ações primárias alcançáveis com uma mão.
- Mesclagem/importação complexas podem usar fluxo em etapas, sem exigir desktop para consulta/edição comum.

## 12. Permissões e auditoria

Permissões candidatas:
- Ver contatos.
- Criar contatos.
- Editar contatos.
- Arquivar/restaurar.
- Importar/exportar.
- Gerenciar vínculos organizacionais.
- Revisar duplicidades.
- Mesclar cadastros.
- Ver dados financeiros relacionados.

A matriz final de papéis será definida no módulo 10. Ações críticas (merge, exclusão, exportação e mudança de dados sensíveis) devem gerar auditoria. Restringir dados financeiros e pessoais conforme necessidade.

## 13. Busca, filtros e qualidade de dados

- Busca deve ser limitada ao tenant e às permissões do usuário.
- Normalizar telefone para comparação, preservando valor formatado para exibição.
- Busca de e-mail sem distinção de maiúsculas.
- Paginação e ordenação no servidor para grandes volumes.
- Não revelar existência de cadastro de outra empresa.
- Não usar dados de tenants diferentes para sugestão de duplicidade.
- Tratar acentos e variações de nome na busca, sem considerar similaridade como identidade confirmada.

## 14. Estados e exceções

- Lista vazia: explicar como adicionar primeiro contato.
- Sem resultados: oferecer limpar filtros.
- Possível duplicado: alertar sem bloquear automaticamente.
- Contato sem telefone/e-mail: permitir se regra do segmento aceitar.
- Contato compartilhado: permitir telefone/e-mail repetido com revisão contextual.
- Vínculo encerrado: mostrar como histórico, não como vínculo atual.
- Cadastro mesclado: redirecionar para registro principal e manter referência auditável.
- Sem permissão: ocultar ações e explicar acesso necessário.
- Sessão expirada: não manter dados privados em cache acessível a outro usuário.
- Falha de rede: não confirmar operação até persistência ser validada.
- Falha parcial de importação: apresentar linhas rejeitadas e motivo.
- Exclusão com dependências: bloquear ou oferecer fluxo de tratamento, conforme regra legal/comercial.

## 15. Critérios de aceite

O módulo não será considerado pronto apenas porque as telas existem. Deve passar, no mínimo, pelos testes abaixo:

1. Criar pessoa e organização em uma empresa e consultar os registros.
2. Duas empresas diferentes não conseguem listar, abrir, editar ou inferir cadastros uma da outra, mesmo manipulando IDs.
3. Criar várias pessoas vinculadas a uma organização.
4. Vincular uma pessoa existente a outra organização sem duplicar pessoa.
5. Encerrar vínculo antigo e criar novo, preservando o histórico.
6. Manter contexto pessoal e profissional sem misturar oportunidades/atendimentos.
7. Cadastrar telefone em formatos diferentes e sinalizar possível duplicidade.
8. Permitir telefone compartilhado sem mesclagem automática.
9. Mesclar duplicados preservando todas as referências e trilhas de auditoria.
10. Impedir merge entre tenants.
11. Registrar pagamento e aplicar regra de conversão sem criar outro cadastro.
12. Distinguir destinatário, pagador e decisor em uma oportunidade.
13. Não contar contato B2B como cliente pagante sem regra de conversão.
14. Arquivar e restaurar sem perder histórico.
15. Importar planilha com pré-visualização, conflitos e relatório de resultado.
16. Busca, filtros e paginação respeitam permissões.
17. Interface utilizável em celular e desktop.
18. Estados de erro/rede não exibem sucesso antes da confirmação do banco.
19. Operações críticas registram autor, data e detalhes suficientes para auditoria.
20. Exportação e exclusão respeitam política de dados e LGPD aprovada.

## 16. Decisões ainda necessárias

Não preencher por suposição. Resolver durante a revisão deste módulo:
1. Um mesmo e-mail/telefone pode pertencer a mais de uma pessoa? (recomendação: sim, com alerta contextual).
2. Pessoa e organização terão um cadastro unificado com tipo ou tabelas-base separadas? (modelo físico pendente).
3. Como classificar lead/cliente: por oportunidade, por relacionamento geral ou ambos?
4. O primeiro pagamento converte automaticamente mesmo se for sinal, parcial ou reembolsável?
5. O que fazer após estorno ou cancelamento?
6. A mesclagem pode ser desfeita pela interface ou somente por suporte/auditoria?
7. Quais campos são obrigatórios em cada segmento?
8. Quais identificadores fiscais serão suportados e em quais países?
9. Quais dados podem ser exportados por cada papel?
10. Quais prazos e fundamentos de retenção/exclusão serão adotados?

## 17. Dependências

- Módulo 02: oportunidades e participantes.
- Módulo 03: atendimentos e histórico de conversas.
- Módulo 04: propostas e destinatários.
- Módulo 09: documentos/arquivos.
- Módulo 10: permissões.
- Módulo 11: definições de cliente e receita.
- Módulo 12: entrada de contatos via canais/importações.
- Módulo 14: campos e regras por empresa.

**Próxima etapa de trabalho:** revisar e fechar as decisões do modelo de contato e dos papéis B2B; em seguida, transformar esta especificação em esquema/migrations e fluxos de interface, somente após reconciliar o trabalho local do Claude com o repositório e verificar o estado real do Supabase.
