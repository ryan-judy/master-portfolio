# ryan-judy.com Portfolio

Personal portfolio for Ryan Judy built with Next.js (App Router), TypeScript, and Tailwind CSS, configured for Vercel deployment.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Editing Content

All portfolio content (hero dossier, selected work, passion projects, experience, education, capabilities, and bio) lives in one file:

- `src/data/portfolio.ts`

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new) (or connect it to your existing `ryan-judy.com` Vercel project).
3. Add the Resend environment variables below in **Project Settings -> Environment Variables**.
4. Attach `ryan-judy.com` (and `www.ryan-judy.com`) under **Project Settings -> Domains**.

## Contact Form Email Delivery (Resend)

The `/api/contact` route validates submissions out of the box and sends email via [Resend](https://resend.com) with zero extra dependencies.

Add these environment variables in Vercel:

```bash
RESEND_API_KEY=re_xxxxxxxxx
CONTACT_TO_EMAIL=rj113909@gmail.com
CONTACT_FROM_EMAIL="Portfolio <onboarding@resend.dev>"
```

Once `ryan-judy.com` is verified as a sending domain in Resend, update `CONTACT_FROM_EMAIL` to `"Portfolio <hello@ryan-judy.com>"`.
