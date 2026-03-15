# Setup — Run These Commands First

The "Something went wrong" auth error happens because the database hasn't been created yet.
Run these 4 commands in order from the project folder:

```bash
# 1. Install all dependencies
npm install

# 2. Generate the Prisma client (required after npm install)
npx prisma generate

# 3. Create the SQLite database and push the schema
npx prisma db push

# 4. Start the dev server
npm run dev
```

Then open http://localhost:3000

## Environment variables (.env.local)
Already configured for local dev. For production, update:
- DATABASE_URL → your PostgreSQL connection string
- NEXTAUTH_SECRET → a strong random secret (openssl rand -base64 32)
- NEXTAUTH_URL → your production domain

## User flow
1. Visit / → landing page
2. Click Sign Up → create account → auto-redirects to /dashboard
3. Dashboard shows 3 format cards
4. Click a card → opens /chat/[format] — the script generator chat
