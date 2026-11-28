# Bhasha Sathi — extension showcase

A single-page showcase for the Bhasha Sathi browser assistant. Plain HTML, CSS and JavaScript; no build tools or packages.

## Open it

Open `index.html` in a browser, or serve this folder with a local preview tool such as Live Server.

## What is on the page

- A live, illustrative preview of the extension on a form: it explains a field, listens to an answer, asks for confirmation, then fills the field. Use the language buttons or step dots inside the preview, or the pause control to stop the loop.
- A four-step explanation of how the assistant works.
- A language moment for Bengali, Hindi and English. The buttons switch the preview's language.
- A plain-language privacy section describing local processing and user control.
- A download section with the message "Understand forms in your language. Fill them with confidence". The button currently points to `https://example.com/extension` — replace it with the real Chrome Web Store or package URL (see the `TODO` in `index.html`).

The preview is illustrative. It does not capture audio, read a real form, or submit anything. The product itself is an early prototype; on-device speech and form filling are still in progress.

## Files

- `index.html` — page structure and preview markup
- `styles.css` — tokens, layout, motion and responsive rules
- `script.js` — preview state machine, navigation menu and footer year
- `assets/favicon.svg` — site icon
- `shots/` — desktop and mobile review captures

## Motion

The preview loop honours `prefers-reduced-motion`. With reduced motion enabled it stops autoplay and shows the finished state; the step controls still work. The pause button stops the loop and the typing animation.
