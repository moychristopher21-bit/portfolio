# Portfolio Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build Chris Moy's one-page "briefing document" portfolio for GitHub Pages, using his resume, headshot and a resume PDF without his phone number.

**Architecture:** Static files only: `index.html`, `style.css`, `assets/`. No build step and no framework. A tiny inline script handles the footer year and nothing else. The roadmap is pure CSS grid, and each bar is an anchor to its case study. A Python check script stands in for a test suite.

**Tech Stack:** HTML5, CSS (grid, custom properties), Google Fonts (Bricolage Grotesque, IBM Plex Sans), Python 3 + PyMuPDF and Pillow for asset prep and checks, headless Chrome for screenshots.

**Spec:** `docs/superpowers/specs/2026-12-04-portfolio-design.md`

## Global Constraints

- Colors: Paper `#F4F6F8`, Ink `#13203A`, Slate `#56627A`, Rule `#D5DBE3`, Signal `#F2B33D` (never as text color), Lane tint `#E6EBF2`.
- Fonts: Bricolage Grotesque 600/800 for display, IBM Plex Sans 400/500 for body. Body 17px, scale ratio 1.25.
- Sentence case everywhere. No all-caps labels. No "→" in links. No middle-dot meta strings.
- No phone number may appear in any published file.
- One load animation only (roadmap bars), disabled under `prefers-reduced-motion`.
- Visible keyboard focus. Readable at 360px wide.
- Resume: one link opens the PDF in a new tab (`target="_blank" rel="noopener"`), one downloads it (`download` attribute).

## Review Focus

1. Phone number leaking through the PDF's text layer or metadata. Expect no match anywhere: covered in Task 1.
2. A roadmap bar that links to a missing case study id. Expect every `href="#…"` to resolve: covered in Task 4.
3. Narrow phone screens: the roadmap overflowing sideways. Expect a vertical list under 720px: covered in Task 5 screenshot.
4. A 4.8 MB headshot slowing the page. Expect an image under 250 KB: covered in Task 1.
5. Missing alt text on the headshot. Expect a descriptive `alt`: covered in Task 4.

---

### Task 1: Assets (headshot and phone-free resume)

**Files:**
- Create: `scripts/prepare_assets.py`, `assets/chris-moy.jpg`, `assets/Christopher-Moy-Resume.pdf`
- Test: `scripts/check_site.py` (assets section)

**Interfaces:**
- Produces: `assets/chris-moy.jpg` (4:5 aspect ratio, 800×1000), `assets/Christopher-Moy-Resume.pdf` (3 pages, same layout, phone removed).

- [ ] **Step 1: Write failing checks** in `check_site.py`: `check_assets()` asserts both files exist, the JPEG is under 250 KB and 800×1000, the PDF has 3 pages, and its extracted text and metadata contain no phone number (regex match).
- [ ] **Step 2: Run** `python3 scripts/check_site.py`. Expect FAIL: files missing.
- [ ] **Step 3: Implement `prepare_assets.py <headshot> <resume> <phone>`**: Pillow resizes the headshot to 800×1000 at quality 82. PyMuPDF finds the contact line containing the phone number (passed as an argument, never committed) on page 1, adds a white redaction, applies it (removing the text), and saves with garbage collection.
- [ ] **Step 4: Run checks.** Expect PASS for assets.
- [ ] **Step 5: Commit** `feat: add headshot and phone-free resume`

### Task 2: Design tokens and base styles

**Files:** Modify: `style.css` (full rewrite)

- [ ] **Step 1:** `:root` tokens with the exact values from Global Constraints. Type scale `--step-0` 1.0625rem up to `--step-5` (×1.25 each step). Display font for headings, Plex for body. Focus ring: 3px Signal outline.
- [ ] **Step 2:** Layout: `.wrap` max 1080px, body measure under 68ch, sections separated by Rule lines.
- [ ] **Step 3: Commit** `style: briefing-document tokens and base`

### Task 3: Page content (index.html)

**Files:** Modify: `index.html` (full rewrite). Test: `check_site.py` (content section)

**Interfaces:**
- Produces case study ids `cs-ey-r2r`, `cs-data-dictionary`, `cs-clx`, `cs-gotham`, `cs-socially`. Section ids `roadmap`, `work`, `capabilities`, `contact`.

- [ ] **Step 1: Write failing checks** `check_content()`: title contains "Christopher Moy". All five case study ids exist. The headshot `<img>` has a non-empty alt. One resume link has `target="_blank"` and one has `download`, both pointing at `assets/Christopher-Moy-Resume.pdf`. LinkedIn `https://www.linkedin.com/in/christopher-moy/` and GitHub `https://github.com/moychristopher21-bit` are linked. No phone number appears in the HTML.
- [ ] **Step 2: Run.** Expect FAIL.
- [ ] **Step 3: Write the sections:** header, hero (thesis, intro line, headshot, resume and email buttons), roadmap (Task 4), case studies (problem, approach, outcome, plus one key figure each), capabilities (discovery, delivery, data and tools), leadership and education, contact, footer.
- [ ] **Step 4: Run.** Expect PASS.
- [ ] **Step 5: Commit** `feat: portfolio content from resume`

### Task 4: Roadmap chart

**Files:** Modify: `index.html` (roadmap section), `style.css`. Test: `check_site.py` (`check_anchors()`).

- [ ] **Step 1: Failing check:** every `href="#x"` in the page has a matching `id="x"`.
- [ ] **Step 2: Build it:** a CSS grid with 96 month columns (Jan 2019 to Dec 2026). Each bar is `<a class="bar" style="--s:<start>;--e:<end>">`, where start is the zero-based month index and end is exclusive. Lanes: work, study, projects. Year ticks above. Current work gets the Signal fill. Bars grow in with `scaleX` once on load.
- [ ] **Step 3: Under 720px**, lanes become a vertical list ordered newest first.
- [ ] **Step 4: Run checks.** Expect PASS. **Commit** `feat: career roadmap`

### Task 5: Verify and ship-ready

- [ ] **Step 1:** `python3 scripts/check_site.py`. Expect all PASS.
- [ ] **Step 2:** Headless Chrome screenshots at 1440×900 (full page) and 390×844. Review: no overflow, roadmap readable, photo crop OK.
- [ ] **Step 3:** Update README (deploy steps, how to replace the resume). Commit. Mirror to `/mnt/project-files/portfolio/`.
