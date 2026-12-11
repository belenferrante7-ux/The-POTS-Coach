# The POTS Coach — website

Static site built from the Claude Design handoff (`project/The POTS Coach - Website.html`).
No build step: open `index.html` or upload this folder to any static host (Netlify, Vercel, GitHub Pages, Cloudflare Pages).

| Page | File |
| --- | --- |
| Home | `index.html` |
| Coaching | `coaching.html` |
| About Rosie | `about.html` |
| Client stories | `stories.html` |
| Book a free call | `book.html` |

`styles.css` holds every style (brand colours are CSS variables at the top). `main.js` handles the FAQ accordion and form success states.
The header, newsletter band and footer are repeated in each page, so edit all five when changing them.

## Before launch

- **Mont font:** add the licensed `.woff2` files to `assets/fonts/` and uncomment the `@font-face` block at the top of `styles.css`. Until then the site falls back to Figtree.
- **Book-a-call form** (`book.html`) and **newsletter** (every page): set the form `action` to a real endpoint (Formspree, Mailchimp, ConvertKit…). Without one, the success message shows but nothing is sent.
- **"Join the community" link** (`index.html`): currently `#`. Also confirm the £19.99/month price.
- **Privacy policy link** in the footer: currently `#`.
