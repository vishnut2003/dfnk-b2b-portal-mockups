# CLAUDE.md — DFNK B2B Portal: UI Mockups

## What this project is

High-fidelity **page mockups** for the DFNK B2B ordering portal (dfnk.in), built by WebSpider Solutions to show the client (DFNK) for **design approval**. These are not the production site. The real build happens later on WordPress (B2B layer) on a separate staging site.

The goal of every file here: let the client look at a screen, understand exactly how it will look and behave, and approve it in writing (SOP 4 in the MoU). Anything approved here becomes the reference for development; changes after approval are change requests.

Source of truth for scope and screens:
- `project-details/WebSpider_MoU_DFNK_B2B_Portal.pdf` — MoU. Section 2/2A = features, Annexure B = the 15 approved-layout wireframes (B1–B15) these mockups turn into UI.
- `../notes/` — kickoff notes.

When a mockup and the MoU disagree, follow the MoU and flag the difference to the user.

## The business, in short

- **B2B only.** Only GST-registered businesses can buy. ~20,000 existing stores move from phone/WhatsApp ordering to the portal.
- **Five brands, one site:** DFNK, Carlton London, Richard Paadler, Yorksteadd, Greylongg. Each brand hub carries its own identity inside the DFNK shell. Spelling is **Paadler** (double a) — always.
- **MOQ 5 pieces per style**, sizes can be mixed within a style.
- **Tier pricing** per style: 5–24, 25–99, 100–499, 500+ (500+ = "Quote").
- **Price gate:** logged-out users see only "From ₹___ at MOQ 5". Tier prices, stock, cart and checkout unlock after GST approval.
- **Inventory:** 45 styles × 25 colours × 6 sizes (S, M, L, XL, XXL, 3XL) = up to 6,750 variants. SKU format `BRAND-STYLE-COLOUR-SIZE`, e.g. `RP-PL01-NVY-M`.
- Buyers are shop owners ordering mostly **from phones on 4G**. Design mobile-first.

## Screens to mock up (Annexure B)

| # | Screen | Audience |
|---|---|---|
| B1 | Home | Public |
| B2 | Category / brand hub (filters: brand, 25 colours, 6 sizes, fabric/GSM, stock) | Public |
| B3 | Product page, logged out (login/register panel instead of prices) | Public |
| B4 | Sign-up with live GSTIN check (4 steps: Mobile OTP → GST & business → Shop details → Submit; "No GSTIN?" side panel) | Buyer |
| B5 | Existing store claims account (OTP → confirm record + GSTIN) | Buyer |
| B6 | Product page logged in: tier table + colour × size order grid with live stock, MOQ check, last-bought/reorder | Buyer |
| B7 | Order (cart) with MOQ check, one-click fix, tier upsell, GST split, 30-min stock hold | Buyer |
| B8 | Checkout: address + pincode check, GST invoice details, UPI / net banking / bank transfer (credit terms shown as "later") | Buyer |
| B9 | Buyer account: open orders, monthly spend, tier, sales contact, orders table with invoice + reorder, saved lists, back-in-stock alerts | Buyer |
| B10 | Admin: buyer approvals queue | Admin |
| B11 | Admin: inventory overview | Admin |
| B12 | Admin: variant stock matrix (colour × size) | Admin |
| B13 | Admin: stock inward (GRN) + bulk CSV/Excel upload with preview | Admin |
| B14 | Admin: inventory reports | Admin |
| B15 | Mobile views (home, order grid, reorder) with fixed WhatsApp button | Buyer |

Also in scope as public SEO pages if asked: MOQ & pricing, GST & invoice, shipping, white label, sublimation, export surplus, about/trust, FAQ.

Order of work per the MoU: **mobile designs first, then desktop**, then brand hub styling, then admin/inventory screens.

## How to build the mockups

