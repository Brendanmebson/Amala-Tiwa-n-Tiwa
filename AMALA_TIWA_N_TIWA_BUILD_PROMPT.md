# Build Prompt: Àmàlà Tiwa n Tiwa Website

You are a senior product designer and front-end engineer with 10+ years shipping restaurant and e-commerce sites. Build a professional, fully working website with online ordering for **Àmàlà Tiwa n Tiwa**, a Lagos amala brand owned by Grocery Bazaar Ltd (GB).

Do not ship a generic template. Every screen should look like a studio designed it for this one brand: built from its real logo, its real food and the three UI references provided, not from default component-library styling.

---

## 0. Resources you have been given

Find and read every one of these before writing any code. If a folder name differs, search the project for it.

| Resource | Location (adjust to actual paths) | What to use it for |
| --- | --- | --- |
| Build Pack (business dossier, brand guide, design spec, tech spec, copy deck, checklist) | `/docs/build-pack.md` (or the attached document) | Source of truth for facts, menu, branches, data model, ordering flow and copy |
| Logos | `/brand/logos/` | Exact brand colours, wordmark shape, icon. **Overrides the proposed palette in the Build Pack** |
| UI reference 1, 2, 3 | `/references/ui-1.*`, `ui-2.*`, `ui-3.*` | Layout, composition, type scale, spacing rhythm, component styling |
| Social posts | `/brand/social/` | Real food photos, real captions, tone of voice, graphic motifs, colour use in the wild |
| Video reviews | `/brand/reviews/` | Customer quotes for the reviews section, poster frames, praise to feature |

**Rules for resources**
- Never invent facts. Names, phone numbers, branches, dishes and prices come only from the Build Pack or the client's files. If a value is missing, use the placeholder the Build Pack specifies ("Price coming soon", "Confirm hours") and add it to `TODO_CLIENT.md`.
- Never use stock photos or AI-generated food images. Use the brand's own photos from the social posts. Where no real photo exists for a dish, use a tasteful typographic placeholder card in brand colours, not a fake image.
- Brand name is always **Àmàlà Tiwa n Tiwa**, with tone marks on Àmàlà. Never "Amala Tiwa Tiwa".
- Transcribe review quotes word for word from the videos. Credit the creator's handle and link to the original video.

---

## 1. Skills to load and when

Load each skill with the Skill tool at the phase shown and follow it. If a skill is not available, apply its principles from memory and say so in your progress notes.

| Phase | Skills |
| --- | --- |
| Audit and direction | `design-taste-frontend` (anti-slop direction and pre-flight), `anthropic-skills:impeccable` (shape/critique), `anthropic-skills:ui-ux-pro-max` (industry-matched design system and pre-delivery checklist), `anthropic-skills:frontend-design` |
| Brand and tokens | `anthropic-skills:brand-identity-guidelines`, `design:design-system`, `hzblj-skills:tailwind` |
| Component architecture | `hzblj-skills:atomic-design`, `hzblj-skills:component-architecture`, `hzblj-skills:compound-components`, `hzblj-skills:hooks`, `hzblj-skills:type-safety`, `hzblj-skills:nextjs-routing`, `hzblj-skills:project` |
| Visual polish | `hzblj-skills:ui-typography`, `hzblj-skills:ui-surfaces`, `hzblj-skills:ui-interactions`, `hzblj-skills:polish` |
| Motion | `anthropic-skills:emil-kowalski-skills`, `hzblj-skills:ui-motion`, `hzblj-skills:css-animations`, `hzblj-skills:gsap-react`, `hzblj-skills:gsap-scroll-trigger`, `hzblj-skills:gsap-text`, `hzblj-skills:gsap-performance` (GSAP only where CSS cannot do it) |
| Copy | `design:ux-copy`, `anthropic-skills:stop-slop`, `hzblj-skills:unslop` |
| Admin reports | `dataviz` |
| Quality | `hzblj-skills:performance`, `design:accessibility-review`, `design:design-critique`, `hzblj-skills:clean-review`, `engineering:testing-strategy`, `engineering:deploy-checklist` |

---

## 2. Work in this order

### Phase A — Audit (no code yet)
1. Read the Build Pack end to end.
2. Look at every logo file. Pull exact hex values from the vector or SVG source, never by guessing from a screenshot, and record them.
3. Study each UI reference. Write `/docs/design-direction.md` with:
   - For each reference: what to take (layout pattern, hero composition, card style, nav, type treatment, spacing, how it shows food) and what to leave out.
   - How the three combine into one system. Name which reference leads the Home page, which leads the Menu and ordering flow, and which leads detail styling.
   - The final palette: logo colours mapped into the roles Primary, CTA, Accent, Support, Background and Text. Use Build Pack values only where the logo leaves a role empty. Check every text/background pair against WCAG AA.
   - The final type pairing, with each font checked for à è ẹ ọ ṣ.
   - Motifs taken from the social posts (patterns, stickers, frames, badges) and how the site uses them.
4. Run the `design-taste-frontend` and `ui-ux-pro-max` checks against the direction, fix it, and only then start building.

