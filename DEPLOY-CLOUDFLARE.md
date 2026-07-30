# Deploy to Cloudflare (Git — Recommended)

Full Next.js app with **lead API**, **MongoDB**, and **admin dashboard** — deployed via Cloudflare Workers + OpenNext.

## One-time setup

### 1. MongoDB Atlas (free tier)

1. Create account at [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Create a free cluster
3. **Database Access** → Add user with password
4. **Network Access** → Allow `0.0.0.0/0` (required for Cloudflare Workers)
5. Copy connection string → `mongodb+srv://user:pass@cluster.mongodb.net/medicare-leads`

### 2. Push to GitHub

Repo: **https://github.com/sukeshkotiaan/65plushealthassist**

```bash
cd platform
git add .
git commit -m "Medicare lead gen platform with Cloudflare OpenNext"
git push -u origin main
```

### 3. Connect Cloudflare Workers (Git deploy)

1. Log in to [Cloudflare Dashboard](https://dash.cloudflare.com)
2. Go to **Workers & Pages** → **Create** → **Connect to Git**
3. Select **GitHub** → authorize → choose repo **`65plushealthassist`**
4. Configure build:

| Setting | Value |
|---------|-------|
| **Project name** | `65plushealthassist` |
| **Production branch** | `main` |
| **Build command** | `npx opennextjs-cloudflare build` |
| **Deploy command** | `npx opennextjs-cloudflare deploy` |
| **Root directory** | `/` (repo root is the app) |

5. **Environment variables** (Settings → Variables and Secrets):

| Variable | Type | Value |
|----------|------|-------|
| `MONGODB_URI` | Secret | Your Atlas connection string |
| `ADMIN_API_KEY` | Secret | Random secure string |
| `NEXT_PUBLIC_SITE_URL` | Plain | `https://65plushealthassist.com` |
| `NEXT_PUBLIC_PHONE_NUMBER` | Plain | `18583638275` |
| `NEXT_PUBLIC_PHONE_DISPLAY` | Plain | `1-858-363-8275` |
| `NEXT_PUBLIC_GTM_ID` | Plain | Your GTM ID (optional) |
| `NEXT_PUBLIC_GA_ID` | Plain | Your GA4 ID (optional) |

6. **Create R2 bucket** (for caching — required by wrangler.jsonc):
   ```bash
   npx wrangler r2 bucket create 65plushealthassist-cache
   ```

7. Deploy — Cloudflare builds automatically on every push to `main`.

### 4. Custom domain

1. Workers & Pages → **65plushealthassist** → **Settings** → **Domains & Routes**
2. Add **`65plushealthassist.com`** and **`www.65plushealthassist.com`**
3. Update DNS at your registrar (Cloudflare will show required records)

---

## Deploy from your Mac (alternative)

```bash
cd platform
npx wrangler login          # one-time browser auth
npx wrangler r2 bucket create 65plushealthassist-cache
cp .dev.vars.example .dev.vars   # fill in MONGODB_URI
npm run deploy
```

---

## Verify after deploy

- [ ] Homepage loads at your Workers URL
- [ ] Quiz form submits (check MongoDB Atlas → Collections → `leads`)
- [ ] `/admin` loads with your `ADMIN_API_KEY`
- [ ] Click-to-call works on mobile

---

## Troubleshooting

| Issue | Fix |
|-------|-----|
| Build fails on Cloudflare | Ensure Node.js version **20+** in build settings |
| Lead form 500 error | Check `MONGODB_URI` secret; allow `0.0.0.0/0` in Atlas |
| R2 bucket error | Run `wrangler r2 bucket create 65plushealthassist-cache` |
| Worker size limit | Upgrade to Workers Paid plan ($5/mo) if bundle > 3MB free limit |

---

## Manual ZIP upload (static only — no API)

If you only need the frontend without lead capture API:

```bash
npm run build:cloudflare
# Upload cloudflare-upload.zip to Cloudflare Pages
```

Use Git deploy above for the **full** system.
