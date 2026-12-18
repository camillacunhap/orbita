# ÓRBITA — Orvya

Plataforma SaaS multiempresa de gestão inteligente de clientes e negócios para pequenas empresas e empreendedores.

**A especificação oficial do produto está em [docs/PRODUCT_FOUNDATION.md](docs/PRODUCT_FOUNDATION.md).** Ela consolida decisões aprovadas, pendências e limites do escopo. Não tratar telas demonstrativas ou dados fictícios como funcionalidades entregues.

## Princípios
- Produto independente de ORBE e Cliente em Dia; não importar código, banco ou funcionalidades implementadas desses projetos.
- Isolamento absoluto entre empresas, garantido no PostgreSQL por RLS e Storage.
- Funciona sem canais conectados; WhatsApp é integração opcional.
- Experiência completa desktop e mobile, com PWA.
- Especificar os 14 módulos antes de definir o MVP ou iniciar implementação funcional.
- Orçamento e disponibilidade de data exigem aprovação humana; demais autonomias da IA ainda serão especificadas.

## Stack aprovada
- React + TypeScript + Vite
- Tailwind CSS + shadcn/ui
- Supabase: PostgreSQL + Auth
- Cloudflare Workers com Static Assets
- PWA

## Desenvolvimento
```bash
npm install
npm run dev
npm run build
```

Configure `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` no ambiente de build. A chave publicável/anon é apropriada para o frontend quando RLS está corretamente configurado. Nunca coloque `service_role` ou secret keys no frontend ou no GitHub.

## Estado
A interface publicada anteriormente é apenas um scaffold demonstrativo, com dados fictícios. Não é a entrega funcional do ÓRBITA. Consulte a documentação antes de implementar qualquer módulo.
