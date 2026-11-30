"""Put a food photo into the look of the brand's "What Your Meal Say About You??" posts.

Coral field, burnt-orange halo, the food cut out and served on a dark slate plate
(the plate every brand post uses), soft shadow, and the dish name in the peach
speech-bubble pill at the top.

Setup (once):
    python3 -m venv ~/.cache/amala-tools/venv
    ~/.cache/amala-tools/venv/bin/pip install pillow numpy onnxruntime
    curl -L -o ~/.cache/amala-tools/models/isnet.onnx \
      https://github.com/danielgatis/rembg/releases/download/v0.0.0/isnet-general-use.onnx
    curl -L -o ~/.cache/amala-tools/fonts/jakarta.ttf \
      "https://github.com/google/fonts/raw/main/ofl/plusjakartasans/PlusJakartaSans%5Bwght%5D.ttf"

Run:
    ~/.cache/amala-tools/venv/bin/python3 tools/social-style/social_style.py \
      "Food Photos/Usable – generic" "Food Photos/Social style" [name ...]
"""
import glob
import os
import sys
from typing import Optional

import numpy as np
import onnxruntime as ort
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps

CACHE = os.path.expanduser("~/.cache/amala-tools")
MODEL = os.path.join(CACHE, "models", "isnet.onnx")
FONT = os.path.join(CACHE, "fonts", "jakarta.ttf")

# Template measured from Social Posts/What Your Meal Says/*@2x.png (822x972), drawn at 2x.
K = 2
W, H = 822 * K, 972 * K
CX = 411 * K
FIELD = (0xFE, 0x67, 0x3C)
HALO = (0xC8, 0x50, 0x2E)
PEACH = (0xFE, 0xE0, 0xD6)
CLAY = (0x83, 0x3F, 0x22)
PLATE = (0x2E, 0x2D, 0x37)
PLATE_RIM = (0x4A, 0x49, 0x56)
PLATE_WELL = (0x27, 0x26, 0x2F)

TITLES = {
    "amala-and-egg": "Amala and egg",
    "amala-and-ewedu-with-fish-and-pomo-stew-and-zobo": "Amala, ewedu and fish",
    "amala-and-gbegiri": "Amala and gbegiri",
    "amala-with-ewedu": "Amala and ewedu",
    "amala-with-okra-soup-and-fish": "Amala, okra and fish",
    "amala-with-special-soup-combination": "Amala special combo",
    "efo-riro-with-fried-mackerel-fishes-and-roasted-cowskin": "Efo riro and mackerel",
    "gb-g-r-soup": "Gbegiri soup",
    "pounded-yam-and-egusi-soup": "Pounded yam and egusi",
    "fried-goat-meat": "Fried goat meat",
    "goat-meat-asun": "Goat meat asun",
    "dodo-fried": "Dodo",
    "akara": "Akara",
    "plantain-moin-moin": "Plantain moin moin",
    "jollof-rice-served-with-fish": "Jollof rice and fish",
    "jollof-rice-with-boiled-egg-and-fried-chicken": "Jollof, egg and chicken",
    "beef-jollof-rice": "Beef jollof rice",
    "ofada-rice": "Ofada rice",
    "unpolished-local-rice-and-stew-nigerian-cuisine": "Local rice and stew",
    "ofada-rice-and-stew-on-leaf": "Ofada rice and stew",
    "ofada-rice-and-sauce-complimented-with-moimoi-egg-plantain-a": "Ofada rice and sauce",
    "ofada-rice-and-jollof-rice": "Ofada and jollof",
    "asaro-yam-porridge": "Asaro",
    "yam-porridge": "Yam porridge",
    "water-yam-porridge-01": "Water yam porridge",
}

_session = None


def food_mask(img: Image.Image) -> Image.Image:
    global _session
    if _session is None:
        _session = ort.InferenceSession(MODEL, providers=["CPUExecutionProvider"])
    x = np.asarray(img.resize((1024, 1024), Image.LANCZOS), dtype=np.float32)
    x = x / max(float(x.max()), 1e-6) - 0.5
    raw = _session.run(None, {_session.get_inputs()[0].name: x.transpose(2, 0, 1)[None]})[0][0, 0]
    raw = (raw - raw.min()) / max(float(raw.max() - raw.min()), 1e-6)
    alpha = np.clip((raw - 0.35) / 0.45, 0, 1)
    mask = Image.fromarray((alpha * 255).astype(np.uint8)).resize(img.size, Image.LANCZOS)
    return mask.filter(ImageFilter.GaussianBlur(1.2))


