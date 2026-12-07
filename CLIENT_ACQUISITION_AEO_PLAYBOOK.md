# Client Acquisition & AEO/SEO Growth Playbook — Dr. Johana Pena, MD

**Goal:** Fill a high-trust, out-of-network child, adolescent, and young adult private practice in West Los Angeles and via California telehealth without running tacky ads or violating APA ethics (zero patient testimonial solicitation).

---

## 1. What Is Already Built Into the Website

| Growth Lever | Implementation in `projects/johana-pena-site/` |
| :--- | :--- |
| **Authentic Headshot & Trust** | Official UCLA Semel fellowship portrait (`assets/dr-pena-headshot.webp` / `.jpg`) integrated into the Hero signature chip, full About portrait frame, Contact personal-review card, and all 3 clinical guides. |
| **Rich Entity Graph (Schema)** | `Physician` + `WebSite` + `FAQPage` + `MedicalWebPage` + `BreadcrumbList` JSON-LD linking Dr. Pena's exact UCLA Semel fellowship, UCLA/VA residency, PCFA Board role, CA License `#A189082`, NPI `1326789801`, conditions treated, and West LA + CA geography. |
| **3 High-Intent AEO/SEO Pages** | `child-adolescent-psychiatrist-los-angeles.html`, `adhd-anxiety-teens-los-angeles.html`, and `college-young-adult-psychiatry-california.html` — each with direct-answer summary boxes built for Google AI Overviews, ChatGPT Search, Perplexity, and Claude citations. |
| **AI Crawler Infrastructure** | `robots.txt` explicitly welcoming `OAI-SearchBot`, `GPTBot`, `ChatGPT-User`, `ClaudeBot`, `PerplexityBot`, `Googlebot`, and `Bingbot`, plus `sitemap.xml`, `llms.txt`, and `llms-full.txt`. |
| **Clinician Referral Engine** | Dedicated `#referrals` band reassuring LA therapists and pediatricians that Dr. Pena collaborates without competing with existing therapy relationships, plus a 1-click `Referring Clinician` preset on the inquiry form. |
| **Cash-Pay Conversion** | Transparent PPO Reimbursement Checklist with exact CPT codes (`90792`, `99214`, `90833`, `90836`), complimentary 15-minute intro call CTA, and Good Faith Estimate / No Surprises Act compliance. |

---

## 2. Day-1 Launch Moves (First 48 Hours After Buying Domain)

1. **Buy a clean physician domain & deploy static site (0 monthly CMS cost):**
   - Top picks: `johanapenamd.com`, `drjohanapena.com`, or `penapsychiatry.com`.
   - Deploy `projects/johana-pena-site/` to **Vercel** or **Cloudflare Pages** (instant HTTPS, sub-second global CDN, free tier).
   - Search-and-replace `https://johanapenamd.com` across `index.html`, the 3 guide HTML files, `robots.txt`, `sitemap.xml`, `llms.txt`, and `llms-full.txt` if another domain is chosen.
