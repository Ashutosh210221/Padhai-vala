# 🎓 Padhai Vala — AI-Generated Website

A complete, advanced, multi-page **Education / Academy** website built entirely with an AI tool
(Claude) as part of the **AI Website Generation** task.

> **Domain:** Online learning platform (Education / Academy)
> **Built with:** HTML5 + modern CSS + vanilla JavaScript — no frameworks, no build step.
> Just open it in a browser.

---

## 📄 Pages (multiple sections, as required)

| Page | File | What's inside |
|------|------|---------------|
| **Home** | [`index.html`](index.html) | Hero, trusted-by marquee, animated stats, "why us" features, how-it-works, popular courses, instructors, testimonials carousel, CTA |
| **About** | [`about.html`](about.html) | Story, mission, values, stats, company timeline, team |
| **Courses** (Services) | [`courses.html`](courses.html) | Filterable course catalog, pricing plans, FAQ accordion |
| **Contact** | [`contact.html`](contact.html) | Contact form, contact info, location, CTA |

---

## ✨ Advanced features

- 🌗 **Light / dark mode** toggle (remembers your choice, respects OS preference)
- 📱 **Fully responsive** — looks great on phone, tablet, and desktop
- 🎬 **Scroll-reveal animations** + reading-progress bar + back-to-top button
- 🔢 **Animated number counters** that run when scrolled into view
- 🗂️ **Filterable course catalog** (All / Design / Development / Data / Business)
- 💬 **Auto-playing testimonials carousel** with dots & arrows
- ❓ **Accordion FAQ**
- 🎨 Gradient hero with animated blobs, glassmorphism cards, floating badges
- ♿ Accessible: semantic HTML, ARIA labels, keyboard focus styles, reduced-motion support
- ⚡ Zero dependencies (only Google Fonts via CDN) — loads instantly

---

## ▶️ How to view it locally

**Easiest:** just double-click `index.html` — it opens in your browser.

**With a local server (recommended for clean paths):**
```bash
# From inside this folder:
python -m http.server 8000
# then open http://localhost:8000
```

---

## 🌐 How to get a public LINK (for the task deliverable)

Pick any **one** of these free options — all take ~2 minutes:

### Option A — Netlify Drop (no account needed, fastest)
1. Go to **https://app.netlify.com/drop**
2. Drag this **entire `task 3` folder** onto the page.
3. You instantly get a live link like `https://your-site-name.netlify.app` ✅

### Option B — GitHub Pages
1. Create a new GitHub repo and upload all these files.
2. Repo **Settings → Pages → Source: `main` branch / root**.
3. Your site goes live at `https://<username>.github.io/<repo>/`.

### Option C — Vercel
1. Go to **https://vercel.com**, "Add New Project", import the folder/repo.
2. Deploy — you get a `*.vercel.app` link.

---

## ☁️ Saving to Google Drive (task requirement)

1. Compress this folder to a **`.zip`** (right-click → *Send to → Compressed folder* on Windows).
2. Upload the `.zip` **and** your screenshots to your task **Drive folder**.
3. Also paste the **live link** (from the step above) into a text file or the Drive folder description.

**Screenshots to capture:**
- Home page (top hero) — light mode
- Home page — dark mode (click the 🌙 / ☀️ toggle)
- Courses page with a filter applied
- About page timeline
- Contact page
- Your LinkedIn post

---

## 🔗 Sharing on LinkedIn (tag InAmigos Foundation)

Copy-paste starter caption (edit freely):

> 🚀 Excited to share my latest task with the **InAmigos Foundation** internship!
>
> I built a complete, responsive **Education/Academy website** — "Padhai Vala" — using AI tools.
> It has a homepage, about, courses, and contact pages, with dark mode, animations,
> a filterable course catalog, and more. 🎨💻
>
> This task helped me understand how AI-powered website creation works in practice and how
> quickly you can go from idea → structure → live site.
>
> 🔗 Live site: <paste your Netlify/GitHub Pages link here>
>
> Thank you @InAmigos Foundation for the opportunity! 🙌
>
> #AI #WebDevelopment #InAmigosFoundation #Internship #WebDesign #LearningByDoing

**Don't forget:** type `@InAmigos Foundation` and select it from the dropdown so the tag links,
then take a screenshot of the published post for your Drive folder.

---

## 🛠️ Customising it

- **Brand name / colors:** edit the CSS variables at the top of [`assets/css/styles.css`](assets/css/styles.css) (`--brand-600`, `--accent-500`, etc.).
- **Text & courses:** edit directly in the `.html` files — everything is plain, readable markup.
- **Logo:** the "P" mark is in the `.brand__mark` element; swap for an `<img>` if you have a logo.

---

## 📁 Project structure

```
task 3/
├── index.html         # Home
├── about.html         # About
├── courses.html       # Courses + pricing + FAQ
├── contact.html       # Contact
├── README.md          # This file
└── assets/
    ├── css/
    │   └── styles.css # Full design system + dark mode
    └── js/
        └── main.js    # All interactions
```

---

*Built as an AI website-generation demo. Content is fictional and for educational purposes.*
