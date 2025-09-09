# Boss Automotive – AI CRM MVP

Production-ready SaaS CRM for mechanic workshops.

## Monorepo Structure

- `apps/web` – React (Vite, PWA, branding)
- `apps/api` – Node.js/Express/Prisma (Postgres, Stripe, Twilio/SendGrid, S3)
- `packages/ui` – Shared UI components/theme
- `packages/types` – Shared TypeScript types
- `infra/terraform` – AWS Sydney infra (RDS, S3, ECS, Stripe webhook)
- `infra/docker` – Dockerfiles, docker-compose
- `docs` – Branding, dev guides, API docs
- `public/assets/logo.png` – Logo file

## Branding

- Logo: `/public/assets/logo.png`
- Colors: Red (#E53935), Orange (#FF6F00), Blue (#0D47A1), White
- Font: Inter, modern Apple-like sans-serif

## Getting Started

```sh
pnpm install
docker-compose up --build
# Or run apps/web and apps/api individually
```

See `/docs/BRANDING.md` for details.