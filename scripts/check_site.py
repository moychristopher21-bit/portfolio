#!/usr/bin/env python3
"""Checks for the portfolio site. Run from the repo root: python3 scripts/check_site.py"""
import os
import re
import sys
from html.parser import HTMLParser

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PHOTO = os.path.join(ROOT, "assets", "chris-moy.jpg")
RESUME_REL = "assets/Christopher-Moy-Resume.pdf"
RESUME = os.path.join(ROOT, RESUME_REL)
PHONE_RE = re.compile(r"\(?\b\d{3}\)?[ .-]?\d{3}[ .-]\d{4}\b")  # any US phone number
CASE_IDS = ["cs-ey-r2r", "cs-data-dictionary", "cs-clx", "cs-gotham", "cs-socially"]
LINKEDIN = "https://www.linkedin.com/in/christopher-moy/"
GITHUB = "https://github.com/moychristopher21-bit"

failures = []


def check(cond, msg):
    print(("PASS  " if cond else "FAIL  ") + msg)
    if not cond:
        failures.append(msg)


def check_assets():
    check(os.path.exists(PHOTO), "headshot exists")
    if os.path.exists(PHOTO):
        from PIL import Image
        size = os.path.getsize(PHOTO)
        check(size < 250_000, f"headshot under 250 KB ({size // 1000} KB)")
        check(Image.open(PHOTO).size == (800, 1000), "headshot is 800x1000")
    check(os.path.exists(RESUME), "resume PDF exists")
    if os.path.exists(RESUME):
        import fitz
        doc = fitz.open(RESUME)
        check(doc.page_count == 3, "resume has 3 pages")
        text = "".join(p.get_text() for p in doc) + str(doc.metadata)
        with open(RESUME, "rb") as f:
            raw = f.read().decode("latin-1")
        check(not PHONE_RE.search(text), "resume text has no phone number")
        check(not PHONE_RE.search(raw), "resume file has no phone number")
        check("Christopher Moy" in text and "EY" in text, "resume content intact")


class Collector(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids, self.anchors, self.imgs, self.links, self.title = set(), [], [], [], ""
        self._in_title = False

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if "id" in a:
            self.ids.add(a["id"])
        if tag == "a":
            self.links.append(a)
            if a.get("href", "").startswith("#") and len(a["href"]) > 1:
                self.anchors.append(a["href"][1:])
        if tag == "img":
            self.imgs.append(a)
        if tag == "title":
            self._in_title = True

    def handle_endtag(self, tag):
        if tag == "title":
            self._in_title = False

    def handle_data(self, data):
        if self._in_title:
            self.title += data


def load_page():
    with open(os.path.join(ROOT, "index.html"), encoding="utf-8") as f:
        html = f.read()
    c = Collector()
    c.feed(html)
    return html, c


def check_content():
    html, c = load_page()
    check("Christopher Moy" in c.title, "title names Christopher Moy")
    for cid in CASE_IDS:
        check(cid in c.ids, f"case study #{cid} exists")
    photo = [i for i in c.imgs if i.get("src", "").endswith("chris-moy.jpg")]
    check(bool(photo) and photo[0].get("alt", "").strip() != "", "headshot has alt text")
    resume_links = [l for l in c.links if l.get("href") == RESUME_REL]
    check(any(l.get("target") == "_blank" and "noopener" in l.get("rel", "") for l in resume_links),
          "resume opens in new tab")
    check(any("download" in l for l in resume_links), "resume download link")
    hrefs = {l.get("href") for l in c.links}
    check(LINKEDIN in hrefs, "LinkedIn linked")
    check(GITHUB in hrefs, "GitHub linked")
    check(not PHONE_RE.search(html), "page has no phone number")
    check(not re.search(r"→", html), "no arrow glyphs in copy")
    for rel in re.findall(r'(?:src|href)="((?:assets/)?[\w./-]+\.(?:css|jpg|pdf))"', html):
        check(os.path.exists(os.path.join(ROOT, rel)), f"local file {rel} exists")


def check_anchors():
    _, c = load_page()
    missing = [a for a in c.anchors if a not in c.ids]
    check(not missing, f"all in-page links resolve (missing: {missing})")
    bars = len(re.findall(r'class="bar[ "]', open(os.path.join(ROOT, "index.html")).read()))
    check(bars >= 8, f"roadmap has bars ({bars})")


if __name__ == "__main__":
    check_assets()
    check_content()
    check_anchors()
    print(f"\n{len(failures)} failed" if failures else "\nAll checks passed")
    sys.exit(1 if failures else 0)
