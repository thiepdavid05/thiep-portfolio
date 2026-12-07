# David Thiep Kuei · Portfolio

A static HTML, CSS and JavaScript portfolio. No framework, no build step.

## Run locally
Open `index.html` in a browser, or serve the folder with any static server.

## Deploy
Upload the folder contents to a GitHub repo and connect it to Cloudflare Pages.
Build command: none. Output directory: `/`.

## Structure
- `index.html` · all content
- `css/styles.css` · design tokens (colours, type) are at the top of the file
- `js/main.js` · pill-menu scroll-spy, drag-to-scroll, footer year
- `assets/me/` · portraits and gallery photos (WebP, optimised)
- `assets/projects/<name>/` · project screenshots (WebP, optimised)
- `source-images/` · your original JPEG and PNG files. Not used by the site; delete before deploying if you like.

## Where each photo is used
| File | Used in |
|---|---|
| `me/4` | Hero portrait and menu avatar |
| `me/5`, `6`, `1`, `3`, `2` | Skills (5) and the Behind the work gallery |
| `me/7` | About |
| `me/8` | Contact |

## To review
- Contact details (WhatsApp, calls, email, Facebook) are set in `index.html`, search `wa.me` / `tel:` / `mailto:`.
- Age is shown as 27. Update when needed.
- Fonts (Fraunces, Hanken Grotesk) load from Google Fonts. Fallbacks are in place if offline.
