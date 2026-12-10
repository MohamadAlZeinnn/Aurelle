# Aurelle Product Corrections Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Correct Aurelle's pricing, scent data, WhatsApp ordering, product information, footer contact, and static SEO while preserving the existing UI and interaction design.

**Architecture:** Extend the existing `src/data.ts` configuration with typed single-mask/box offers, confirmed scent names, and bag-key helpers. Keep the current product, bag, FAQ, footer, and metadata surfaces, changing only their data-driven content and the minimum controls needed for product selection. Product images are optional data references so missing originals never become fabricated packaging.

**Tech Stack:** React 18, TypeScript, Vite, global CSS, Node built-in test/assert tooling for targeted static checks.

**Spec:** `docs/superpowers/specs/2026-12-10-aurelle-product-corrections-design.md`

## Global Constraints

- Do NOT redesign the website or change existing UI, layout, typography, colors, animations, spacing, or responsive behavior.
- Single steam eye mask: `$4`; box of 5 steam eye masks: `$15`; original box price: `$25`; promotion: `Christmas Offer`; box discount: `40%`.
- Use `+961 71 320500` for WhatsApp ordering.
- Confirmed scents are Chamomile, Unscented, Lavender, Green Tea, and Rose only.
- Do not invent delivery fees, delivery times, payment methods, social URLs, medical guarantees, or product images.
- Do not overwrite the existing user modification in `yarn.lock`.

## Review Focus

- Legacy bag entries keyed only by scent must still be interpreted as box purchases after the new offer key format is introduced; cover with a migration check in the data/order test.
- Mixed single-mask and box lines must calculate item totals and WhatsApp totals independently; cover with price/message assertions.
- A missing product-image file must fall back safely without breaking the existing package container; cover with a static asset check and report the missing originals.
- Unknown delivery/payment/social business facts must remain unadvertised rather than becoming guessed values; cover with source checks for empty config and conditional FAQ/footer rendering.
- Metadata and JSON-LD must contain no stale `$20` value while preserving crawler-visible static HTML; cover with an index metadata check.

---

### Task 1: Centralize offers, scents, and bag-key semantics

**Files:**
- Modify: `src/data.ts`
- Create: `tests/product-corrections.test.mjs`

**Interfaces:**
- Produces `SINGLE`, `BOX`, `OFFERS`, `PROMOTION`, `BOX_DISCOUNT`, `OfferId`, `bagKey()`, and `parseBagKey()` for product and bag consumers.
- Preserves the existing `Bag` record shape as a string-to-number map so local storage remains compatible.

- [ ] **Step 1: Write the failing test** asserting the required offer values, 40% discount, confirmed scent names, WhatsApp digits, and legacy/new bag-key parsing behavior.
- [ ] **Step 2: Run `node --test tests/product-corrections.test.mjs` and verify it fails because the new exports and corrected values do not exist.**
- [ ] **Step 3: Implement the minimal typed offer constants, scent names, WhatsApp number, and bag-key helpers in `src/data.ts`; keep empty unverified delivery/payment/social fields unchanged and leave product image references empty until original files are available.**
- [ ] **Step 4: Run the focused test and verify it passes.**

### Task 2: Add single-mask selection and correct bag/WhatsApp pricing

**Files:**
- Modify: `src/ProductSection.tsx`
- Modify: `src/App.tsx`
- Modify: `src/BagDrawer.tsx`
- Modify: `src/strings.ts`
- Modify: `tests/product-corrections.test.mjs`

**Interfaces:**
- Consumes the offer and bag-key helpers from Task 1.
- `ProductSection` passes `(variantId, quantity, offerId)` to the existing add callback.
- `BagDrawer` renders each parsed line with its offer label/price and builds WhatsApp messages from the same offer data.

- [ ] **Step 1: Extend the failing test with assertions for single-mask and box line labels/prices, mixed totals, scent inclusion, and the new WhatsApp number.**
- [ ] **Step 2: Run the focused test and verify it fails against the current box-only implementation.**
- [ ] **Step 3: Add the existing-style product-type radio choice and offer-aware price display to `ProductSection.tsx`, update `App.tsx` to store offer-specific bag keys, and update `BagDrawer.tsx` to parse/migrate lines and calculate/message totals per offer.**
- [ ] **Step 4: Update only the related strings in `src/strings.ts` for offer labels, promotion copy, WhatsApp line formatting, and scent-based FAQ wording.**
- [ ] **Step 5: Run the focused test and verify it passes, then run `npm run build`.**

### Task 3: Correct product information, FAQ safeguards, and footer contact

**Files:**
- Modify: `src/data.ts`
- Modify: `src/StorySections.tsx`
- Modify: `src/FaqSection.tsx`
- Modify: `src/SiteFooter.tsx`
- Modify: `src/strings.ts`
- Modify: `tests/product-corrections.test.mjs`

**Interfaces:**
- Consumes confirmed scent and WhatsApp configuration from Task 1.
- Keeps the existing FAQ and ritual components and their CSS hooks.

- [ ] **Step 1: Extend the failing test with assertions for the five packaging-based ritual steps, single-use/children/eye-condition precautions, and a WhatsApp footer link while unknown delivery/payment/social fields remain empty.**
- [ ] **Step 2: Run the focused test and verify it fails because the current ritual is hidden and the footer lacks WhatsApp.**
- [ ] **Step 3: Add the requested usage steps and cautious safety copy to the existing configuration/FAQ data without unsupported therapeutic claims; keep delivery/payment answers conditional or explicitly confirmable on WhatsApp.**
- [ ] **Step 4: Add the WhatsApp link to the existing footer structure using the centralized number; do not add unverified Instagram/TikTok URLs.**
- [ ] **Step 5: Run the focused test and verify it passes.**

### Task 4: Update crawler-visible metadata and handle product-image availability

**Files:**
- Modify: `index.html`
- Modify: `src/ProductSection.tsx`
- Create or add only if accessible: `src/assets/products/*`
- Modify: `tests/product-corrections.test.mjs`

**Interfaces:**
- Metadata remains static in `index.html` for crawler access.
- Product image rendering uses an authentic supplied image only when a real file exists; otherwise the current component remains safe and the missing asset is reported.

- [ ] **Step 1: Extend the failing test with exact title/description/OG/Twitter/JSON-LD assertions and a check that no `$20` or old WhatsApp number remains.**
- [ ] **Step 2: Run the focused test and verify it fails against the current metadata.**
- [ ] **Step 3: Update `index.html` with the Christmas Offer title/description, corrected product offers, and safe static metadata; omit `og:image` rather than pointing at a fictional or non-authentic asset when no authentic file is available.**
- [ ] **Step 4: Wire accessible supplied packaging files into the existing collection image container without changing its dimensions, animation, or CSS; if the files are not exposed to the workspace, record that exact gap instead of generating replacements.**
- [ ] **Step 5: Run the focused test and verify it passes.**

### Task 5: Full verification and diff review

**Files:**
- Modify only files required by Tasks 1–4.

- [ ] **Step 1: Run `node --test tests/product-corrections.test.mjs`.**
- [ ] **Step 2: Run `npm run build`.**
- [ ] **Step 3: Run `rg -n -i '\$20|76831948|Powder Blue|Golden Cream' src index.html` and verify no outdated customer-facing references remain.**
- [ ] **Step 4: Run `git diff --check` and inspect `git diff --stat` plus the full diff for unchanged styling hooks and unrelated edits.**
- [ ] **Step 5: Report build/test results, modified files, missing image assets, and unverified business information.**