- **Plain static HTML + CSS** (small vanilla JS only for interactions worth demonstrating, e.g. order grid totals, MOQ warning, tier switch, tabs). No framework, no build step, no backend. Every page must open by double-clicking the file and also work when published as a shareable link.
- Structure:
  ```
  index.html            ← gallery/landing linking every screen, grouped Public / Buyer / Admin / Mobile, with status (Draft / In review / Approved)
  assets/css/tokens.css ← colours, fonts, spacing, radii as CSS variables
  assets/css/base.css   ← shared components (header, footer, buttons, pills, tables, grid cells, admin sidebar)
  assets/img/           ← logos and placeholder imagery
  pages/b01-home.html … pages/b15-mobile.html
  ```
- Name files after their wireframe code (`b06-product-order-grid.html`) so feedback can reference "B6" unambiguously.
- Every page is responsive; check at 375 px (phone) and 1440 px (desktop). B15 may also show phones side-by-side in device frames.
- Keep shared pieces (header logged-out, header logged-in, admin shell, footer) identical across pages — copy from one source, don't redesign per page.
- Add a small fixed "Mockup · B6 · v1" label in a corner of each page so screenshots and feedback stay traceable. Bump the version on each revision round.

## Design rules

- **Brand:** use DFNK's logo, colours and fonts once supplied. Until then, keep everything in `tokens.css` as clearly named placeholders so a swap is one file. Do not invent brand logos for the five brands — use neutral text/wordmark placeholders labelled as such.
- **B2B tone, not retail.** Never use: "Add to Cart" (use **"Add to order"**), star ratings, "instant online discount", consumer copy, "Hello, firstname".
- **Prices:** show as `₹___` unless the user gives real numbers — DFNK sets prices. Do not fabricate prices.
- **Answer-first copy** on public pages: the first line states the fact with its number ("Minimum order is 5 pieces per style. Sizes can be mixed.").
- **Specs in HTML tables** (fabric, GSM, fit, HSN, pack, origin), not images.
- Out-of-stock grid cells greyed and disabled; low stock in amber; zero in red. Stock number shown under each cell.
- Trust signals: GST invoice, pan-India dispatch, MOQ 5, "5 brands, 1 login", one-click reorder.
- WhatsApp is the main sales/help channel: click-to-WhatsApp buttons, fixed WhatsApp button on mobile.
- Large tap targets (≥44 px), readable on small phones, light pages (built for 4G — avoid heavy images/animations).
- Accessible: real labels on inputs, sufficient contrast, visible focus states.
- Hindi + English is a "should have" — design layouts that tolerate longer Hindi strings; add a language toggle in the header.

## Sample data

Use realistic, clearly fictional data consistent with the wireframes: store "Sharma Garments, Karol Bagh, Delhi", GSTIN `07ABCDE1234F1Z5`, style "Classic Piqué Polo · RP-PL01 · Richard Paadler", "Crew Neck Tee · DF-TS04", order numbers `DF-10234`, etc. Never put real customer data from DFNK's store database into mockups.

## Client review workflow

1. Build or revise a batch of screens.
2. Update `index.html` statuses.
3. Share for review (publish as a private link or zip — confirm with the user before sharing anything outward).
4. Client gives consolidated feedback in one document within 1 working day.
5. Two revision rounds are included at UI stage (SOP 4). Note the round number in the version label; further rounds are change requests — mention this to the user when a third round starts.
6. Approval must be in writing (email or project WhatsApp group). Mark a screen Approved only when the user says it was approved.

Timeline reference (MoU): mobile UI 7–9 Dec 2026, desktop + brand hubs + admin 10–11 Dec, final design sign-off **Sat 12 Dec 2026**.

## Don't

- Don't build real auth, APIs, GST verification, payments or databases — simulate states visually (e.g. show the "GSTIN active · auto-filled" success state).
- Don't add features outside the MoU scope without flagging them as suggestions.
- Don't include confidential MoU content (commercials, contacts) in client-facing mockup pages.
