# Midwave website — notes for Claude

Read this file before you change anything. It explains what the project is, how it is built, where everything lives and how the owner likes to work. It is kept in the repository so that any Claude session, on any account or computer, starts with the same picture.

If a file called `MIDWAVE-PROJECT.md` exists next to this one, read it too. It is the owner's local, more detailed history and is not in the repository.

---

## 1. Working with the owner

- The owner writes in **Gujarati typed in English letters** (for example "ha push karo", "aa badli dyo"). Reply the same way: simple Gujarati in English letters, with technical words in English.
- Keep replies short. Say what was done, what was checked, and what is still not done or not verified.
- If the owner asks only for a review or a plan, explain first and wait for a "ha" before you change code.
- Animations must stay **few, calm and purposeful**. Modern, but not busy.
- After every change, check it in a browser at about **1280px (desktop)** and **390px (mobile)**, in **English and Gujarati**, before saying it is done.
- **Commit and push only when the owner asks.** Pushing to GitHub publishes the site (see section 9).
- Use real content only. Do not invent clients, numbers, testimonials or team members. If something is unknown (for example a brand name that is not visible in a video), say so and use a neutral label.

---

## 2. What Midwave is

- **Midwave** (Instagram `midwave.co`) is an AI-driven creative, branding and growth agency in **Bhavnagar, Gujarat**, founded in **2026**.
- Founder: **Abhi Rathod, Founder & CEO**. The About page shows only the founder; nobody else.
- The site's goal is **leads + portfolio**. Pages: **Home, Work, About, Contact**.
- The whole site is in **English and Gujarati** with a toggle (EN / ગુ).

---

## 3. Tech and files

Plain **HTML + CSS + vanilla JavaScript**. No framework, no build step, no npm dependencies for the site.

```
index.html      Home
work.html       Work (portfolio, reels & films)
about.html      About
contact.html    Contact
css/style.css   one stylesheet for every page
js/main.js      one script for every page, including all EN/GU texts
assets/
  logo.png, icon.png, favicon-64.png, apple-touch-icon.png
  work/   project covers: <slug>.jpg (1400×963, 16:11) and <slug>-sm.jpg (600 wide)
  about/  about-hero.jpg, about-work.jpg (both 4:4.6)
  team/   abhi-rathod.jpg (640×811)
  reels/  compressed videos (.mp4) and their poster frames (.jpg)
CLAUDE.md       this file
.gitignore
```

Not in the repository (see `.gitignore`), so they exist only on the owner's PC: the original logo files (`Midwave-header-logo.png`, `logo-FAV.png`), the founder's original photo (`Abhi-Founder.png`), the raw uncompressed videos (`reels/`) and `MIDWAVE-PROJECT.md`. If you need an original, ask the owner for it.

---

## 4. Design system

- **Colours:** blue `#3366FF` (`--blue`), ink `#0B0F1C` (`--ink`), cream `#F3F1EA` (`--cream`), white. Body text grey `#4A5169`.
- **Fonts (Google Fonts):**
  - Headings: **Archivo at 125% width** (expanded). Every rule with `font-family:var(--head)` also has `font-stretch:125%`. Keep that pair together in new heading styles. (Unbounded was dropped because its "j" looked like an "i".)
  - Body: **Inter**.
  - Gujarati: **Anek Gujarati**, loaded as a variable font (`wdth 75..125`, `wght 400..800`), so Gujarati headings get the same expanded width.
- **Style:** sharp corners, 2px ink borders, hard offset shadows (`box-shadow: 8px 8px 0 var(--ink)`), outlined big numbers, section labels like `(01) About`.
- **Section backgrounds:** `.sec--cream`, `.sec--white`, `.sec--ink` (dark), `.sec--blue`; `.sec--flush` removes the top padding and adds a top rule.

---

## 5. Shared pieces (copied into all 4 HTML files)

There is no templating. If you change one of these, change it in **all four** pages.

