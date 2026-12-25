# Halo — dating platform (live + deploy ready)

**Brand:** Halo (locked — do not rename)  
**Partner / company:** Diligent Dev  
**Owner & partner:** Mhlengi Dlamini (Diligent Dev)  
**Original repository:** Wonder Mkhize  

Built to go **live**, look **professional**, and **make money**.

## Credits

| Person | Role |
|--------|------|
| **Mhlengi Dlamini** | Owner & partner — Diligent Dev |
| **Wonder Mkhize** | Original dating-app repository / foundation |

See in-app: `/about`

## Make money

| Product | Price (ZAR) | Unlock |
|---------|-------------|--------|
| Halo Free | R0 | Discover, limited likes |
| Halo Plus | R149/mo | Likes You, unlimited likes, Boost |
| Halo Pro | R249/mo | Live unlimited, creator tools |
| Sparks packs | R29–R249 | Tips in Live rooms |

See `/pricing` and `DEPLOY.md`.

## Run locally

```powershell
cd web
npm install
npm run dev
```

http://localhost:3000

## Key routes

- `/` — marketing  
- `/about` — credits & ownership  
- `/discover` — prompt likes + AI  
- `/live` — video match + live rooms  
- `/likes` — paywalled Likes You  
- `/pricing` — subscriptions + Sparks  
- `/monitor` — Diligent Dev ops (Live, reports, members, revenue)  

## Deploy

Read **[DEPLOY.md](./DEPLOY.md)** for Vercel + Stripe + mobile.