def cut_food(path: str) -> Image.Image:
    img = ImageOps.exif_transpose(Image.open(path)).convert("RGB")
    mask = food_mask(img)
    img.putalpha(mask)
    bbox = mask.point(lambda v: 255 if v > 40 else 0).getbbox()
    return trim_plate_rims(img.crop(bbox) if bbox else img)


def trim_plate_rims(food: Image.Image, fade: int = 14) -> Image.Image:
    """Cut away rows/columns at the edges that are mostly white plate, not food.

    Works inward from each edge and stops at the first line with real food on it,
    so a boiled egg or rice in the middle of the dish is never touched.
    """
    px = np.asarray(food).astype(np.int16)
    alpha = px[..., 3]
    rgb = px[..., :3]
    whiteish = (rgb.min(-1) > 120) & (rgb.max(-1) - rgb.min(-1) < 40) & (alpha > 30)
    solid = alpha > 30

    def is_rim(line_white: np.ndarray, line_solid: np.ndarray) -> bool:
        n = int(line_solid.sum())
        return n == 0 or line_white.sum() / n > 0.6

    # a rim is a thin band; never trim more than 12% from any edge, so white food
    # (pounded yam, eba) or a weak mask can't be eaten away
    h, w = px.shape[:2]
    max_y, max_x = int(h * 0.12), int(w * 0.12)
    top, bottom, left, right = 0, h, 0, w
    while h - bottom < max_y and is_rim(whiteish[bottom - 1], solid[bottom - 1]):
        bottom -= 1
    while top < max_y and is_rim(whiteish[top], solid[top]):
        top += 1
    while w - right < max_x and is_rim(whiteish[:, right - 1], solid[:, right - 1]):
        right -= 1
    while left < max_x and is_rim(whiteish[:, left], solid[:, left]):
        left += 1
    out = np.array(food)[top:bottom, left:right].copy()
    # soften any edge that was cut so it doesn't read as a straight line
    a = out[..., 3].astype(np.float32)
    ramp = np.linspace(0, 1, fade, dtype=np.float32)
    if bottom < px.shape[0]:
        a[-fade:] *= ramp[::-1, None]
    if top > 0:
        a[:fade] *= ramp[:, None]
    if right < px.shape[1]:
        a[:, -fade:] *= ramp[None, ::-1]
    if left > 0:
        a[:, :fade] *= ramp[None, :]
    out[..., 3] = a.astype(np.uint8)
    return Image.fromarray(out)


def bold_font(size: int) -> ImageFont.FreeTypeFont:
    font = ImageFont.truetype(FONT, size)
    try:
        font.set_variation_by_axes([800])
    except OSError:
        pass
    return font


def draw_ground(title: Optional[str]) -> Image.Image:
    ground = Image.new("RGBA", (W, H), FIELD + (255,))
    d = ImageDraw.Draw(ground)
    cy, rx, ry = 470 * K, 470 * K, 345 * K
    d.ellipse((CX - rx, cy - ry, CX + rx, cy + ry), fill=HALO)
    if not title:
        return ground
    font = bold_font(40 * K)
    text_w = d.textlength(title, font=font)
    pill_w = max(440 * K, text_w + 100 * K)
    top, bottom = -50 * K, 118 * K
    d.rounded_rectangle((CX - pill_w / 2, top, CX + pill_w / 2, bottom), radius=46 * K, fill=PEACH)
    d.polygon([(CX - 24 * K, bottom - 2), (CX + 24 * K, bottom - 2), (CX, bottom + 32 * K)], fill=PEACH)
    ascent, descent = font.getmetrics()
    d.text((CX - text_w / 2, bottom / 2 - (ascent + descent) / 2 + 8 * K), title, font=font, fill=CLAY)
    return ground


def plate_for(food: Image.Image) -> Image.Image:
    """A dark slate plate seen at ~45 degrees, sized to hold the food."""
    ratio = min(max(food.height / food.width * 0.9, 0.6), 0.9)
    pw = int(max(food.width * 1.12, food.height * 1.06 / ratio))
    ph = int(pw * ratio)
    plate = Image.new("RGBA", (pw, ph), (0, 0, 0, 0))
    d = ImageDraw.Draw(plate)
    d.ellipse((0, 0, pw - 1, ph - 1), fill=PLATE)
    rim = max(int(pw * 0.015), 3)
    d.ellipse((rim, rim, pw - 1 - rim, ph - 1 - rim), fill=PLATE_RIM)
    inset_x, inset_y = int(pw * 0.075), int(ph * 0.075)
    d.ellipse((inset_x, inset_y, pw - 1 - inset_x, ph - 1 - inset_y), fill=PLATE)
    well_x, well_y = int(pw * 0.14), int(ph * 0.14)
    d.ellipse((well_x, well_y, pw - 1 - well_x, ph - 1 - well_y), fill=PLATE_WELL)
    return plate


