# CELT Advisor

A mobile-first counselling chat for [CELT Educational Consultancy Centre](https://ccc-edu.org) in Hawally, Kuwait. Share one link from Instagram, WhatsApp, or the website. The same chat can be embedded.

The advisor asks about the student's level, goal, field, budget, timeline, nationality, and study mode, then recommends a CELT pathway and saves a lead. Staff read and export leads from a password-protected page.

## Run locally

```bash
npm install
cp .env.example .env.local
# set ADMIN_PASSWORD in .env.local
npm run dev
```

Open [http://127.0.0.1:47231](http://127.0.0.1:47231).

- Chat: `/`
- Embeddable chat: `/embed`
- Share snippets: `/share`
- Leads: `/admin`
- Widget script: `/widget.js`

Without `LLM_API_KEY` or `OPENAI_API_KEY`, the page uses the guided counsellor (buttons and rules). With a key, an OpenAI-compatible model rewrites each reply and the same rules reject recognition claims, invented fees, and visa promises.

## Environment

| Variable | Purpose |
| --- | --- |
| `ADMIN_PASSWORD` | Password for `/admin`. The page stays locked if this is empty. |
| `LLM_API_KEY` | Optional. Also accepts `OPENAI_API_KEY`. |
| `LLM_BASE_URL` | Optional. Default `https://api.openai.com/v1`. |
| `LLM_MODEL` | Optional. Default `gpt-4o-mini`. |

## Embed

Iframe:

```html
<iframe src="https://YOUR-DOMAIN/embed" title="CELT Advisor" style="width:100%;max-width:420px;height:680px;border:0;border-radius:24px"></iframe>
```

Button:

```html
<script src="https://YOUR-DOMAIN/widget.js" async></script>
```

## Knowledge and quality

- Programme facts: `knowledge/CELT_KNOWLEDGE.md` (from the public ccc-edu.org pages).
- How the advisor should sound: `docs/COUNSELLOR_PLAYBOOK.md`.
- `npm run scenarios` replays the counselling suite and writes `eval/results/`.

Kuwait recognition (MOHE, equivalency, a residency file, government jobs) is never answered in chat. A senior counsellor takes that question.

## Leads

On the server, leads are stored in `data/leads.json` and exported as CSV from `/admin`. On a serverless host that disk is temporary, so use a persistent disk or replace `src/lib/leads.ts` before relying on it.

The GitHub Pages build has no server. Each enquiry is saved in the visitor’s browser (`localStorage`) and the chat offers two ways to deliver it: WhatsApp `https://wa.me/96560424582` and email `info@ccc-edu.org`. No form service is wired in, because the free endpoints need the mailbox owner to confirm them first.

## GitHub Pages

`npm run build:pages` writes a static site to `out/` with base path `/celt-advisor`. It uses the same guided counsellor in the browser. API routes are set aside only for that build and restored afterwards. `.github/workflows/pages.yml` publishes `out/` to GitHub Pages on every push to `main`.

Push this repository to `github.com/cygnixlabs-cmd/celt-advisor` (public), then in the repo settings set Pages to **GitHub Actions**. The site is `https://cygnixlabs-cmd.github.io/celt-advisor/`.

## Switch to Vercel

Import the GitHub repository in Vercel as a Next.js app. Do not set `STATIC_EXPORT`. Set `ADMIN_PASSWORD`. Optionally set `LLM_API_KEY`, `LLM_BASE_URL`, and `LLM_MODEL`. Use the Vercel URL for the full server chat and `/admin`. Pages can stay up as the public link until that cutover.
