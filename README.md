# Portfólio Profissional — Rafael Friedel

Portfólio em Next.js com foco em posicionamento como Front-End Engineer, com versão bilíngue (PT/EN), estudos de caso e experiência em e-commerce corporativo.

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

## Build e lint

```bash
npm run build
npm run lint
```

## Utilitário

Para regenerar os PDFs a partir dos arquivos `.txt`:

```bash
npm run generate:cv-pdf
```
