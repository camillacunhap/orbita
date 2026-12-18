# ÓRBITA
Plataforma SaaS de gestão empresarial da Orvya.

## Stack
- React + TypeScript + Vite
- Supabase Auth + PostgreSQL + Row Level Security
- Interface responsiva, preparada para PWA

## Desenvolvimento
`npm install`
`npm run dev`

Copie `.env.example` para `.env.local` e configure `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`.

Nunca publique a chave `service_role` no frontend ou no GitHub.

## Segurança multiempresa
A aplicação usará organizações, membros e políticas RLS. Toda informação empresarial deve ser protegida por vínculo do usuário à empresa.
