# Johana Pena, MD — Private Practice Website & AEO/SEO System

Static, fast-loading quiet-luxury private practice website built for **Dr. Johana Pena, MD** (UCLA Semel Child & Adolescent Psychiatry Co-Chief Fellow), modeled around top Westside Los Angeles and Beverly Hills private-pay psychiatry practices.

## Included Files

- `index.html` — Flagship private practice website with authentic UCLA headshot, rich `Physician` + `FAQPage` JSON-LD entity graph, clinician referral section, PPO superbill guide, and accessible inquiry form.
- `child-adolescent-psychiatrist-los-angeles.html` — Local West LA & Santa Monica/Brentwood/Beverly Hills AEO/SEO landing page (`MedicalWebPage` + `FAQPage` + `BreadcrumbList` schema).
- `adhd-anxiety-teens-los-angeles.html` — High-intent pediatric/teen ADHD, anxiety, OCD & medication philosophy guide.
- `college-young-adult-psychiatry-california.html` — Statewide California telehealth landing page for university students and young adults (ages 18–26).
- `privacy.html` — Website privacy notice, California telehealth scope, non-emergency disclaimer, and No Surprises Act Good Faith Estimate notice.
- `styles.css` & `app.js` — Quiet California editorial design system, native `<dialog>` mobile drawer, progressive reveals, referral form preset, and accessible validation.
- `robots.txt`, `sitemap.xml`, `llms.txt`, `llms-full.txt` — Full Google + Bing + AI Answer Engine (`OAI-SearchBot`, `GPTBot`, `ClaudeBot`, `PerplexityBot`) crawl and citation layer.
- `CLIENT_ACQUISITION_AEO_PLAYBOOK.md` — Day-1 launch, Google Business Profile, directory citation stack, warm pediatrician/therapist referral outreach script, and monthly AEO audit checklist.
- `assets/` — Official UCLA headshot (`dr-pena-headshot.webp` / `.jpg`), sunlit West LA consultation room (`consultation-room.webp` / `.jpg`), and California botanical detail (`california-botanical.webp` / `.jpg`).

## 5-Minute Customization Checklist Before Going Live

1. **Domain:** Replace `https://johanapenamd.com` across HTML/TXT/XML files if another domain is chosen.
2. **Contact Details & Portal:** Replace placeholder email (`office@johanapenamd.com`), phone (`(310) 555-0194`), Patient Portal URL, and wire `#consultation-form` to Formspree or SimplePractice/Spruce Health.
3. **Office Suite & Board Status:** Add exact West LA suite address once leased, and add ABPN General / Child & Adolescent board certification wording once passed.

## Local Preview & Deployment

```bash
python3 -m http.server 8791 --directory projects/johana-pena-site
```

Deploy directly to Vercel (`npx vercel --prod`), Cloudflare Pages, or GitHub Pages with zero build step.