- **Side rail** (`header.rail`): fixed 88px white bar on the left with the icon, a vertical menu and the EN/ગુ buttons. At ≤860px it becomes a top bar with the wide logo, the language buttons and a burger menu.
- **Round CTA** (`.fab`): "Start a project" circle at the top right. Hides while scrolling down and near other CTAs; not on the Contact page; hidden on mobile.
- **Footer** (`.foot`): dark, full-width blue wordmark, Address / Contact / Follow us block (`.foot__info`), links and ©.
  - **Footer wave (desktop only):** `main.js` adds `<canvas class="foot__wave">` and draws the grid there; around the cursor the lines bend in soft ripples with a faint glow. Starts only when `(hover: hover) and (pointer: fine) and (min-width: 861px)` matches and reduced motion is off; otherwise the plain CSS grid (`.foot::before`) is used.
- **Reveal on scroll:** `.reveal` elements fade up once JS adds `.js` to `<html>`. Respects `prefers-reduced-motion`.

---

## 6. Pages

- **Home (`index.html`):** blue hero "We make brands that make waves."; services ticker (includes "CGI & Reels"); (01) About + 4 numbers; (02) Services accordion with **5 services** (05 = CGI, Video Production & Reels, with a "See our reels →" link to `work.html#reels`); (03) Process; (04) Selected work: dark list of 6 projects with a photo that follows the cursor and filter tabs; (05) Contact form.
- **Work (`work.html`):**
  - Hero with 3 tilted photo cards (`.stack`). On hover they spread, then fly away and the next 3 of the 8 projects come in (one set per hover). Tap swaps the set on touch screens. Built with the Web Animations API in `main.js`.
  - 8 project cards, filter All / Branding / Social media.
  - **(02) Reels & films** (`#reels`, dark): a row of 2 wide **CGI films** (16:9), then **7 vertical reels** (9:16) in rows of 4 + 3. Click to play with sound; starting one pauses the others; at the end it shows the poster again. On mobile the reels scroll sideways.
  - (03) In numbers; blue CTA band.