### Phase B — Design system
- Build tokens as CSS variables plus a Tailwind theme: colour roles, type scale (fluid with `clamp`), spacing scale, radii, shadows, motion durations and easings.
- Build primitives (atoms) first: Button, Tag, Price, Input, Select, Radio, Checkbox, QuantityStepper, Badge, Skeleton.
- Then molecules and organisms, as defined in the Build Pack design spec.
- Make a hidden `/styleguide` route showing every token and component in every state, so the design can be reviewed.

### Phase C — Build the pages
Stack, data model, routes, order lifecycle, Paystack flow and security rules are in the Build Pack technical spec. Follow it exactly:
- Next.js 14+ App Router, TypeScript strict, Tailwind.
- Supabase (Postgres, RLS, Realtime, Storage, staff Auth).
- Paystack, with server-side re-pricing and webhook signature verification.
- Zustand cart persisted to localStorage, Zod and React Hook Form.

Pages: Home, Menu (the main ordering page), Cart, Checkout, Order tracking, Branches + branch detail, Bulk Orders (behind a feature flag), About, Contact/FAQ, Terms/Privacy/Refunds, and Admin (live orders board, menu manager, branch settings, reports).

The Menu page is the most important screen. It needs:
- A branch selector.
- Sticky category tabs that scroll-spy: Combos & Packs, Swallow, Soups, Proteins, Rice & Mains, Sides & Extras, Drinks.
- Search and filter chips.
- An item sheet with required and optional modifiers and a live total.
- Sold-out states.
- A floating cart bar on mobile.
It must feel as smooth as Chowdeck or Glovo on a cheap Android phone.

Every flow must actually work end to end:
1. Add to cart.
2. Edit the cart.
3. Checkout with validation.
4. Pay with Paystack in test mode.
5. The webhook marks the order paid.
6. The tracking page updates live.
7. The admin board receives the order with a sound alert.
8. Staff move the order through its statuses.

Pay-on-delivery must work too. Keep WhatsApp ordering as a backup on every page.

### Phase D — Copy
Use the Build Pack copy deck. Headlines carry Lagos Pidgin and Yoruba flavour; prices, addresses, hours, checkout and errors stay in plain English. Run every string through `stop-slop` and `ux-copy`. Write real empty, loading, error and success states, never "Oops! Something went wrong."

### Phase E — Motion and polish
- Motion has a purpose: staggered section reveals, a cart bump on add, sheet and drawer transitions, a status timeline pulse, press feedback at scale 0.97.
- Use 150–300ms with custom easing curves, never `linear` or `transition: all`. Animations must be interruptible.
- Respect `prefers-reduced-motion` everywhere.
- Skip enter animations on first paint above the fold.

### Phase F — QA loop (mandatory)
After each page:
1. Run the app and take screenshots at 375, 768, 1280 and 1440px.
2. Put them next to the UI references and critique them with `design:design-critique` and `impeccable`.
3. Fix the issues, then screenshot again. Repeat until a senior designer would sign the page off.

Before handing over:
- Lighthouse mobile: Performance ≥ 90, Accessibility 100, Best Practices 100, SEO 100 on public pages.
- `design:accessibility-review` pass: keyboard-only checkout, focus rings, 44px tap targets, alt text, `lang="yo"` on Yoruba phrases.
- Throttled 3G test: menu usable in under 3 seconds, hero image under 120KB.
- Tests: unit tests for pricing and cart maths, an integration test for the order API and the webhook (including a bad signature), and a Playwright e2e test of the full order flow.
- `hzblj-skills:clean-review` on the codebase, and `engineering:deploy-checklist` before deploying.

---

## 3. Banned: AI slop

Any of the following counts as a failure. Fix it before showing work.
- Purple, blue or neon gradients; glassmorphism; glowing blobs; random 3D shapes.
- Centred hero + three identical feature cards + testimonial carousel + CTA, the stock SaaS layout.
- Emoji used as icons, mismatched icon sets, or icons in coloured circles everywhere.
- Inter or system fonts as the display face; everything set at one weight; all-caps everywhere.
- Fake stats ("10,000+ happy customers"), invented testimonials, lorem ipsum, placeholder avatars.
- Words like "elevate", "experience the taste of", "culinary journey", "unleash", "seamless", "delightful".
- Uniform 8px radius and identical drop shadows on everything; nothing aligned to a grid.
- Hover effects that scale whole cards; parallax on everything; scroll-jacking.
- Stock photos, AI food images, or photos of other restaurants' food.
- Unstyled browser form controls, or default shadcn styling left untouched.

The site should look like it could only belong to Àmàlà Tiwa n Tiwa: proud Yoruba food, Lagos street energy, GB-level value, with appetite-led photography doing most of the work.

---

## 4. Deliverables

1. A working repo with a README covering setup, env vars, Supabase migrations and seed, Paystack test keys, and how staff edit the menu and prices.
2. `supabase/migrations/*.sql` with RLS policies, plus `supabase/seed.sql` loading branches, categories and items from the Build Pack (unknown prices = 0 = "Price coming soon", Add disabled).
3. `/docs/design-direction.md` and the `/styleguide` route.
4. `TODO_CLIENT.md` listing every missing fact (prices, hours, map pins, delivery zones and fees, Paystack account, photos per dish).
5. A preview deployment on Vercel, plus final screenshots of every page at mobile and desktop sizes.

Report progress after each phase. Show the design direction and the first Home and Menu screenshots before building the rest, so the direction can be corrected early.
