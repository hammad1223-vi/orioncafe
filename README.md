# Orion Cafe — Artisan Coffee & Tea House ☕

A fully animated cafe website built with React, Vite, Tailwind CSS and Framer Motion.

## ▶️ How to open the website

### Option 1 — Just open the finished file (easiest)
1. Open the **`dist`** folder
2. Double-click **`index.html`** inside it
3. The website opens in your browser 🎉

> ⚠️ Do **NOT** open the `index.html` in the project root — that is the source file and needs a dev server. The ready-to-use website is **`dist/index.html`**.

### Option 2 — Run a local server (recommended if Option 1 shows a blank page)
Some browsers block scripts when opening files directly. If that happens, run one of these inside the project folder:

```bash
npx serve dist
```
or
```bash
cd dist && python -m http.server 8000
```
Then visit http://localhost:8000 (or the port shown).

### Option 3 — Development mode
```bash
npm install
npm run dev
```

## 🌐 Internet needed
Photos (Pexels) and fonts (Google Fonts) load from the internet, so keep Wi-Fi on.

## 🚀 Free hosting

### Vercel (easiest — automatic)
1. Push this folder to a **GitHub** repository
2. Go to [vercel.com](https://vercel.com) → **Add New → Project**
3. Import your GitHub repo — Vercel auto-detects Vite
4. Click **Deploy** ☕ Done! You get a live URL like `your-site.vercel.app`

Vercel runs the build on its own servers — no Node.js needed on your computer.

### InfinityFree (upload the finished file)
1. Sign up free at [infinityfree.com](https://infinityfree.com) and create an account
2. Open the **Control Panel → Online File Manager** (or use FTP with FileZilla)
3. Open the **`htdocs`** folder
4. Upload **only the `index.html` file from inside the `dist` folder** into `htdocs`
   (upload the file's contents, NOT the `dist` folder itself)
5. Your site is live at your free subdomain!

The built site is pure HTML/CSS/JS — it works on any static host (InfinityFree,
Netlify, GitHub Pages, Neocities, Hostinger…). Node.js is only needed to *rebuild*,
never to *host*.

## 📄 Pages
- **Home** — animated hero, featured drinks, stats, testimonials
- **Menu** — 28 coffees, teas, pastries & specials with cart ordering
- **About** — story timeline, values, team
- **Gallery** — photo wall with lightbox
- **Contact** — hours, location, contact form

## 🛒 Ordering
Add items from the Menu → cart drawer opens → adjust quantities → **Place Order** → animated confirmation screen.
