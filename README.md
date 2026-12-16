# Adeeba Ashraf Portfolio

Static site: HTML5, CSS3, JavaScript, GSAP (loaded from cdnjs). No build step.

## Run
Open `index.html` in a browser, or serve the folder (for example `python3 -m http.server`). An internet connection is needed for GSAP and Google Fonts; the site still works without them (system fonts, no GSAP motion).

## Edit
- **LinkedIn:** in `index.html`, find `id="linkedin"`, set `href` to your profile URL and delete `data-placeholder="true"`.
- **Projects, skills, journey:** arrays at the top of `js/main.js`. Projects labelled "Project 01" etc. have no confirmed name or description; rename them there.
- **Photos:** `assets/images/hero-image.jpg` (hero) and `assets/images/profile-image.jpg` (About).

## Contact form
Validates name, email and message, then opens WhatsApp (+92 310 9250268) with the message prefilled. It has no server and stores nothing.

## Deploy
Upload the folder to Netlify, GitHub Pages or any static host.
