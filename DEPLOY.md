# Deploying Crea to Vercel

## Before you deploy — set up a PostgreSQL database

Vercel's filesystem is read-only, so the local SQLite database won't work.
You need a free PostgreSQL database. Recommended options:

**Option A — Vercel Postgres (easiest)**
1. Go to your Vercel project → Storage → Create Database → Postgres
2. Copy the `DATABASE_URL` connection string

**Option B — Neon (free tier)**
1. Sign up at https://neon.tech
2. Create a project → copy the connection string

---

## Deployment steps

### 1. Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/crea.git
git push -u origin main
```

### 2. Import into Vercel
1. Go to https://vercel.com → New Project
2. Import your GitHub repository
3. Framework: **Next.js** (auto-detected)

### 3. Add environment variables in Vercel Dashboard
Go to: Project → Settings → Environment Variables

Add all of these:

| Variable | Value |
|---|---|
| `DATABASE_PROVIDER` | `postgresql` |
| `DATABASE_URL` | Your PostgreSQL connection string |
| `NEXTAUTH_SECRET` | A random 32-char string (generate at https://generate-secret.vercel.app/32) |
| `NEXTAUTH_URL` | `https://your-app.vercel.app` (your actual Vercel URL) |
| `OPENROUTER_API_KEY` | `sk-or-v1-aacb8442...` |

### 4. Deploy
Click **Deploy**. Vercel will run `npm install` then `npm run build` automatically.

### 5. Run database migration (one time)
After first deploy, open Vercel → Functions → Terminal (or use Vercel CLI):
```bash
npx prisma migrate deploy
# or if no migrations exist:
npx prisma db push
```

### 6. Create the admin account (one time)
In Vercel terminal or locally with production DATABASE_URL:
```bash
npx ts-node prisma/seed.ts
```
This creates the admin account: ceo@crea.com

---

## Local development (unchanged)
```bash
npm install
npm run dev
```
This uses SQLite locally — no setup needed.

---

## Environment variable summary

| Variable | Local (.env / .env.local) | Vercel Dashboard |
|---|---|---|
| `DATABASE_PROVIDER` | `sqlite` | `postgresql` |
| `DATABASE_URL` | `file:./dev.db` | PostgreSQL URL |
| `NEXTAUTH_SECRET` | any string | strong random string |
| `NEXTAUTH_URL` | `http://localhost:3000` | `https://your-app.vercel.app` |
| `OPENROUTER_API_KEY` | your key | same key |
