# Aman Kumar — Dedicated Investment Advisor Website

Static, responsive, scroll-animated HTML/CSS/JS website prepared for **GitHub Pages** deployment (zero build step, zero frameworks, no external CDN dependencies).

## Folder Structure

```text
website/
├── index.html              # Complete semantic website layout
├── styles.css              # Motilal Oswal brand palette (#262292 / #FBB30B) & animations
├── script.js               # Scroll-linked SVG timeline, 3D image animation, filters, modal & planner
├── assets/
│   ├── mo-wealth-logo.png  # Original Motilal Oswal Wealth Management logo (header & contact)
│   ├── mo-icon.png         # Original 'mo' monogram icon (favicon & advisor card)
│   └── mo-think-equity.jpg # Original 'Think Equity Think motilal oswal' banner (footer)
└── README.md
```

## Key Features

- **Original Brand Logos Only:** Uses the 3 exact uploaded Motilal Oswal logos (`mo-wealth-logo.png`, `mo-icon.png`, `mo-think-equity.jpg`) seamlessly across header, favicon, hero advisor card, contact box, and footer.
- **Advisor-First Branding:** Highlights *Your Dedicated Investment Advisor* throughout the site (with Aman Kumar shown cleanly as the point of contact in the Contact & Disclosures sections).
- **6-Step Scroll-Animated Advisor Journey:** Golden curved SVG path draws itself as you scroll and activates each step (`01 Understand Your Goals` → `06 Grow & Protect Your Wealth`), including right-time entry checks, daily `9:00 AM – 12:00 PM` tracking, approval-first execution, and hedging.
- **Interactive Daily Market Routine (9:00 AM – 12:00 PM):** Clickable morning workflow tabs plus a live IST desk-window indicator.
- **All 7 Investment Services:** Filterable grid (`All`, `Core Focus`, `Trading & Hedging`, `Wealth & Income`) with expandable detail modals covering **Equity / Stocks, Futures & Options, Commodities, PMS, Mutual Funds, IPOs, and Bonds / Fixed Income**, plus working **Add to Roadmap Preview**.
- **Why Motilal Oswal & Secure Control (Native UI):** Clean HTML/CSS/SVG side-by-side comparison (*Motilal Oswal vs. Other Discount Brokers*), a 4-step secure execution & consent flow (*Your Advisor. Your Account. Your Control.*), and a 5-pillar navy & gold trust strip — zero pasted poster images.
- **Interactive Goal Roadmap Preview:** Lets visitors pick their goal, horizon, risk profile, indicative amount, and products to preview how their advisor structures their approach — copy or download a `.txt` summary anytime.
- **Callback Request Form, Copy Contact Details & Disclosures:** Client-side validated callback form (saves locally in browser with confirmation ID & copy button), copy buttons for phone (`92665 67970`) and email (`motilalfaridabad@gmail.com`), plus a collapsible SEBI & Authorized Person disclosure block.

## Run Locally

Simply double-click `index.html` in any browser (Chrome, Edge, Safari, Firefox).

## Publish Free on GitHub Pages

1. Create a new public repository on GitHub (e.g., `aman-kumar-motilal-oswal`).
2. Upload the **contents** of this `website/` folder (`index.html`, `styles.css`, `script.js`, `assets/`, `README.md`) to the root of the repository (or push via Git):
   ```bash
   cd website
   git init
   git add .
   git commit -m "Initial commit: advisor website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, and click **Save**.
5. Within 1–2 minutes, your live website will be available at `https://<your-username>.github.io/<your-repo>/`.
