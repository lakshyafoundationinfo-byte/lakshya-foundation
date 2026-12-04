# Lakshya Foundation — Official Website

Modern, interactive web application for **Lakshya Foundation** (Skill Development & Education), built with **Next.js (App Router)**, **React**, **TypeScript**, **Three.js**, and **Tailwind CSS**, deployed on **Cloudflare Workers (Static Assets)**.

---

## Live URLs
- **Primary Domain:** https://lakshyfoundation.org/
- **Cloudflare Workers URL:** https://lakshya-foundation.lakshyafoundationinfo.workers.dev/
- **GitHub Repository:** https://github.com/lakshyafoundationinfo-byte/lakshya-foundation

---

## Tech Stack
- **Framework:** Next.js 16 (App Router, Static Export `output: "export"`)
- **UI & Styling:** React 19, Tailwind CSS v4, Lucide React Icons
- **3D Graphics:** Three.js (`ThreeBackground` WebGL particle field + `ThreeHeroScene` interactive 3D skill-network globe)
- **Typography:** `Inter` & `Poppins` via `next/font/google`
- **Hosting & CI/CD:** Cloudflare Workers Assets (`wrangler.jsonc`) with automatic builds on push to `main`

---

## Features
- **3D Interactive Visuals:**
  - Full-screen Three.js WebGL particle background reacting to mouse movement and Dark/Light theme.
  - Interactive 3D wireframe skill-network globe with orbiting nodes in the Hero section.
- **Multi-Language Support:** Native switcher for **English**, **हिन्दी**, and **ગુજરાતી** (`src/context/AppContext.tsx`).
- **Dark / Light Mode:** Persistent theme toggle stored in `localStorage`.
- **Auto-Swiping Hero Slider:** Smooth image carousel with slide indicators (`src/components/HeroSlider.tsx`).
- **Student Enquiry Form:** Interactive contact form with 10-digit mobile validation (`src/app/contact/page.tsx`).

---

## Pages & Routes
| Route | Description |
| :--- | :--- |
| `/` | Home page (Hero slider, 3D skill network, highlights, top sectors, CTA) |
| `/about` | Foundation overview, Vision, and Mission |
| `/services` | Vocational training, career counseling, and placement support |
| `/courses` | Skill development courses catalog |
| `/centers` | Training centers (Porbandar, Junagadh, Computer Labs) |
| `/sector` | All 10 skill sectors & detail view (`/sector?slug=<sector>`) |
| `/gallery` | Photo gallery of training sessions & workshops |
| `/news` | Announcements and admission updates |
| `/recognition` | Government recognition and NSDC/GSDM affiliation details |
| `/contact` | Official contact info & online student enquiry form |

---

## Official Contact Information
- **Organization:** Lakshya Foundation
- **Phone:** `9998100952`
- **Email:** `lakshyafoundationinfo@gmail.com`
- **Address:** Head Office Address, Porbandar / Junagadh, Gujarat
- **Office Hours:** Mon - Sat, 9:30 AM - 6:00 PM

*(Configured in `src/data/siteData.ts`)*

---

## Local Development
```bash
npm install
npm run dev
```
Open `http://localhost:3000` in your browser.

### Production Build (Static Export)
```bash
npm run build
```
Generates the static site in `./out` (verified with `npx wrangler deploy --dry-run`).

---

## Cloudflare Workers Deployment Notes
- **Build Command:** `npm run build`
- **Deploy Command:** `npx wrangler deploy`
- **Wrangler Config (`wrangler.jsonc`):**
  - `"assets": { "directory": "./out", "not_found_handling": "404-page" }`
- **Auto-Deploy:** Every push to the `main` branch automatically triggers a Cloudflare Workers build and deployment.
- **Custom Domain (`lakshyfoundation.org`):**
  - Configured in Cloudflare Dashboard under **Workers & Pages → lakshya-foundation → Domains** (`+ Add Domain`) without conflicting `A`/`CNAME`/`_acme-challenge` DNS records or duplicate Worker Routes.
