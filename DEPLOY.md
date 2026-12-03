# Deploying to Vercel (www.mgrsglobal.com)

## 1. Push the code
Push this repo to GitHub (private is fine).

## 2. Import into Vercel
1. vercel.com → **Add New… → Project** → import the repo.
2. Framework preset: **Next.js** (auto-detected). Leave the build command (`next build`) and output settings as they are.
3. Region: choose **Mumbai (bom1)** under Settings → Functions, so form submissions (server actions) run close to Indian visitors.

## 3. Environment variables
Project → Settings → Environment Variables. Add them for **Production** (and Preview if you want forms to work on previews). Every key is listed in `.env.example`.

| Variable | Required? | Notes |
|---|---|---|
| `RESEND_API_KEY`, `RESEND_FROM`, `LEADS_TO_EMAIL` | Yes, or a CRM webhook | Without at least one delivery channel, forms show an error in production instead of silently dropping leads. |
| `CRM_WEBHOOK_URL`, `CRM_WEBHOOK_SECRET` | Yes, or Resend | JSON POST of every lead and application; the secret is sent in `x-webhook-secret`. |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | Recommended | Cloudflare dashboard → Turnstile → add `mgrsglobal.com` and `www.mgrsglobal.com`. The honeypot and timing check work without it. |
| `NEXT_PUBLIC_CAL_LINK` | Recommended | e.g. `mgrsglobal/demo`. Without it, /demo shows the form and WhatsApp/phone only. |
| `NEXT_PUBLIC_GA_ID` or `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`, `NEXT_PUBLIC_META_PIXEL_ID` | Optional | Loaded only after cookie consent; the banner appears only when one of these is set. |

Redeploy after changing `NEXT_PUBLIC_*` values: they are baked in at build time.

## 4. Domain
1. Project → Settings → **Domains** → add `www.mgrsglobal.com` (primary) and `mgrsglobal.com`.
2. Set `mgrsglobal.com` to **Redirect to www.mgrsglobal.com (308)**. `next.config.ts` also redirects the apex as a fallback.
3. At your DNS provider:
   - `A` record: `@` → `76.76.21.21`
   - `CNAME` record: `www` → `cname.vercel-dns.com`
   (Use whatever values Vercel shows on the Domains page if they differ.)
4. Wait for both domains to show **Valid Configuration**. HTTPS certificates are issued automatically.

## 5. Resend (email delivery)
1. resend.com → **Domains** → add `mgrsglobal.com`.
2. Add the SPF/DKIM (and optional DMARC) DNS records it shows at your DNS provider, then click **Verify**.
3. Create an API key with **Sending access** → `RESEND_API_KEY`.
4. `RESEND_FROM` must use the verified domain, e.g. `MGRS Global Website <website@mgrsglobal.com>`.
   If Google Workspace or Zoho already handles mail on the root domain, Resend's records sit alongside them (they use the `send.` / `resend._domainkey` subdomains).

## 6. After the first deploy
- Submit a test through **/contact** and **/careers** (with a PDF CV) and confirm both the email and the CRM webhook arrive.
- Run PageSpeed Insights (mobile) on `/` and `/product`.
- Google Search Console: add the `https://www.mgrsglobal.com` property and submit `/sitemap.xml`.
- Share a link in WhatsApp or LinkedIn to check the OG image preview.
- Work through `content/tbc.ts` before announcing the launch.
