# WANYBALL — Digital Universe

Personal website and creative portfolio of Renan Soares.

## Stack

- Next.js 15 + React 19
- TypeScript
- Tailwind CSS v4
- Framer Motion
- Lucide React

## Getting started

Requirements: Node.js 20.9+ (Node.js 22 LTS recommended).

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Validation

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Before production

- Replace the temporary metadataBase URL in `src/app/layout.tsx` with the final domain.
- Replace the placeholder email in `src/components/site.tsx`.
- Review all personal copy and project descriptions.
- Add a real Open Graph image and favicon.
- Configure the final custom domain in Vercel.
- Add a privacy policy if analytics, forms, or tracking are introduced.

No backend or secrets are required for the initial static portfolio.