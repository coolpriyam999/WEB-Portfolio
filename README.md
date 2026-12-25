# Priyam Gor — portfolio

A plain HTML, CSS and JavaScript website. No build step, no installs.

## Open it

Unzip the folder, then double-click `index.html`. It opens in Chrome.
(Keep the folders together: `css/`, `js/` and `projects/` must stay next to `index.html`.)

## What each file does

| File | What it controls |
| --- | --- |
| `index.html` | The Home page: hero, about, project cards, research, contact |
| `projects/lock-in.html`, `levi.html`, `nezon.html`, `project-guru.html` | One page per project |
| `research/data-repetition.html` | The Data Repetition research page |
| `css/style.css` | All colours, fonts, spacing and layout |
| `js/config.js` | Your email and GitHub link (fill these in first) |
| `js/main.js` | Footer year, contact links, scroll fade-in, terminal typing effect |

## Quick tweaks

- **Change the colours or fonts:** edit the variables at the top of `css/style.css` (the `:root` block).
- **Add your email and GitHub:** edit `js/config.js`.
- **Fill in a project page:** replace the grey `[bracketed]` text in the file for that project.
- **Add a new project:** copy `projects/lock-in.html`, rename it, edit the text, then copy one of the cards in `index.html` and point it at the new file.
- **Add an achievement:** in `index.html`, copy one `<li>...</li>` inside the achievements list and edit the year, title and text.
- **Add images:** make an `images/` folder and use `<img src="../images/name.png" alt="describe it">` in a project page.

After any change, save the file and refresh the page in Chrome (F5).

## Put it on GitHub Pages later

1. Put this folder's contents in your `personal-portfolio` repo, with `index.html` at the top level.
2. Push to GitHub.
3. In the repo, go to Settings, then Pages. Set the source to the `main` branch and the `/ (root)` folder.
4. After a minute your site is live at `https://<your-username>.github.io/personal-portfolio/`.
