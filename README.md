# Three Years of Friendship — Blue Silk

A mobile-first, vanilla HTML/CSS/JS digital invitation and friendship scrapbook.

## Files
- `index.html` — page structure and invitation copy
- `style.css` — responsive design, silk-inspired layers, envelope and motion
- `script.js` — envelope interaction, scroll reveals, photo lightbox, petals and optional music
- `assets/images/photo1.jpg` — your first original photo
- `assets/images/photo2.jpg` — your second original photo
- `assets/audio/background-music.mp3` — optional music file

## Add your two original photos
Place the two original images in `assets/images/` and name them exactly:
1. `photo1.jpg`
2. `photo2.jpg`

If your files are PNG or WebP, either convert them to JPG or update the two `src` paths in `index.html` and the matching `src` values in `script.js`. The site intentionally uses only these two photos; the pair layout reuses those same two source files rather than inventing a gallery.

The photos use `object-fit: contain` and natural image height to avoid unnecessary cropping. Replace the caption text in `index.html` and the `photoData` object in `script.js` to customize captions.

## Run locally
For the most reliable local preview, open this folder in VS Code and run it with the Live Server extension, or use Python:
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000`.

## Optional music
Add an MP3 at `assets/audio/background-music.mp3`. Music is off by default and only plays after the visitor taps the sound control.

## Notes
- No external JavaScript libraries are required.
- Google Fonts are loaded online; system fallbacks are included.
- `prefers-reduced-motion` is respected.
- The invitation date, time and venue are the exact details supplied in the brief.
