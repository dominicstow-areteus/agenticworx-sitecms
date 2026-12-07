# AgenticWorx — Next.js + TinaCMS

This is the **editable CMS version** of the AgenticWorx website. It preserves the approved purple / grey design, custom X logo, data-wave animation, and the updated headline and **50px purple spacer**. It replaces the static HTML homepage; do not upload it alongside the old `index.html`.

## Requirements
- Node.js **22 LTS** (or another TinaCMS-supported LTS) and npm.
- A GitHub account, Vercel account, and TinaCloud account (for deployed editing).

## Local preview & editing

1. Unzip the package into a project folder.
2. Open a terminal in the folder containing `package.json`.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open **http://localhost:3000** for the website.
6. Open **http://localhost:3000/admin/index.html** for the TinaCMS editing dashboard. Locally, Tina uses your files without needing TinaCloud credentials. Use the Homepage or Website settings collection to edit content.

> The `npm run dev` script launches both Tina's local content API and Next.js. Don't use `next dev` by itself.

## Publish to GitHub + Vercel

1. **Back up** your existing `agenticworx-website` repository and any existing deployment. This project is a replacement for the original static site.
2. Upload all contents of this folder (not the enclosing folder), including `package.json`, `app/`, `components/`, `content/`, `tina/`, `public/`, and config files. Remove the old root `index.html`, `styles.css`, and `assets/` (new assets live under `public/assets/`).
3. In **https://app.tina.io**, create a TinaCloud project linked to the same GitHub repository and `main` branch. Get the **Client ID** and **read-only content token**. Authorize only the intended repository.
4. In Vercel, import the GitHub repo (or update its existing project). Use **Framework: Next.js**, **Root Directory: ./**, and the package's default `npm run build` command. Clear old static-site overrides from the previous deployment.
5. In Vercel project **Settings → Environment Variables**, set:
   - `NEXT_PUBLIC_TINA_CLIENT_ID` — client ID from TinaCloud
   - `TINA_TOKEN` — read token from TinaCloud (treat as secret)
   - `NEXT_PUBLIC_TINA_BRANCH` — `main` (for production; use your real publishing branch)
6. Redeploy. In TinaCloud's project dashboard, configure the **Site URL** to match the actual deployed Vercel URL or custom domain (including `https://`).
7. Visit **https://YOUR-SITE/admin/index.html** and log into TinaCloud. Open **Homepage → home** or **Website settings → global**, make a change, and save. TinaCloud writes edited content back to GitHub, then Vercel redeploys automatically.

**Note:** TinaCloud setup and GitHub/Vercel credentials require action in your own accounts. This ZIP doesn't automatically install, connect or publish those services. Changes made in the CMS may require a fresh deployment to appear on the public website. Treat the CMS's Preview and the public site as separate until the deployment finishes.

## Editing guide

- **Homepage:** main headline split into normal + purple-highlighted text, intro, button labels/links, value cards, services, steps, why-us section, contact CTA, optional hero image and card images.
- **Website settings:** logo upload/replacement, contact email, navigation text, footer, SEO description and purple spacer height.
- **Images:** upload through TinaCMS into `/public/uploads`. Logo image files are supplied under `public/assets` from the previously approved design.
- **Contact:** the mailto button is hidden until you set `contactEmailVerified=true` in Website settings. The sample `hello@agenticworx.com` is **not verified** and is not automatically a working mailbox.
- **Layout / colour / animation:** intentionally code-managed, to prevent accidental CMS styling changes.

## Security and ownership

- Never commit `.env` or tokens to GitHub. Production tokens must live in Vercel environment settings.
- Access is restricted via your TinaCloud project and GitHub permissions, not by the public URL alone.
- Review TinaCloud subscription costs and user limits before inviting editors.
- Edit the source and content in a staging branch first for major redesigns.

## Project structure

```
app/                   Next.js pages and CSS
components/HomeClient.tsx   Live Tina-powered homepage
content/home/home.json     Homepage content
content/settings/global.json  Navigation, logos and contact settings
tina/config.ts          CMS editing fields and authentication configuration
public/assets/          Approved AgenticWorx logos
public/uploads/         Future CMS-uploaded images
```
