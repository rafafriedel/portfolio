# Portfólio Profissional — Rafael Friedel

Portfólio em Next.js com foco em posicionamento como Desenvolvedor Front-End, com versão bilíngue (PT/EN), estudos de caso e experiência em e-commerce corporativo.

## Como rodar

```bash
npm install
npm run dev
```

Acesse: http://localhost:3000

## Estrutura principal

- `src/app/page.tsx`: entrada da home
- `src/components/portfolio/portfolio-page.tsx`: UI principal do portfólio
- `src/app/case-studies/[slug]/page.tsx`: páginas de case studies
- `src/components/portfolio/case-study-page.tsx`: layout dos estudos de caso
- `src/data/portfolio-content.ts`: conteúdo PT/EN centralizado
- `src/app/layout.tsx`: metadata + Open Graph
- `src/app/sitemap.ts` e `src/app/robots.ts`: SEO técnico
- `public/projects/*.svg`: capas visuais de projetos
- `public/cv-rafael-friedel-pt.pdf`: currículo PT-BR para download
- `public/cv-rafael-friedel-en.pdf`: currículo EN para download
- `content/cv/*.txt`: fonte dos currículos (fora de `public/`, não é servida)
- `src/app/api/whatsapp/route.ts`: redireciona para o WhatsApp sem expor o número no código
- `src/lib/use-locale.ts`: idioma (PT/EN) compartilhado entre as páginas

## WhatsApp

O número fica só na variável de ambiente `WHATSAPP_NUMBER` (dígitos com DDI e DDD, ex.: `55479XXXXXXXX`).
Localmente, crie `.env.local` a partir de `.env.example`. Na Vercel, cadastre em
*Settings → Environment Variables*. Sem a variável, o botão volta para a seção de contato.

> O número não aparece no HTML, no JavaScript nem no repositório, mas quem abre a conversa no WhatsApp vê o número normalmente.

## Build e lint

```bash
npm run build
npm run lint
```

## Utilitário

Para regenerar os PDFs a partir de `content/cv/*.txt` (formato descrito no topo de `scripts/generate-cv-pdf.mjs`):

```bash
npm run generate:cv-pdf
```
