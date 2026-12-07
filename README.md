# Mohamed Khaled — Portfolio & Career Kit

Personal portfolio site plus job-search materials for Senior Mobile / Flutter roles.

**Live site:** https://mohamed-khaled-flutter.vercel.app  
**CV (PDF):** https://mohamed-khaled-flutter.vercel.app/Mohamed-Khaled-CV.pdf

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS
- Deployed on Vercel

## What’s inside

| Path | Purpose |
|---|---|
| `src/` | Next.js portfolio website |
| `public/Mohamed-Khaled-CV.pdf` | Downloadable ATS-friendly CV |
| `career/CV-Mohamed-Khaled-ATS.txt` | ATS plain-text CV |
| `career/CV-print.html` | Printable CV source (regenerate PDF from here) |
| `career/LINKEDIN.md` | LinkedIn headline, About, experience copy |
| `career/STUDY-PLAN.md` | Flutter → Android plan at 4 hours/day |
| `career/JOB-SEARCH.md` | Application & outreach playbook |
| `career/METRICS-EXPLAINED.md` | Simple explanation of CV “metrics” |

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Regenerate CV PDF

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless=new --disable-gpu --no-pdf-header-footer \
  --print-to-pdf="public/Mohamed-Khaled-CV.pdf" \
  "file://$(pwd)/career/CV-print.html"
```

Or open `career/CV-print.html` in Chrome → Print → Save as PDF.

## Deploy

```bash
npx vercel --prod --yes
```
