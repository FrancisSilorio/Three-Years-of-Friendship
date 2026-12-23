# Three Years of Friendship — Blue Silk

A responsive, vanilla HTML/CSS/JS digital invitation and friendship scrapbook. This refinement preserves the original content, theme, envelope, two-photo storytelling, optional music, and event details.

## Project files
- `index.html` — page structure and invitation copy
- `style.css` — Blue Silk styling, responsive breakpoints, image viewer, and motion rules
- `script.js` — envelope interaction, scroll reveals, accessible photo lightbox, petals, sparkles, and optional music
- `assets/images/photo1.jpg` — your first original photo
- `assets/images/photo2.jpg` — your second original photo
- `assets/audio/background-music.mp3` — optional music file

## Add your two original photos
Place the two original images in `assets/images/` and name them exactly:
1. `photo1.jpg`
2. `photo2.jpg`

If your files are PNG or WebP, update the matching image paths in `index.html` and the `photoData` object in `script.js`. The experience intentionally uses only these two source photos; the photo-pair section reuses those same files.

Images keep their natural aspect ratios with `object-fit: contain`. Replace captions in `index.html` and the `photoData` object in `script.js`.

## Responsive and interaction refinements
- Mobile-first spacing and typography for narrow phones, standard phones, tablets, and desktop screens.
- Overflow safeguards and safe-area spacing for modern mobile browsers.
- Responsive image cards and a viewport-aware lightbox with opening/closing transitions.
- Lightbox closes with its close button, backdrop click, or Escape; keyboard focus returns to the photo that opened it.
- Intersection Observer reveals content once, avoiding continuous scroll listeners.
- Layered falling petals, blue-white dust, and section-specific sparkle showers add atmosphere without blocking touch input.
- The friendship timeline now has a clearer visual path, glowing chapter markers, and a three-step “more to come” milestone strip.
- Background blues are slightly richer and key text colors are darker for improved readability.
- Reduced-motion preferences disable decorative motion and smooth scrolling.
- Music remains off until the visitor taps the sound control.

## Run locally
Open this folder in VS Code and use Live Server, or run:
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000`.

## Optional music
Add an MP3 at `assets/audio/background-music.mp3`. The site does not autoplay audio.

## Before publishing
Add your two original photo files and test the page on a real phone as well as desktop. Google Fonts require an internet connection; system font fallbacks are included.