- **About (`about.html`):** hero with a Foxy Brews photo and a "Since 2026" badge (**keep the founder's photo out of the hero**); story with a 2×2 work collage; 4 numbers; values; **founder block** (Abhi Rathod, Founder & CEO, bio, Instagram, LinkedIn); process; CTA.
- **Contact (`contact.html`):** dark hero with quick-contact tiles; form + side cards (email, phone, WhatsApp, hours, socials); real Google Maps embed; next steps; FAQ.

### Contact forms → WhatsApp
Both forms (Home and Contact) validate, then open `https://wa.me/919974742545?text=…` in a new tab with the enquiry as a formatted message (empty fields are left out). The visitor still taps **Send** in WhatsApp; nothing is sent automatically. Fully automatic delivery would need the WhatsApp Business (Cloud) API or a service like CallMeBot, a small Vercel serverless function and an API key.

---

## 7. Translations (EN / ગુ)

- Every translatable element has `data-i18n="key"`. All texts live in the `T` object at the top of `js/main.js`: `T.en` and `T.gu`.
- **When you add text, add the key to both `en` and `gu`**, then put `data-i18n` on the element. The HTML also keeps the English text.
- The chosen language is saved in `localStorage` (`mw-lang`) and sets `<html lang>`.
- Key prefixes: `nav.*`, `hero.*`, `about.*`, `services.*`, `process.*`, `work.*`, `form.*`, `contact.*`, `stats.*`, `wk.*` (Work page), `ab.*` (About page), `ct.*` (Contact page), `cta.*`, `foot.*`, `footer.*`, `mq1`–`mq6` (ticker).

---

## 8. JavaScript (`js/main.js`)

One file for every page; each feature checks that its elements exist first, so a page without a feature does not throw. Features, in order: translations, mobile menu, scroll spy + reveal + count-up numbers (`data-count`, `data-suffix`), accordion, filter + cursor photo preview, testimonials (no testimonials on the site now; kept for real reviews later), contact form → WhatsApp, round CTA, reels player, Work hero card swap, footer wave, footer year.

Run `node --check js/main.js` after editing it.

---

## 9. Real content (do not replace with dummy text)

- **Contact:** `hello.midwave@gmail.com`, phone and WhatsApp `+91 99747 42545`.
- **Address:** Shop No. F8, Bapa Sitaram Heights, Near Shakti Mata Temple, Kaliyabid, Bhavnagar, Gujarat 364002.
- **Social:** https://www.instagram.com/midwave.co/ , https://www.linkedin.com/company/midwave-co/ (no Behance account).
- **Google Maps:** embed on the Contact page; "Open in Google Maps" uses `?cid=1865373041319327413`. Rating 5.0★ (8 reviews).
- **Projects (8, newest first):** Shreenatham Jewellers (2026, social media, Bhavnagar), Varni Diamonds (2026, social media), Mr. Cosmo, Metrix, Foxy Brews, Koffeeco, Bendito, Sizzle Shack (all 2025, branding). Names follow the logos in the artwork. Concept posters of big brands (Starbucks, Sprite and so on) are left out on purpose: they are not clients.
- **Numbers:** 8+ brands designed, 4 industries served (cafés & food, jewellery, fitness, fashion), 2026 year founded, 5.0★ Google rating.
- **Films:** Lanka Dahan (Midwave original, AI CGI short film), Davat Jeera (Davat Soft Drinks, CGI ad film).
- **Reels:** Suvarna Bachat Yojana 2026 (Shreenatham Jewellers), Two Rings, One Story and Emerald Necklace (Varni Diamonds), Raw Boost Energy Drink, LaZure Face & Body Oil (SSCPL Herbals), Summer's Sparkling Elegance (natural diamond necklace; brand not confirmed), Where Ideas Meet Execution (Midwave logo reveal).
- **Still placeholder:** working hours (Mon – Sat, 10:00 – 19:00), FAQ answers, budget ranges in the form.

---

## 10. Adding new media

- **Project images:** cover `assets/work/<slug>.jpg` at 1400×963 (16:11) and `<slug>-sm.jpg` at 600 wide. For portrait social posts, place 3 posts side by side on a colour so the 16:11 card does not crop them.
- **Videos:** compress before adding; never commit raw files. Settings used so far (ffmpeg): vertical reels 720×1280, landscape films 1280×720 or 960×540, H.264 `-crf 27` to `31`, `-preset slow`, `-pix_fmt yuv420p`, AAC 96k, `-movflags +faststart`. Each file should end up around 2–6 MB. Save a poster frame next to it (`<slug>.jpg`, 540×960 for reels, 960×540 for films). Check that the video is upright; one source file was stored sideways.
- ffmpeg is not installed on the owner's PC; it was used from the npm package `ffmpeg-static` in a temporary folder.
- Use clean, correctly spelled names (the raw files often have typos or random names). Look at the video or image to find the real brand and title.

---

## 11. Preview, GitHub and Vercel

- **Preview locally** (Node.js is installed, Python is not):
  ```powershell
  npx -y http-server . -p 5175 -c-1
  ```
  then open http://localhost:5175/.
- **GitHub:** https://github.com/B2-rathoddhaval/midwave , branch `main`. Commit only when the owner asks. End commit messages with the co-author line the session asks for.
- **Vercel:** the repo is imported in the owner's Vercel account (project `midwave`). Every push to `main` deploys automatically in about 1–2 minutes. The public address is set in Vercel under Project → Settings → Domains; ask the owner for the current one before checking the live site.
- Large pushes (videos) have failed once with "connection reset"; `git -c http.postBuffer=157286400 push` worked.

---

## 12. Possible next steps

1. Project detail pages for each Work card (for example `work/koffeeco.html`).
2. Real testimonials once there are real reviews (the CSS and JS are still in place).
3. Real working hours, FAQ answers and budget ranges.
4. Automatic WhatsApp or email delivery for the contact forms (needs an API and a small backend).
5. Possibly move the shared rail and footer into one place so they are not copied into 4 files.
