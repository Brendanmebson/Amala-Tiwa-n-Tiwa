# Àmàlà Tiwa n Tiwa: design direction

Status: **draft for client review** · 24 Nov 2026 · Phase A (audit) output.
Nothing in this file has been built yet. Sections marked **Decision needed** block parts of Phase C.

---

## 1. What we actually have (audit)

| Resource | Found | What it changes |
| --- | --- | --- |
| Build Pack | `Àmàlà Tiwa n Tiwa — Website Build Pack.docx` (text copy in `docs/build-pack.txt`) | Source of truth for flow, data model, copy deck |
| Logo | `Brand/logo@2x.png` (894px), `Brand/logo.jpeg` (447px). **Raster only, no SVG/AI/PDF.** | Colours sampled from flat pixel fills, not guessed. A vector is still needed for print and crisp favicons (TODO_CLIENT) |
| UI references | `UI References/` 3 PNGs (FreshBox, Spyfo, light minimal template) | Layout lessons, below |
| Social posts | `Social Posts/What Your Meal Says/` 3 posts | **The only photos of the brand's own food** (ofada + sauce, jollof + plantain + turkey, yam porridge + fish). Also the brand's graphic system in the wild |
| Videos | `Videos/` promo (brand's own, 1280×720) + 2 TikTok creator reviews | The brand's real interiors, counter, staff, storefront; **the in-store menu board**; the Ikorodu address; a dated receipt with prices |
| Food photos | `Food Photos/` 41 JPGs | **All from Wikimedia Commons, by third parties.** None are this brand's food. See §8 |

### New facts found in the client's own files (not in the Build Pack)

- **The in-store menu board** (promo video, 0:18). Overrides the Build Pack's "suggested" items:
  - Continental dishes: Beans Porridge, Fried rice, Jollof rice, Spaghetti, Ofada sauce, Ofada rice, White rice, White rice & Beans, Yam porridge, Moi-moi, Village Rice, Yam and Egg Sauce
  - Protein: Egg, Croaker, Peppered goat meat, Chicken, Turkey, Small turkey, Tilapia fish, Ogunfe, Small beef, Assorted, Titus fish, Panla, Big beef
  - Swallows: Amala black, Eba, Pounded yam, Semovita, Fufu
  - Soups: Efo riro, Egusi, Okro, Goat meat pepper soup
  - Gbegiri and ewedu are not printed on the board, but both reviews show and name them, so they stay.
- **Ikorodu address** (promo end card): "for gb Ikorodu – Sagamu road, 12B, Ikorodu – Sagamu road, Opposite Ayonnusi Estate, Ikorodu".
  A receipt in the "I didn't regret it" review reads "GB AMALA TNT IKORODU 1 … Obafemi Awolowo Way … Ikorodu", which may be a **second** Ikorodu outlet. Flagged.
- **Receipt prices, Ikorodu, 8 Apr 2025** (creator's receipt, 19 months old): Amala ₦300 per wrap, Assorted ₦300 per piece, Small beef ₦300, Goat meat ₦2,500, Moi-moi ₦700, Bigi water ₦250, Fanta ₦650, Pepsi ₦500. The creator also says on camera "amala here goes for 300". **Not used as live prices** (see §8).
- Drinks in the wild: Bigi water, Fanta, Pepsi, Coca-Cola (opening day).

### Subject inventory (things only this brand has)

1. The logo is a **speech bubble with a face**: two drops of pepper oil fly off "Àmàlà", "tiwa n tiwa" is the smile, and a **tongue licks the lips**.
2. The logo line **"à jẹ pọ́nu lá"** (food so good you lick your mouth). The Build Pack's "lick your mouth and ask for more" is the same idea.
3. The name: "tiwa n tiwa", *ours is ours*.
4. The **goat mural** bursting out of the wall at Ikorodu. Ògúnfẹ̀ is goat meat.
5. Graffiti "AMALA" wall lettering in pink, yellow, green and black. Murals of a woman turning amala in a pot and women pounding in a mortar.
6. Orange chairs, green and blue trays, staff in Ankara-print aprons, steel pots on the fire.
7. The counter sits **inside a GB supermarket** ("for your area GB"), the brand's one constraint and its best wayfinding.
8. The social-post device: a **peach speech-bubble pill with a tail**, a burnt-orange **plate halo**, curved hand-lettered dish names, and a white caption card that opens in bold Pidgin ("You dey classy, …").
9. The printed menu board: "OUR FOOD MENU", chunky white letters, white rounded panels on orange.
10. Numbers: opened May 2024; ₦300 a wrap (2025 receipt); 5 areas (Akesan, Agbara, Egbeda, Ajah, Ikorodu).

---

## 2. Palette (from the logo first)

Sampled with Pillow from flat-fill pixels (mode of each region), not by eye.

| Source | Sample | Hex |
| --- | --- | --- |
| Logo field | 107,280 px, single value | **#FC3E02** |
| Logo "Àmàlà" wordmark | mode | **#363435** |
| Logo tagline | mode | #000000 / #212121 |
| Logo bubble | | #FFFFFF |
| Social post field | mode | #FE673C |
| Social post plate halo | mode | #C8502E |
| Social post pill fill | mode | #FEE0D6 |
| Social post pill text | mode | #833F22 |

### Roles

| Role | Token | Hex | From | Use |
| --- | --- | --- | --- | --- |
| Primary | `--vermilion` | #FC3E02 | Logo | Big flat fields, the bubble motif, display type ≥ 24px bold, logo |
| CTA | `--ata` | #C93100 | Vermilion darkened on the same hue for text contrast | Every button and link that carries text |
| CTA pressed | `--ata-deep` | #B82D00 | Same | Hover/pressed |
| Text | `--ink` | #363435 | Logo wordmark | All running text on white and peach |
| Text on vermilion | `--ink-deep` | #1E1A17 | Build Pack charcoal (logo black is too flat) | Small text set on a vermilion field |
| Background | `--paper` | #FFFFFF | Logo bubble | Page ground |
| Surface | `--peach` | #FEE0D6 | Social posts | Second ground: menu bands, sheets, chips |
| Support (brand) | `--clay` | #833F22 | Social posts | Local names, secondary headings, dark field alternative |
| Plate halo | `--halo` | #C8502E | Social posts | The round field behind food photographs (decorative) |
| Accent | `--gbegiri` | #E3A72F | Build Pack (the logo has no third colour) | Price pills (as a fill with ink on top), focus ring, the current status pulse |
| Support (state) | `--ewedu` | #3F6B2A | Build Pack | Veg tag, "Open now", success |
| Muted text | `--muted` | #6B625C | Derived, warm grey | Secondary notes only, never body copy |

The Build Pack's Amala Brown (#4A2C1D) and Elubo Cream (#FBF3E4) are **dropped**. The logo's ground is white, and cream with rust is the stock "AI restaurant" palette this brief bans.

### Contrast (WCAG 2.2, computed)

| Text / ground | Ratio | Verdict | Rule |
| --- | --- | --- | --- |
| Ink #363435 / white | 12.36 | AA | Body |
| Ink / peach | 9.91 | AA | Body on surfaces |
| White / ata #C93100 | 5.35 | AA | Buttons at any size |
| Ata / white | 5.05 | AA | Text links |
| Ink-deep #1E1A17 / vermilion | 4.80 | AA | Small text on vermilion fields |
| White / vermilion #FC3E02 | 3.60 | **Large only** | White on vermilion only at ≥ 24px, or ≥ 19px bold |
| Vermilion / white | 3.40 | **Large only** | Vermilion type on white only for display sizes |
| Clay #833F22 / white | 7.34 | AA | |
| Clay / peach | 6.24 | AA | |
| Ink / gbegiri gold | 5.79 | AA | Price pill |
| Gold / ink | 5.79 | AA | Gold text on charcoal fields |
| White / ewedu | 6.27 | AA | "Open now" badge |
| Ewedu / white | 5.92 | AA | Veg tag text |
| Muted / white | 5.62 | AA | Notes |
| White / coral #FE673C | 2.91 | **Fail** | Coral is never a text ground. Kept out of the system |

---

## 3. Type

Every candidate was checked by loading the font file's cmap with fontTools for à è ẹ ọ ṣ Ẹ Ọ Ṣ, combining U+0300/0301/0323, and ₦.

| Font | Result |
| --- | --- |
| Bricolage Grotesque (Build Pack heading) | **Fails: no ṣ / Ṣ** |
| DM Sans (Build Pack body) | **Fails: no ẹ ọ ṣ, no combining dot below, no ₦.** Every price and half the Yoruba would fall back to a system font |
| Archivo Black (Build Pack alternative) | Fails: no ẹ ọ ṣ ₦ |
| Fraunces Italic (Build Pack accent) | Passes all |
| **Anybody** (variable: width 50–150, weight 100–900) | **Passes all** |
| **Plus Jakarta Sans** | **Passes all** |
| Also passing: Big Shoulders Display, Unbounded, Lexend, Public Sans, Work Sans | |
| Also failing: Figtree, Rubik, Sora, Manrope, Instrument Sans, Albert Sans, Atkinson, Hanken, Schibsted, Onest (₦), Be Vietnam Pro, Geologica, Familjen | |

**Pairing**
- **Display: Anybody.** At width 60–75 and weight 900 it is the Spyfo poster headline. At width 100–120 and weight 800 it has the FreshBox chunk. One file covers both, so the page uses one display family. Condensed for the hero and section heads, normal width for dish names.
- **Body and UI: Plus Jakarta Sans** 400/500/700. Open shapes, holds up at 15–16px on cheap screens, has tabular figures for prices.
- **Accent: Fraunces Italic 500**, only for Yoruba phrases ("tiwa n tiwa", "à jẹ pọ́nu lá"), wrapped in `lang="yo"`. That makes a third face, which goes against the taste skill's "two at most". It is kept because the Build Pack asks for it and it only ever sets short phrases. If it reads as costume in review, it goes.
- next/font subsets: `latin`, `latin-ext` (ṣ U+1E63) and `vietnamese` (ẹ U+1EB9, ọ U+1ECD). Without `vietnamese`, ẹ and ọ silently fall back.
- Stacked marks (ẹ̀, ọ́) depend on GPOS mark positioning. The Pillow specimen (no shaping engine) misplaces them. They will be re-checked in Chromium in the `/styleguide` screenshot before sign-off.

**Scale** (five steps, fluid). Display XL `clamp(56px, 11vw, 168px)` (Anybody 60/900, tracking −0.03em, leading 0.86) · Display `clamp(36px, 5.2vw, 76px)` · Title `clamp(22px, 2vw, 28px)` · Body 16/17px, leading 1.55 · Small 14px (never below 13px).

---

## 4. The three references

### Ref 1: FreshBox (bold type, yellow/brown): **leads the Home page**
- **Take:** headline as architecture (huge heavy type the photo cuts through); one dominant food object per block; filled colour tiles that hold a dish, a price and one action; alternating dark and light fields; the "HUNGRY? WE ARE READY." close (the Build Pack has its own version: "Hungry? Your amala dey wait.").
- **Leave:** all-caps everywhere; stock-model photography; the six-square category row (an icon grid); floating burger and tomato stickers; yellow/brown (not this brand's colours); identical promo tiles.

### Ref 2: Spyfo (dark hero, red): **leads detail styling**
- **Take:** condensed heavy display type; the plate photo **cut into a circle and pushed off the right edge** with an arc wrapping it (this becomes our halo); confident red action buttons; menus shown as compact lists with small round thumbnails; the outdoor/interior photo strip.
- **Leave:** dark moody restaurant photography (our place is bright and loud); "WELCOME TO …" headline; outline ghost buttons on dark; fine-dining copy ("culinary experience"); the auto-playing testimonial carousel.

### Ref 3: Light minimal template: **leads the Menu and ordering flow**
- **Take:** calm, light, legible ordering surfaces; round dish thumbnails in a consistent size; price + "Order" as one tidy unit; a clear search entry in the bar. The menu page is a tool and has to read at a glance on a cheap phone.
- **Leave:** everything that makes it a template: lorem ipsum, chef avatars, star rows, "Experience the perfect blend of flavor", the timid grey palette, tiny type.

### How they combine
One system: **ref 3's calm on the surfaces people work in** (menu list, sheet, cart, checkout, tracking, admin), **ref 1's poster scale on the surfaces people scroll** (Home, About, Branches, Bulk), and **ref 2's details everywhere** (condensed type, circle-cropped plates with a halo, red actions, list-with-thumbnail menus).

---

## 5. The idea

> On this page, **the logo's licking-lips speech bubble** becomes **the one shape that runs the whole system**.

Competitor test: put "Amala Ibadan" (also in GB stores) or "Abeke Alamala" in that sentence. Neither has the bubble, the tongue or "à jẹ pọ́nu lá". The sentence no longer works, so the idea belongs to this brand.

The bubble (a circle with a short tail at the lower left, where the tongue leaves the logo) appears at four scales:

1. **Hero:** one vermilion bubble about 120vh across, cropped by the right edge, holding the real plate photo. The headline "Korrect Àmàlà. Korrect Ògúnfẹ̀." sits on white to its left. On a phone, the bubble rises from the bottom.
2. **Photo mask:** every dish photo sits inside a halo circle (the social posts' device), with the bubble tail at the lower left.
3. **Controls:** the floating cart button and the WhatsApp button are bubbles with a tail. The price sits in a gold pill.
4. **Dividers:** the curved smile from the logo, drawn as one thick vermilion arc, separates the two halves of the Home page. It replaces the Build Pack's adire strip (see below).

**The tongue lick** is the one moment of character in motion. When an item is added to the cart, the cart bubble bumps and a tongue flicks once (180ms, transform only). It is off under `prefers-reduced-motion`.

**Live thing (Home):** "What your plate say about you?", lifted from the brand's own post series. Pick swallow, soup and protein (thumb chips). The plate builds in the halo, the caption card writes itself in the brand's voice, and "Add this plate" opens the item sheet pre-filled. Without JavaScript it is a link to `/menu#combos`.

### Motifs from the social posts, and where they go
| Motif | Site use |
| --- | --- |
| Peach speech-bubble pill with tail | Section titles on Home ("Wetin you go chop today?") and the "Finished for today" sold-out flag |
| Burnt-orange plate halo | Behind every dish photo and typographic placeholder |
| White caption card, bold Pidgin lead-in | Review quotes and the "What your plate say" result |
| Curved hand-lettered dish names | **Not used.** We have no licence for that script, and faking it with a web font would look cheap |
| Adire divider (Build Pack) | **Replaced** by the logo's smile arc. Adire does not appear anywhere in the brand's own material, and a pattern strip is the decoration this brief bans |

---

## 6. Page composition (taste-skill draw "One motif", seed 1693004047, palette and type kept from brand)

Home, top to bottom, as claims with proof:

| Section | Claim | Proof | Blueprint |
| --- | --- | --- | --- |
| Hero | This is korrect amala, order it now | Real plate in the bubble, "Order now" + "Find a branch" | Giant cropped shape |
| Signature plates | We cook more than amala | Amala + Abula, Ogunfe, Ofada, Efo riro, Yam porridge; photos where real, typographic halo cards where not | Square plate, spare text (tabs = dishes) |
| How to order | It takes three steps | Pick → Pay → Chop, three growing tiles | Tiles that grow |
| Menu teaser | Here is the board | Two-column list with photo bullets, straight from the in-store board | Two-column menu, photo bullets |
| Reviews | People came back happy | Verbatim creator quotes plus the video facade | Portrait and offset quotation |
| Branches | We dey your area | 5 areas inside GB | Compact list on peach |
| About teaser | Tiwa n tiwa: ours is ours | Interior and mural stills from the promo | Inset panel, bubble-masked photo |
| CTA | Hungry? Your amala dey wait. | Order button | Action tile |
| Footer | The mark, built large | Logo bubble at full width, links, WhatsApp, GB | The mark, built large |

**Menu, cart, checkout, tracking and admin are app screens**, governed by the taste skill's app-screen rules: quiet surfaces, dense but legible, no poster tricks.

**House-rule conflicts with the Build Pack, and how they're settled**
- Build Pack: card radius 20px plus a shadow on every card. Taste: no shadows at rest. **Settled:** no resting shadows. Surfaces separate by a tone step (white / peach). Shadows only on the sheet, drawer and floating cart bar, which really float.
- Build Pack: pill buttons (999px). Taste: decide once. **Settled:** pill, everywhere, because it echoes the bubble. One image radius (full circle for dishes, 20px for interiors).
- Build Pack: "Signature" tag pills. Taste: no pill badges above headlines. **Settled:** tags sit inside menu rows only, never above a heading.

---

## 7. Imagery plan

In order of preference:
1. **Brand's own food:** the three social-post plates, cut out. Used in the hero (ofada), signature plates and the "What your plate say" builder.
2. **Brand's own footage:** stills from the promo video (counter, staff serving from steel pots, the goat mural, AMALA graffiti wall, full dining room, storefront). Used in About, Branches, the footer band, and as one muted loop (≤ 600KB WebM/MP4, poster frame) in the About teaser.
3. **Creator footage** (reviews): poster frames only, behind a tap-to-load facade, linked to the original. Embedding needs the creators' permission (TODO_CLIENT).
4. **Typographic placeholder:** for every dish with no real photo, a halo circle in peach with the dish's local name set in Anybody, plus the bubble tail. No fake food images.
5. **Wikimedia food photos:** see §8. Not used until the client decides.

The taste skill's dealt "Mountain" photo set is **not used**: it has nothing to do with this subject.

---

## 7b. Reviews

**Not transcribed yet.** The local Whisper run failed because the disk was full. The burnt-in captions show only fragments ("they are very generous", "amala here goes for 300", "with plenty gbegiri"), which is not enough to quote word for word. Neither video file carries the creator's handle. The Ikorodu review's on-screen tag reads "Food honest review". Handles and original URLs are needed from the client (TODO_CLIENT).

## 8. Decisions needed before Phase C

1. **Wikimedia food photos.** The brief bans "photos of other restaurants' food". All 41 photos in `Food Photos/` are third-party Commons photos (CC BY / BY-SA, attribution required). Options: (a) do not use them, with typographic placeholders until a shoot (**my default**); (b) use them on the menu as "serving suggestion" stand-ins with a visible credit, swapped out after a shoot. The site is built so this is a data change (`menu_items.image_url`), not a redesign. **Update:** the 25 photos with no watermark, branded plate, named vendor or identifiable people are now separated into `Food Photos/Usable – generic/` (README lists credits and the 15 rejected with reasons). Only those 25 are candidates for option (b).
2. **Prices.** No official list. Options: (a) seed everything at 0 ("Price coming soon", Add disabled), as the brief says (**default for production seed**); (b) a separate `seed.demo.sql` for the test environment only, with the Apr-2025 receipt prices, so the Paystack test flow can run end to end. Both will be built. The production seed stays at 0 until the client sends prices.
3. **Menu source.** The in-store board (Ikorodu, client's own promo) lists more than the Build Pack and differs from it: Spaghetti, Beans porridge, Village rice, Croaker, Titus, Panla, Tilapia, Turkey, Chicken, Okro and Goat meat pepper soup are on the board. Afang and Edikang Ikong are not, and neither are Gbegiri and Ewedu (though the reviews show both). **Default:** seed the union of the board, plus gbegiri, ewedu, abula and combos from the Build Pack. Afang and Edikang Ikong are seeded inactive until confirmed.
4. **Ikorodu.** One outlet or two (Sagamu Road 12B vs Obafemi Awolowo Way on the receipt)?
