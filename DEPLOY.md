# Deploy Halo live (professional launch)

**Brand locked:** Halo  
**Partner:** Diligent Dev  
**Owner:** Mhlengi Dlamini (Diligent Dev)  
**Original repo:** Wonder Mkhize  
**Goal:** public live product that makes money (Plus / Pro / Sparks)

## 1. Web (Vercel — recommended)

```powershell
cd web
npm install
npm run build
```

Then:

```powershell
npx vercel
```

Or connect the GitHub/Origin repo to Vercel → Root Directory: `web`.

### Environment variables

Copy from `web/.env.example`:

- `NEXT_PUBLIC_APP_URL`
- `STRIPE_SECRET_KEY` + `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` (payments)
- `OPENAI_API_KEY` (optional AI upgrade)

## 2. Turn on real payments

1. Create Stripe products matching Halo Plus, Pro, Sparks packs  
2. Replace stub in `web/src/app/api/billing/checkout/route.ts` with Checkout Sessions  
3. Add webhook for subscription + Spark wallet credit  

## 3. Mobile (after web is live)

```powershell
cd web
$env:CAPACITOR_SERVER_URL="https://your-domain.com"
npx cap sync
npx cap open android
```

Point Capacitor `server.url` at production — same Next.js app.

## 4. Launch checklist

- [ ] Custom domain + HTTPS  
- [ ] Stripe live mode  
- [ ] Cookie auth on real domain (`secure: true`)  
- [ ] Privacy / Terms pages  
- [ ] Age gate (18+)  
- [ ] Report / block on Live  
- [ ] Diligent Dev logo + partner footer on all marketing pages  
- [ ] `/monitor` for ops — set `MONITOR_KEY` in production  

## Revenue live day-one

| Stream | Where |
|--------|--------|
| Halo Plus / Pro | `/pricing` |
| Sparks packs | `/pricing` + Live rooms |
| Likes You paywall | `/likes` |
