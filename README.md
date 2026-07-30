# Kisha Mae Aluran — digital portfolio

A one-page portfolio for a front desk officer role. Next.js 16, TypeScript, Tailwind v4.

**Live:** https://kisha-portfolio.vercel.app
**Repo:** https://github.com/danrave1234/kisha-portfolio

## Running it

```bash
npm run dev
```

Then open http://localhost:3000

## Editing your content

**Everything you'd want to change lives in one file: `src/content/profile.ts`.**

Your name, tagline, About paragraphs, experience, skills, education, languages,
and contact details are all in there. You never need to open the components to
change words.

Lines marked `TODO:` are the things still missing — see "What's left" below.

## Adding your photos

Photos live in `public/images/`. Seven are there; three are published:

| Filename                     | Where it appears        |
| ---------------------------- | ----------------------- |
| `asean-reception-desk.jpg`   | Hero image and gallery  |
| `mciaa-id-production.jpg`    | Gallery                 |
| `asean-accreditation.jpg`    | Gallery                 |

The other four — `mciaa-counter-consultation.jpg`, `mciaa-counter-processing.jpg`,
`mciaa-workstation.jpg`, `mciaa-records-desk.jpg` — are on disk but not shown.
In each one the subject is turned away from the camera in casual clothes and a
monitor is displaying what looks like live record data.

To add a photo, save it into `public/images/` and add an entry to the `gallery`
array in `profile.ts`. Set `portrait: true` if it's taller than it is wide.

Before publishing any photo, check that it doesn't show a screen with real
records on it, or the face of someone who hasn't agreed to appear online.

## Adding your CV

Save it to `public/cv/Kisha-Mae-Aluran-CV.pdf`. The Download CV button in the
hero points there. To hide the button instead, set `cvPath: ""` in `profile.ts`.

## About your phone number

Your number is currently published on the contact section. That's normal on a
job-seeking portfolio, but a public page also gets scraped by bots. If you'd
rather keep it to your CV only, delete the `phone:` line in `profile.ts` and the
row disappears on its own.

## Deploying

The Vercel project is connected to this GitHub repo, so you don't run a deploy
command. Pushing to `main` builds and publishes automatically:

```bash
git add -A
git commit -m "Update experience section"
git push
```

The live site updates a minute or two later. Pushing any other branch gives you
a private preview URL instead, which is a safe way to check a change before it
reaches the real site.

If a build fails, the live site stays on the last working version — check the
Vercel dashboard for the error.

## What's left

Search `profile.ts` for `TODO:` — currently:

- Your official job title, employer, and dates for ASEAN Philippines 2026
- More detail on what you did there (2–4 more bullet points)
- Certifications and training, if you have any
- Confirm your language proficiency levels
- LinkedIn URL, if you want it linked

## How the design works

- **Type** — Fraunces for display, Inter for body text.
- **Palette** — ivory `#faf7f2`, ink `#1c1c1a`, brass `#97783f`. Defined in
  `src/app/globals.css` under `@theme`.
- **Sections** are numbered `01`–`06` with a hairline rule, a restrained nod to
  airport gate signage.
- **Experience** is drawn as a vertical route line with a stop at each role.
- **Animations** are CSS plus one `IntersectionObserver` (`src/components/Reveal.tsx`)
  — no animation library. Everything is disabled under
  `prefers-reduced-motion`, and the intro curtain plays once per session.
