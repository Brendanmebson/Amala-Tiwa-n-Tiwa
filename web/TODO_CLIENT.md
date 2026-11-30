# Waiting on the client

The site is built to run without these, using safe placeholders. Each item says what the site does until it arrives.

## Blocks launch

- [ ] **Price list.** Every item, combo, protein and extra, per branch if prices differ.
  - Until then, every item shows "Price coming soon" and Add is disabled.
  - Test builds (`NEXT_PUBLIC_PRICE_MODE=demo`) use 8 prices from a creator's Apr 2025 receipt. Those must never go live.
- [ ] **Opening hours per branch.** The site uses the host GB store's hours and shows "Hours to confirm".
- [ ] **Paystack account** (brand or GB): secret key, plus the webhook URL `https://<domain>/api/paystack/webhook` set in the dashboard. Until then, checkout offers pay on delivery only.
- [ ] **Delivery zones, fees, packaging fee and minimum order** for each branch.
- [ ] **Payment methods:** which branches allow pay on delivery.
- [ ] **Who watches the admin orders board** at each branch.
  - Staff currently share one password (`ADMIN_PASSWORD`).
  - For per-person, per-branch logins we need each person's email to set up Supabase Auth. The schema is ready.
- [ ] **Terms, Privacy and Refund pages.** They are drafts, marked as such on the site, and need the client's or a lawyer's review.

## Menu

- [ ] **Confirm the menu.** We seeded the in-store board from the Ikorodu promo video, plus gbegiri, ewedu, abula and the Build Pack combos.
  - Seeded but hidden until confirmed: Family Pack, Fish stew, Afang, Edikang Ikong.
- [ ] **Dodo, Takeaway pack, and combo contents.** Dodo is in the jollof post. Confirm all three are sold and priced.
- [ ] **Dish photos.** Only 3 dishes have the brand's own photos: ofada, jollof and yam porridge, cropped from the social posts. Every other dish shows a typographic placeholder.
  - Options: a photo shoot, or sending the original files behind the social posts.

## Branches

- [ ] **Ikorodu: one counter or two?** The promo says 12B Ikorodu–Sagamu Road. A receipt says Obafemi Awolowo Way.
- [ ] **Egbeda street address**, and Google Maps pins for all branches.
  - "Use my location" currently ranks branches by approximate area centres (`approxGeo` in `src/content/branches.ts`). Exact pins make it precise.
- [ ] **New branches.** The site is brand-first: any branch, in a GB store or not, is one entry in `src/content/branches.ts` plus its settings in /admin/branches.
- [ ] **Parent-company credit.** We removed "A Grocery Bazaar brand" from the footer and pages. Grocery Bazaar Ltd appears only in Terms as the legal entity. Confirm the legal name, or restore the credit if wanted.
- [ ] **WhatsApp numbers.** Does +234 916 044 4329 handle all branches?

## Brand and content

- [ ] **Vector logo** (SVG/AI/PDF). The site uses the 894px PNG.
- [ ] **Creator reviews (now live on Home).** Both review videos play on Home. The quotes are only the creators' own on-screen text, copied word for word.
  - **Permission:** written OK from both creators to host their videos on the site. Without it, take them down or link to TikTok instead.
  - **Credits:** their TikTok handles and original URLs. Cards say "Creator review" until we have them. Add them in `src/content/reviews.ts`.
- [ ] **Permission to use promo stills** of staff and customers on the About and Home pages.
- [ ] **Bulk and party orders.** Do they offer them? The page stays hidden until confirmed.
- [ ] **Domain, legal name for the footer, and a brand contact email.**
