# Social-style food images

The 23 photos in `../Usable – generic/`, redrawn in the style of the brand's "What Your Meal Say About You??" posts:
- coral field #FE673C with the burnt-orange halo #C8502E;
- the food in the middle on the dark slate plate the posts use, with a soft shadow;
- the dish name in the peach speech-bubble pill (#FEE0D6, text #833F22).

Images are 1644×1944, the posts' 822×972 at 2×.

| Folder | What |
| --- | --- |
| `*.jpg` | With the dish-name pill |
| `clean/` | Same, no pill (for the website, where text is set in HTML) |
| `cutouts/` | Food on a transparent background (18 of 23; see below) |

**How each image was made**
- **18 are cut out.** The food was separated from its own photo and set on a drawn plate. The original plate is not kept, because the cut-out model drops it.
- **5 are round-cropped.** For beef jollof rice, pounded yam and egusi, goat meat asun, ofada rice, and ofada and jollof, the model couldn't separate the food (dim light, a hand, a plastic tub, trays). Those are the original photo cropped to the plate shape and set inside the rim, so they have no cut-out.
- **Weaker ones, replace first:** Dodo has a faint ghost edge on the left. Amala and ewedu keeps its own striped plate and bowl. Plantain moin moin is still in its ramekin.

**Credit still required.** These are Wikimedia Commons photos by third parties (credits in `../Usable – generic/README.md`), not the brand's own food. Use them as serving suggestions, credit them, and don't add the Àmàlà Tiwa n Tiwa logo to them.

Regenerate with `tools/social-style/social_style.py` (setup at the top of the file).
