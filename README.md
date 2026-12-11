# Agentix Projects — presentation site

The public page for **AgXP**: an AI Consultant and an AI Coach working one
transformation project with you. It is a separate Next.js app from
[`agxp-frontend`](https://github.com/XoXoCom-UG/agxp-frontend) — no Supabase, no
auth, no API routes — but it deliberately shares that app's visual language.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run start
```

## How the page is built

A single static page, after the Agentix board (6.12.): dark ground, hairline
grid, bracketed mono labels, white primary button, three tag colours. It leads
with features and keeps images and motion to a minimum, so it reads as sober to
a conservative German SME and still catches the eye.

- **No animation, no WebGL, no client JavaScript of its own.** Every component
  in `components/site/` is a server component; the page is prerendered.
- **One eye-catcher**, and it is static: the blue–violet–amber spectrum behind
  the hero panel (`.spectrum` in `app/globals.css`), drawn once in CSS.
- **Sections, as on the strategy board (Agentix 6.12.):** hero → Your consultant (how AgentiX generates a consultant and picks its
  methods) → Features
  (`/features`: consultant directory, domain flexibility, export, workspace) →
  Our Method (`/method`) → Sovereignty (`/sovereignty`) →
  Enterprise (`/enterprise`). The board's design is not copied, its sections are.
- **Claims from the board left out on purpose:** zero data retention, EU-only
  hosting, Jira/Confluence export, a security brief PDF and an enterprise SLA.
  None is true today (Anthropic and Vercel are in the USA, the Supabase region is
  open). Add them in `sovereignty.tsx` / `enterprise.tsx` once they are.
- **Content follows the app as it works since the Start workflow refactor**
  (agxp-frontend, 2026-12-10/11): one prompt, the app chooses the consultant
  and the methods, and drafts the "Consulting Methods" document. The profiles
  and method names come from `lib/agent-types.ts` and `lib/method-registry.ts`
  (86 methods), the plan limits
  from `lib/plans.ts`. If those change, change `components/site/features.tsx`,
  `consultant.tsx`, `hero.tsx` and `enterprise.tsx`.

## Legal (Germany / EU)

The page is built to need no consent banner: no cookies, no analytics, no
third-party requests (fonts are self-hosted by `next/font`), and nothing in
`localStorage`. **Adding analytics, an embed or a CDN font changes
that** — update `components/legal/privacy.tsx` and add real opt-in consent.

- `/impressum` and `/datenschutz` (German, binding) and `/imprint`, `/privacy`
  (English translations) live on this site, linked from the footer.
- **Fill in `lib/company.ts`** — it is a copy of `agxp-frontend/lib/company.ts`
  and both are blank. Until it is filled, the legal pages show a visible
  "incomplete" notice, in production too. A public commercial site in Germany
  without a complete Impressum can be sent a cease-and-desist (Abmahnung).
- The privacy policy assumes hosting on **Vercel**. If the host changes, change
  section 2.
- `info@xoxocom.net` must be a real, monitored mailbox.

## Before this goes public

1. **Fill `lib/company.ts`** (see above).
2. **`metadataBase`** in `app/layout.tsx` is set to
   `https://agentixprojects.com`. Correct it if the domain differs.
3. **Open Graph image.** There is none yet; social previews will fall back to
   text only.
4. **Check the product facts are current** — profiles, method count, examples
   and plan limits (see "How the page is built").
5. **Claims are advertising.** The hero used to promise a "100% private
   service — no user data is visible", which was not literally true (§ 5 UWG).
   Keep every promise on the page something the product actually does.

## Access during the closed beta

There is no login on the landing page for now. Every door — the nav button,
the hero, the Access section, the footer — is a `mailto:` link that asks for a
beta key (`lib/links.ts`). Nothing is submitted from the page, so it has no
form data to protect. When login opens, bring back links to the app's
`/login` and add its Google sign-in to the privacy policy.

## Emails

`emails/beta-invite.html` is the beta invitation, in the landing page's look,
written for Resend Templates (paste it via *Upload HTML*). It uses two template
variables:

| Variable | Value |
| --- | --- |
| `{{{BETA_KEY}}}` | the key, e.g. `AGXP-7K2M4P` |
| `{{{APP_URL}}}` | the app's origin, no trailing slash — the button opens `/login` |

It is table-based with inline styles on purpose: that is what Gmail and
Outlook actually render. Its images (mark, both mascots, the hero "core") are
PNG/JPG, because neither client shows SVG. They were rendered from the
previous version of the landing page and still match the app; they live in
`public/email/`, are served from this site's domain, and are regenerated with
`python scripts/email-assets.py`.