def soft_shadow(shape: Image.Image, blur: int, strength: float) -> Image.Image:
    pad = blur * 3
    alpha = Image.new("L", (shape.width + pad * 2, shape.height + pad * 2), 0)
    alpha.paste(shape.getchannel("A").point(lambda v: int(v * strength)), (pad, pad))
    shadow = Image.new("RGBA", alpha.size, (40, 12, 4, 255))
    shadow.putalpha(alpha.filter(ImageFilter.GaussianBlur(blur)))
    return shadow


def compose(food: Image.Image, title: Optional[str]) -> Image.Image:
    ground = draw_ground(title)
    # plate + food must fit the area the posts give the plate
    max_w, max_h = 790 * K, 600 * K
    probe = plate_for(food)
    scale = min(max_w / probe.width, max_h / max(probe.height, food.height))
    food = food.resize((round(food.width * scale), round(food.height * scale)), Image.LANCZOS)
    plate = plate_for(food)
    cy = 488 * K
    px, py = CX - plate.width // 2, cy - plate.height // 2
    shadow = soft_shadow(plate, 18 * K, 0.55)
    pad = 18 * K * 3
    ground.alpha_composite(shadow, (px - pad, py - pad + 16 * K))
    ground.alpha_composite(plate, (px, py))
    fx, fy = CX - food.width // 2, cy - food.height // 2 - int(plate.height * 0.02)
    ground.alpha_composite(soft_shadow(food, 6 * K, 0.5), (fx - 6 * K * 3, fy - 6 * K * 3 + 5 * K))
    ground.alpha_composite(food, (fx, fy))
    return ground.convert("RGB")


# Photos the cut-out model can't separate (dim light, a hand, a plastic tub).
# These are cropped round instead and set inside the plate rim.
# Value: crop centre (x, y) as fractions of the photo, and zoom (1 = largest crop).
ROUND = {
    "beef-jollof-rice": (0.5, 0.5, 1.0),
    "pounded-yam-and-egusi-soup": (0.55, 0.3, 0.62),
    "goat-meat-asun": (0.5, 0.5, 1.0),
    "ofada-rice": (0.5, 0.5, 1.0),
    "ofada-rice-and-jollof-rice": (0.5, 0.5, 1.0),
}


def round_crop(path: str, focus=(0.5, 0.5, 1.0), ratio: float = 0.9) -> Image.Image:
    """Part of the photo around `focus`, cut to the plate's ellipse."""
    img = ImageOps.exif_transpose(Image.open(path)).convert("RGB")
    fx, fy, zoom = focus
    w = int(min(img.width, img.height / ratio) * zoom)
    h = int(w * ratio)
    x0 = min(max(int(img.width * fx - w / 2), 0), img.width - w)
    y0 = min(max(int(img.height * fy - h / 2), 0), img.height - h)
    img = img.crop((x0, y0, x0 + w, y0 + h))
    # draw the mask large and shrink it for a clean edge
    big = Image.new("L", (w * 4, h * 4), 0)
    ImageDraw.Draw(big).ellipse((0, 0, w * 4 - 1, h * 4 - 1), fill=255)
    img.putalpha(big.resize((w, h), Image.LANCZOS))
    return img


def main() -> None:
    src, out = sys.argv[1], sys.argv[2]
    only = set(sys.argv[3:])
    for sub in ("", "clean", "cutouts"):
        os.makedirs(os.path.join(out, sub), exist_ok=True)
    for path in sorted(glob.glob(os.path.join(src, "*", "*.jpg"))):
        name = os.path.splitext(os.path.basename(path))[0]
        if only and name not in only:
            continue
        cut_path = os.path.join(out, "cutouts", name + ".png")
        if name in ROUND:
            food = round_crop(path, ROUND[name])
            if os.path.exists(cut_path):
                os.remove(cut_path)
        else:
            food = Image.open(cut_path).convert("RGBA") if os.path.exists(cut_path) else cut_food(path)
            food.save(cut_path, optimize=True)
        save = dict(quality=88, optimize=True, progressive=True)
        compose(food, TITLES.get(name)).save(os.path.join(out, name + ".jpg"), **save)
        compose(food, None).save(os.path.join(out, "clean", name + ".jpg"), **save)
        print("ok", name, flush=True)


if __name__ == "__main__":
    main()
