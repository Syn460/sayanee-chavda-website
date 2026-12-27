# Sayanee Chavda — Website Redesign

A static, dependency-free redesign concept for [sayaneechavda.com](https://sayaneechavda.com/).

The current GoDaddy site is a single page with four photos and basic text. This rebuild keeps the same facts and contact details, then frames them in a classical Indian dance aesthetic — Kathak rhythm, temple arches, gold ornament and Devanagari accents.

## Preview

- Desktop full page: `preview/desktop-full.jpg`
- Mobile full page: `preview/mobile-full.jpg`
- Live: https://syn460.github.io/sayanee-chavda-website/

Run locally:

```powershell
python -m http.server 4173
```

Then open `http://localhost:4173`. The site also opens directly from `index.html`; the local server is only recommended so fonts and images load with normal HTTP behaviour.

## What is in the rebuild

- **Hero** — full-bleed stage photograph inside a fine gold court frame, editorial serif headline, bilingual Devanagari eyebrow, rotating Kathak seal, and clear calls to action.
- **Rhythm strip** — scrolling marquee pairing Devanagari terms with Roman names: नृत्त Nritta, नृत्य Nritya, अभिनय Abhinaya, तत्कार Tatkar, चक्कर Chakkar, लय Laya, ताल Tala, ठुमरी Thumri.
- **About** — jharokha-style arched portrait with a double gold border and lotus crest, overlapping stage image, 2½-year milestone seal, and a short biography based on the original copy.
- **The Art** — three columns for Nritta, Nritya and Abhinaya, set over a slowly turning chakkar mandala and a large कथक watermark. Each column carries a gold line-art emblem: ghungroo bells, a lotus and the eye of expression.
- **Parampara / Tradition** — a new section explaining the root of the word Kathak — from *katha*, a story — with a chakkar medallion around कथा and four key terms: Tatkar, Chakkar, Bhava and Ghungroo. A hanging marigold-and-leaf toran crowns the section, and a live **teental tala wheel** traces all sixteen matras beat by beat, with sam and khali marked.
- **On Stage** — arched triptych gallery with gold outlines, captions and a keyboard-accessible lightbox.
- **Classes** — a dedicated section for Sayanee Chavda Kathak Nrityangan, styled like an ornamental invitation card with jaali lattice, lotus divider, gold brackets and direct call/Facebook actions. A large paisley watermark sits behind the copy.
- **Contact** — five-bell ghungroo ornament, large phone link, Kolkata location, directions link, and social profiles over a faint paisley watermark.
- **Mobile** — dedicated mobile menu, separate poster-style hero, and responsive layouts down to 320px.

## Design direction

| Element | Choice |
| --- | --- |
| Palette | Midnight indigo, warm ivory, temple gold, rani pink |
| Display type | Cormorant Garamond |
| Body type | Jost |
| Devanagari display | Yatra One |
| Devanagari text accents | Tiro Devanagari Hindi |
| Classical motifs | Jharokha arches, jaali lattice, chakkar mandala, marigold toran, ghungroo bells, lotus, paisley, gold court frames |
| Infographic | Sixteen-beat teental tala wheel with pulsing matras, sam and khali |
| Surface | Subtle paper grain on light sections, mirrored jaali on the classes card and footer |
| Motion | Subtle scroll reveals, marquee, slow chakkar rotation, tala beat pulse, hero fade; disabled under `prefers-reduced-motion` |

All fonts are self-hosted in `assets/fonts/`, so the page has no third-party font requests.

## Files

```text
index.html          Single-page site markup, inline SVG ornament sprite + SEO/JSON-LD metadata
styles.css          Complete design system and responsive styles
script.js           Mobile menu, scroll reveal, lightbox, dynamic year
assets/             Original photos + self-hosted fonts
assets/fonts/       Cormorant Garamond, Jost, Tiro Devanagari Hindi, Yatra One (woff2)
preview/            Full-page desktop and mobile screenshots
```

No build step, framework or package install is required.

## Content notes

- All claims and contact information come from the original site: dancer since age 2½, performances, awards, workshops, teaching through Sayanee Chavda Kathak Nrityangan, Kolkata, `+91 8822008800`, and the linked Facebook, Instagram and YouTube profiles.
- The Parampara section adds general classical context about Kathak's name and vocabulary; it does not claim a personal gharana or lineage.
- No email address, class schedule, fees, testimonials or new achievements were invented. A contact form was left out because there is no existing backend or public email address.
- The original site only provides the phone number and Facebook for contact, so those are the primary actions here.

## Before going live

1. Replace the current images in `assets/` with full-resolution originals if available (the GoDaddy-hosted copies are 871–1600px wide).
2. Update `og:image` in `index.html` to an absolute URL on the final domain.
3. Add analytics or a real form handler only if required.
4. Deploy the folder to any static host (Netlify, Cloudflare Pages, GitHub Pages, cPanel, etc.).
