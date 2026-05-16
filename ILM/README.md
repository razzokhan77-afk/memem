# ILM – Global Digital Book Store Platform

Production-ready monorepo scaffold for a digital book marketplace.

## Apps
- `apps/api`: Node.js + Express + TypeScript + Prisma + PostgreSQL + Redis + S3 + Stripe
- `apps/web`: Next.js + TypeScript + Tailwind CSS
- `apps/mobile`: Flutter mobile client

## Local setup
```bash
cp .env.example apps/api/.env
cp .env.example apps/web/.env.local
docker compose up -d
npm install
npm --workspace apps/api run prisma:migrate
npm run dev:api
npm run dev:web
```

Flutter:
```bash
cd apps/mobile
flutter pub get
flutter run --dart-define API_URL=http://localhost:4000/api/v1
```

## Security checklist
- Rotate all secrets per environment.
- Use private S3 bucket and presigned URLs only.
- Configure Stripe webhooks in production.
- Set `CORS_ORIGINS` to trusted origins only.
- Run `npm audit`, SAST, dependency scanning, and container scanning in CI.

## Deployment
- Web: Vercel; set `NEXT_PUBLIC_API_URL`.
- API: AWS ECS/App Runner, Railway, or Render; run migrations before release.
- DB: managed PostgreSQL with backups and PITR.
- Redis: managed Redis/ElastiCache.
- Storage: private AWS S3 bucket.
