# Lahiru Ranjith — Personal Portfolio

A minimal, interactive, fully responsive portfolio built with plain HTML, CSS and JavaScript. There are no dependencies and no build step.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | All content and page structure |
| `styles.css` | Design tokens (light and dark themes), layout, responsive rules |
| `content.js` | **Your editable content**: A/L status, education, projects |
| `assets/profile.jpg` | Your profile photo (replace the file to change it) |
| `script.js` | Theme toggle, mobile menu, scroll effects, typing text, project filter, contact form |

## Run locally

Open `index.html` in a browser, or run a local server:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy for free

**GitHub Pages:** push the files to a repository, then go to Settings → Pages → Deploy from branch → `main` / root.

**Cloudflare Pages:** connect the repository, leave the build command empty and set the output directory to `/`.

## Updating content

Open `content.js` in any text editor, change the text, save and refresh the page.

- **A/L results:** change `status` of the 2026 item in `education` (for example `"Results: 3A"`), and update the `alNote` sentence.
- **Add or edit a project:** copy a `{ ... },` block in `projects`, change the text, and set `category` to `tech` or `creative`. Add `link: { url: "https://...", label: "Visit" }` when it has a live link.
- **New filter category:** add one to `categories`, then use its `id` in a project.
- **Profile photo:** replace `assets/profile.jpg` with a new photo (keep the same name, ideally a 4:5 portrait around 900x1125).
- **Other text** (about, skills, experience, certificates): edit `index.html`.
- **Colours:** variables at the top of `styles.css` (`--accent` is the highlight).
- **Rotating hero words:** the `words` array in `script.js`.

## Features

Animated network background (pauses when idle, respects reduced motion), light and dark themes (remembers the choice), scroll progress bar, active-section nav highlighting, reveal animations, pointer-following glow, typing effect, count-up stats, filterable projects, validated contact form, accessible focus states and reduced-motion support.
