# ÓRBITA — Orvya

Plataforma SaaS multiempresa de gestão inteligente de clientes e negócios para pequenas empresas e empreendedores.

**Especificação do produto:** [docs/PRODUCT_FOUNDATION.md](docs/PRODUCT_FOUNDATION.md)  
**Módulo 01 — CRM:** [docs/MODULE_01_CRM.md](docs/MODULE_01_CRM.md)

## O que já está no repositório

- Workspace visual responsivo com navegação entre áreas.
- Dashboard inicial com indicadores demonstrativos.
- CRM demonstrativo com cadastro e edição de pessoas/empresas, busca, filtros e exportação CSV.
- Aviso explícito de demonstração: registros ficam no armazenamento local do navegador e não são sincronizados com Supabase.
- Documentação de produto, decisões e estado técnico.

## Estado importante

A interface atual é o primeiro protótipo navegável, não uma versão pronta para clientes. Os módulos de funil, atendimento, agenda, tarefas, propostas, automações, IA e relatórios ainda são espaços de interface, não operações implementadas.

**Ainda não estão conectados:** autenticação real, banco de dados Supabase, isolamento multiempresa em produção, Storage, WhatsApp, integrações, pagamentos ou permissões efetivas. Os dados exibidos são fictícios.

Não inserir dados reais de clientes nesta demonstração.

## Stack

- React + TypeScript + Vite
- Supabase JS (cliente preparado, conexão ainda não habilitada)
- Cloudflare Workers Static Assets

## Desenvolvimento

```bash
npm install
npm run dev
npm run build
```

Configure `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` apenas quando a estrutura remota e as políticas RLS tiverem sido revisadas. Nunca coloque `service_role` ou secret keys no frontend ou no GitHub.

## Documentação e segurança

- [Fundação do produto](docs/PRODUCT_FOUNDATION.md)
- [Especificação do CRM](docs/MODULE_01_CRM.md)
- [Documentação central original arquivada](docs/archive/ORBITA_DOCUMENTACAO_CENTRAL_2026-12-18.md)

A prioridade seguinte é recuperar e reconciliar a fundação multiempresa e os testes locais relatados pelo Claude antes de aplicar migrations ao Supabase ou habilitar dados reais.
