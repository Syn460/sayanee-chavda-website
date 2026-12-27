# Sayanee Chavda — Website Redesign

A static, dependency-free redesign concept for [sayaneechavda.com](https://sayaneechavda.com/).

The current GoDaddy site is a single page with four photos and basic text. This rebuild keeps the same facts and contact details, then gives them a clearer structure and a more contemporary visual identity.

## Preview

- Desktop full page: `preview/desktop-full.jpg`
- Mobile full page: `preview/mobile-full.jpg`

Run locally:

```powershell
python -m http.server 4173
```

Then open `http://localhost:4173`. The site also opens directly from `index.html`; the local server is only recommended so fonts and images load with normal HTTP behaviour.

## What is in the rebuild

- **Hero** — full-bleed stage photograph, editorial serif headline, clear calls to action, and a rotating Kathak seal.
- **About** — arch-framed portrait, overlapping stage image, the 2½-year milestone, and a short biography based on the original copy.
- **The Art** — three columns explaining Nritta, Nritya and Abhinaya.
- **On Stage** — three-image gallery with captions and a keyboard-accessible lightbox.
- **Classes** — a dedicated section for Sayanee Chavda Kathak Nrityangan with a quick-facts panel and direct call/Facebook actions.
- **Contact** — large phone link, Kolkata location, directions link, and social profiles.
- **Mobile** — dedicated mobile menu, separate hero composition, and responsive layouts down to 320px.

## Design direction

| Element | Choice |
| --- | --- |
| Palette | Midnight indigo, warm ivory, temple gold, rani pink |
| Display type | Cormorant Garamond |
| Body type | Jost |
| Devanagari accent | Tiro Devanagari Hindi |
| Imagery | The four original photographs, re-cropped and self-hosted |
| Motion | Subtle scroll reveals, marquee, hero fade; disabled under `prefers-reduced-motion` |

All fonts are self-hosted in `assets/fonts/`, so the page has no third-party font requests.

## Files

```text
index.html          Single-page site markup + SEO/JSON-LD metadata
styles.css          Complete design system and responsive styles
script.js           Mobile menu, scroll reveal, lightbox, dynamic year
assets/             Original photos + self-hosted fonts
assets/fonts/       Cormorant Garamond, Jost, Tiro Devanagari Hindi (woff2)
preview/            Full-page desktop and mobile screenshots
```

No build step, framework or package install is required.

## Content notes

- All claims and contact information come from the original site: dancer since age 2½, performances, awards, workshops, teaching through Sayanee Chavda Kathak Nrityangan, Kolkata, `+91 8822008800`, and the linked Facebook, Instagram and YouTube profiles.
- No email address, class schedule, fees, testimonials or new achievements were invented. A contact form was left out because there is no existing backend or public email address.
- The original site only provides the phone number and Facebook for contact, so those are the primary actions here.

## Before going live

1. Replace the current images in `assets/` with full-resolution originals if available (the GoDaddy-hosted copies are 871–1600px wide).
2. Update `og:image` in `index.html` to an absolute URL on the final domain.
3. Add analytics or a real form handler only if required.
4. Deploy the folder to any static host (Netlify, Cloudflare Pages, GitHub Pages, cPanel, etc.).
