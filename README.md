# sophia fu — personal site ✦

A plain HTML/CSS/JS site, no build step. It's made to be hosted free on GitHub Pages.

## Pages
| file | what it is | what to edit |
|---|---|---|
| `index.html` | home: avatar, rainbow name, nav | the tagline lines |
| `about.html` | bio, skill chips, sticky notes | paragraphs, chips, links |
| `experience.html` | timeline of roles | copy one `<article class="job">` per role |
| `bookshelf.html` | clickable book spines | **edit `js/books.js` only**, one line per book |
| `portfolio.html` | filterable project cards with a pop-up viewer | one `<a class="project">` per piece. Put images in `assets/portfolio/`. Add `data-gallery="a.webp, b.webp"` to flip through several images |

Your email is in every page footer and on the about page. Search all files for it if it ever changes.

## Animations
- the name letters drop in, then bob in a wave, and jump when you hover them
- the avatar floats and blinks, and the three stars spin and twinkle
- click the avatar for a wiggle and a burst of sparkles
- the mouse leaves a sparkle trail, and doodles drift in the background
- underlines redraw and jiggle when you hover a link, pages fade between each other, and sections slide up as you scroll
- all of it turns off for visitors who set "reduce motion" on their device

Colors and fonts are set at the top of `css/style.css`.
The avatar and stars were cut out of the mockup and live in `assets/`.

## Preview locally
```bash
cd sophia-site && python3 -m http.server 8000
```
Then open http://localhost:8000

## Put it on GitHub Pages
1. Make a repo named **`<your-username>.github.io`** to get the URL `https://<your-username>.github.io`. Any other name is served at `https://<your-username>.github.io/<repo>`.
2. Push this folder:
   ```bash
   cd sophia-site
   git init && git add . && git commit -m "my site ✦"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-username>.github.io.git
   git push -u origin main
   ```
3. On GitHub, go to the repo's **Settings → Pages**. Set Source to *Deploy from a branch*, then pick `main` / `(root)`. The site goes live in about a minute.
