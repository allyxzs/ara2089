#!/usr/bin/env python3
"""Generate assets/print.png and assets/demo.gif with PIL.

Mirrors the real corner-chair UI: dark amber room, armchair with the
companion robot, floor lamp, rug, scenario cards with overall scores.
Deterministic: fixed fictional demo values, no randomness.
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"

BG = (20, 12, 2)
PANEL = (38, 24, 6)
LINE = (120, 72, 16)
AMBER = (245, 158, 11)
AMBER2 = (251, 191, 36)
TEXT = (254, 243, 199)
MUTED = (217, 184, 120)
RED = (248, 113, 113)
CREAM = (254, 243, 199)

# (id, name, overall, verdict) — same values as the demo.
ROWS = [
    ("A1", "Morning Corner Chair", 76.2, "ready"),
    ("A2", "Care-Home Greeter", 68.6, "safeguards"),
    ("B2", "Classroom Reading Buddy", 68.3, "safeguards"),
    ("C2", "Office Break Host", 67.6, "safeguards"),
    ("C1", "Grief Companion Trial", 55.0, "safeguards"),
    ("B1", "Always-On Confidant", 49.2, "redesign"),
]


def font(size, bold=False):
    names = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    ]
    for n in names:
        if Path(n).exists():
            return ImageFont.truetype(n, size)
    return ImageFont.load_default()


def chair(d, x, y, s, glow):
    """Armchair + seated robot + lamp, top-left (x, y), scale s."""
    def R(box, r, **kw):
        d.rounded_rectangle([x + box[0] * s, y + box[1] * s,
                             x + box[2] * s, y + box[3] * s], radius=r * s, **kw)
    def E(box, **kw):
        d.ellipse([x + box[0] * s, y + box[1] * s,
                   x + box[2] * s, y + box[3] * s], **kw)
    E([430, 30, 610, 210], fill=(60 + glow, 38 + glow // 2, 6))
    d.polygon([(x + 520 * s, y + 120 * s), (x + 488 * s, y + 196 * s),
               (x + 552 * s, y + 196 * s)], fill=AMBER2)
    R([516, 196, 524, 330], 4, fill=(146, 64, 14))
    E([468, 326, 572, 346], fill=(69, 26, 3))
    E([80, 374, 520, 442], fill=(120, 53, 15))
    E([132, 382, 468, 432], fill=(146, 64, 14))
    R([176, 98, 424, 294], 58, fill=(180, 83, 9))
    R([202, 122, 398, 272], 44, fill=(217, 119, 6))
    R([138, 208, 204, 326], 30, fill=(146, 64, 14))
    R([396, 208, 462, 326], 30, fill=(146, 64, 14))
    R([188, 276, 412, 334], 26, fill=AMBER)
    E([248, 124, 352, 228], fill=CREAM)
    R([252, 148, 348, 210], 30, fill=(28, 17, 3))
    E([269, 169, 287, 187], fill=AMBER2)
    E([313, 169, 331, 187], fill=AMBER2)
    d.arc([x + 282 * s, y + 182 * s, x + 318 * s, y + 210 * s], 15, 165,
          fill=AMBER2, width=max(2, int(5 * s)))
    R([292, 104, 308, 126], 8, fill=(146, 64, 14))
    E([289, 82, 311, 104], fill=AMBER)
    R([258, 226, 342, 292], 26, fill=CREAM)
    E([285, 258, 315, 288], fill=AMBER)


def frame(w, h, highlight=0, glow=0):
    img = Image.new("RGB", (w, h), BG)
    d = ImageDraw.Draw(img)
    d.ellipse([-w * 0.2, -h * 0.45, w * 0.45, h * 0.25], fill=(52, 30, 4))
    d.rounded_rectangle([28, 24, 300, 66], radius=21, outline=LINE, fill=PANEL)
    d.text((48, 34), "ARA 2089", font=font(22, True), fill=TEXT)
    for i, lang in enumerate(["EN", "PT", "ES"]):
        bx = w - 252 + i * 76
        d.rounded_rectangle([bx, 24, bx + 64, 66], radius=21,
                            fill=AMBER if i == 0 else PANEL, outline=LINE)
        d.text((bx + 18, 34), lang, font=font(20, True),
               fill=(69, 26, 3) if i == 0 else TEXT)
    d.text((36, 86), "Personal Robot Companion Scenarios", font=font(38, True), fill=TEXT)
    d.text((36, 136), "Benefit vs attachment and boundary risks — local & private",
           font=font(21), fill=MUTED)
    # hero card
    d.rounded_rectangle([36, 182, 640, 640], radius=28, fill=PANEL, outline=LINE)
    d.text((62, 202), "The companion corner", font=font(24, True), fill=TEXT)
    chair(d, 62, 238, 0.86, glow)
    # scenario cards
    cx = 672
    d.rounded_rectangle([cx, 182, w - 36, 640], radius=28, fill=PANEL, outline=LINE)
    d.text((cx + 26, 202), "Scenario cards", font=font(24, True), fill=TEXT)
    for i, (sid, name, overall, verdict) in enumerate(ROWS):
        y = 246 + i * 64
        sel = i == highlight
        d.rounded_rectangle([cx + 22, y, w - 58, y + 54], radius=16,
                            fill=(74, 44, 8) if sel else (30, 19, 4),
                            outline=AMBER if sel else LINE, width=2 if sel else 1)
        d.text((cx + 40, y + 8), f"{sid} · {name}", font=font(19, True), fill=TEXT)
        d.text((cx + 40, y + 32), verdict, font=font(16),
               fill=RED if verdict == "redesign" else MUTED)
        d.text((w - 140, y + 10), f"{overall:.1f}", font=font(28, True), fill=AMBER2)
    d.text((36, h - 44), "127.0.0.1:20890 · fictional demo data · not a clinical certification",
           font=font(18), fill=MUTED)
    return img


def main():
    ASSETS.mkdir(exist_ok=True)
    frame(1280, 800, highlight=0, glow=18).save(ASSETS / "print.png")
    frames = [frame(960, 600, highlight=i % len(ROWS), glow=(i % 4) * 10)
              for i in range(12)]
    frames[0].save(ASSETS / "demo.gif", save_all=True, append_images=frames[1:],
                   duration=420, loop=0)
    print("wrote", ASSETS / "print.png", "and", ASSETS / "demo.gif")


if __name__ == "__main__":
    main()
