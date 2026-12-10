# Classroom Dark

A small Chrome / Edge / Brave extension (Manifest V3) that gives Google Classroom a dark theme.

It inverts the page with a CSS filter and undoes the inversion on images, video and
course banners, so photos and banner colors look natural. It does not rely on
Classroom's (hashed, frequently changing) class names.

## Install (unpacked)

1. Open `chrome://extensions` (or `brave://extensions`, `edge://extensions`).
2. Turn on **Developer mode**.
3. Click **Load unpacked** and select this folder (the one containing `manifest.json`).
4. Open `classroom.google.com`. Use the toolbar popup to turn it on/off and adjust
   brightness and contrast.

## Files

- `manifest.json` – extension manifest
- `dark.css` – the dark theme
- `content.js` – applies the theme, tags banner boxes so their text stays white
- `popup.html` / `popup.js` – on/off switch and brightness/contrast sliders
- `icons/` – extension icons
