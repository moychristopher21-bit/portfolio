#!/usr/bin/env python3
"""Prepare site assets.

Usage: python3 scripts/prepare_assets.py <headshot.jpg> <resume.pdf> "<phone number as printed>"

- Resizes the headshot to 800x1000 (4:5) JPEG in assets/chris-moy.jpg
- Writes assets/Christopher-Moy-Resume.pdf with the phone number removed
  (true redaction: the text is deleted, not just covered) and the contact
  line rewritten as "New York, NY | <email>".
"""
import os
import sys

import pymupdf
from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ASSETS = os.path.join(ROOT, "assets")


def make_headshot(src):
    im = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
    im = ImageOps.fit(im, (800, 1000), Image.LANCZOS, centering=(0.5, 0.4))
    im.save(os.path.join(ASSETS, "chris-moy.jpg"), "JPEG", quality=82, optimize=True, progressive=True)


def make_resume(src, PHONE):
    doc = pymupdf.open(src)
    page = doc[0]
    hits = page.search_for(PHONE)
    if not hits:
        sys.exit("Phone number not found on page 1; check the resume layout.")
    phone = hits[0]
    # Find the whole contact line that holds the phone number.
    line_text, line_rect, size = None, None, 11
    for block in page.get_text("dict")["blocks"]:
        for line in block.get("lines", []):
            for span in line["spans"]:
                if PHONE in span["text"]:
                    line_text, line_rect, size = span["text"], pymupdf.Rect(span["bbox"]), span["size"]
    new_text = line_text.replace(f"| {PHONE} ", "").strip()
    page.add_redact_annot(line_rect, fill=(1, 1, 1))
    page.apply_redactions()
    width = pymupdf.get_text_length(new_text, fontname="helv", fontsize=size)
    center_x = (line_rect.x0 + line_rect.x1) / 2
    baseline = line_rect.y0 + size * 0.905
    page.insert_text((center_x - width / 2, baseline), new_text, fontname="helv", fontsize=size, color=(0, 0, 0))
    doc.set_metadata({"title": "Christopher Moy - Resume", "author": "Christopher Moy"})
    out = os.path.join(ASSETS, "Christopher-Moy-Resume.pdf")
    doc.save(out, garbage=4, deflate=True, clean=True)
    print("contact line now:", new_text, "| phone was at", phone)


if __name__ == "__main__":
    if len(sys.argv) != 4:
        sys.exit(__doc__)
    os.makedirs(ASSETS, exist_ok=True)
    make_headshot(sys.argv[1])
    make_resume(sys.argv[2], sys.argv[3])