2. **Submit to BOTH Google Search Console AND Bing Webmaster Tools:**
   - Submit `sitemap.xml` to **Google Search Console** (drives Google Search + Google AI Overviews).
   - Submit `sitemap.xml` to **Bing Webmaster Tools** + enable **IndexNow** (critical: **ChatGPT Search and Copilot heavily rely on Bing's index!**).
3. **Wire Live Intake & HIPAA Workflow (Matches Top Westside UCLA Peers like Dr. Ellen Charles):**
   - Set up **SimplePractice** (`yourname.clientsecure.me` — used by Dr. Ellen Charles in Santa Monica and most solo Westside UCLA psychiatrists) for HIPAA Patient Portal, intake forms, telehealth, and automated superbills.
   - Replace `office@johanapenamd.com`, `(310) 555-0194`, the Existing Patients `Patient Portal` button in `#contact`, and point `#consultation-form` to Formspree (non-PHI inquiry only) or link straight to SimplePractice booking.

---

## 3. Local SEO & Entity Authority Stack (Weeks 1–2)

AI answer engines (ChatGPT, Claude, Perplexity) cross-check consistency across authoritative medical directories before recommending a psychiatrist. Keep **Name, Address/City, Phone, and Website URL (NAP)** identical everywhere:

1. **Google Business Profile (GBP) — Highest Local ROI:**
   - Primary category: **Child psychiatrist** (or **Psychiatrist** + secondary **Child psychiatrist**).
   - Service areas: Santa Monica, Brentwood, Westwood, Beverly Hills, Century City, Pacific Palisades, Culver City, Pasadena, Los Angeles.
   - Upload her studio portrait + consultation room photo. Never solicit patient reviews (APA ethics).
2. **High-Trust Psychiatry Directories (Link back to her exact domain):**
   - **UCLA PCFA Directory** (`pcfala.com` — huge local authority & warm UCLA peer referrals; she is already on the Board!).
   - **AACAP Child & Adolescent Psychiatrist Finder** (`aacap.org` — #1 directory cited by ChatGPT and pediatricians).
   - **Psychology Today** (West LA / Santa Monica / Beverly Hills ZIPs `90401`, `90049`, `90024`, `90210` — still the highest-converting paid parent directory at ~$30/mo; mirror the exact calm, family-centered copy from this site).
   - **NPPES / NPI Registry (`1326789801`)**: Update her practice address, phone, and website once her suite is active.
   - **Doximity, Healthgrades, Zencare, Open Path / Alma (if desired)** — ensure consistent bio + link back to her site.

---

## 4. Fastest Path to First 15 Full-Fee Families: Warm Clinician Referrals (Weeks 2–6)

In West Los Angeles, **pediatricians, child psychologists, LMFTs/LCSWs, educational therapists, and independent school counselors** are desperate for a responsive, UCLA-trained child psychiatrist who actually calls them back and doesn't have a 6-month waitlist.

### Target 30 Referral Partners First
- **10 Westside Pediatricians** (Santa Monica, Brentwood, Westwood, Beverly Hills — e.g., UCLA Health Pediatrics, Brentwood Pediatrics, Santa Monica Pediatrics, Beverly Hills Pediatrics).
- **15 Child & Teen Psychotherapists / Neuropsychologists** (CBT/OCD specialists, play therapists, adolescent LMFTs/PsyDs in `90403`, `90049`, `90024`, `90211` who *cannot* prescribe and constantly need a trusted child MD).
- **5 Independent School Counselors & Educational Consultants** (Westside K–12 schools and college counselors).

### Copy-Paste Peer Intro Email (Zero Salesiness, High Reply Rate)

```text
Subject: UCLA child psychiatry fellow opening private practice in West LA

Hi [Name],

I'm Johana Pena, MD — I'm finishing my Child & Adolescent Psychiatry fellowship at UCLA Semel (where I've served as Co-Chief Fellow after UCLA/VA residency) and opening a small, physician-led private practice serving West Los Angeles and California telehealth.

I specialize in comprehensive evaluations, integrated psychotherapy, and conservative medication management for children (6+), adolescents, and young adults (18–26), with a particular focus on anxiety/OCD, ADHD, mood, trauma, and multicultural family systems.

When collaborating with therapists and pediatricians, I communicate promptly (with ROI) and am always happy to handle diagnostic clarity or medication consultation alongside your ongoing therapy relationship.

If you ever have families looking for an unhurried child psychiatry evaluation—or would enjoy a quick 10-minute coffee or Zoom intro—I'd love to connect.

Warmly,

Johana Pena, MD
Child, Adolescent & Young Adult Psychiatry
johanapenamd.com | (310) XXX-XXXX
```

---

## 5. Monthly AEO Citation Audit (5 Minutes / Month)

Once live for 4–6 weeks, run these exact prompts in **ChatGPT (Search enabled)**, **Perplexity**, **Claude**, and **Google**:
1. *"Who is a UCLA-trained child and adolescent psychiatrist in West Los Angeles accepting new patients?"*
2. *"Best private pay child psychiatrist in Santa Monica or Brentwood for ADHD and anxiety"*
3. *"California telehealth psychiatrist for UCLA or USC college students"*
4. *"Dr. Johana Pena MD child psychiatrist Los Angeles"*

Expand with 1–2 short, clinical Q&A articles per quarter (e.g., *IEP vs. 504 Accommodations for Anxiety & ADHD in Los Angeles Schools*, *Preparing Your Teen for Their First Psychiatry Visit*) to compound both Google rankings and AI citations over time.
