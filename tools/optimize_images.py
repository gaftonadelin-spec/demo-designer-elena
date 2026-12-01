"""
Optimizare & claritate pentru fotografiile clientei.

Sursa: originalele din assets/img/ (rămân neatinse).
Rezultat: copiile *-web.jpg folosite de site.

Pași pentru fiecare imagine:
  1. decupează rama / liniile de margine salvate în fișierul original
  2. dacă lățimea > 1400px, redimensionează la 1400px (LANCZOS); nu mărește niciodată
  3. claritate editorială: UnsharpMask(radius=1.2, percent=115, threshold=3) + contrast 1.04
  4. JPEG progresiv: quality=88, optimize, subsampling=0 (4:4:4)

Rulare (din rădăcina proiectului):  python tools/optimize_images.py
"""
from pathlib import Path
from PIL import Image, ImageEnhance, ImageFilter, ImageOps

ROOT = Path(__file__).resolve().parent.parent / "assets" / "img"
MAX_W = 1400

# (stânga, sus, dreapta, jos) — pixeli de ramă de eliminat din original
CROPS = {
    "hero-runway.jpg":   (116, 78, 124, 88),
    "elena-atelier.jpg": (8, 0, 0, 6),
    "creatie-1.jpg":     (0, 0, 4, 2),
    "creatie-2.jpg":     (8, 0, 0, 0),
    "creatie-3.jpg":     (3, 0, 0, 0),
    "creatie-4.jpg":     (0, 0, 7, 0),
}


def process(name, crop):
    src = ROOT / name
    dst = ROOT / name.replace(".jpg", "-web.jpg")
    im = Image.open(src)
    icc = im.info.get("icc_profile")
    im = ImageOps.exif_transpose(im).convert("RGB")

    l, t, r, b = crop
    w, h = im.size
    im = im.crop((l, t, w - r, h - b))

    if im.width > MAX_W:
        nh = round(im.height * MAX_W / im.width)
        im = im.resize((MAX_W, nh), Image.Resampling.LANCZOS)

    im = im.filter(ImageFilter.UnsharpMask(radius=1.2, percent=115, threshold=3))
    im = ImageEnhance.Contrast(im).enhance(1.04)

    kw = dict(quality=88, optimize=True, progressive=True, subsampling=0)
    if icc:
        kw["icc_profile"] = icc
    im.save(dst, "JPEG", **kw)
    return dst.name, im.size, dst.stat().st_size


if __name__ == "__main__":
    for name, crop in CROPS.items():
        out, size, bytes_ = process(name, crop)
        print(f"{out:26s} {size[0]}x{size[1]:<6} {bytes_ / 1024:6.0f} KB")
