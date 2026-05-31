# The Wendy House — Nursery Website

Static HTML preview site for The Wendy House, a private nursery in Perth.
Seven pages, no build step, no framework. Designed to be hosted on GitHub Pages.

## Pages

- `index.html` — Home
- `our-purpose.html` — Our Purpose
- `a-day.html` — A Day at The Wendy House
- `the-family.html` — The Wendy House Family
- `our-playrooms.html` — Our Playrooms
- `parent-information.html` — Parent Information
- `contact.html` — Contact

All pages share the same header, footer, design tokens (colors, fonts, dividers,
illustrations) — these live in `src/` and are loaded by every HTML file.

## Folder structure

```
.
├── README.md
├── .gitignore
├── index.html
├── our-purpose.html
├── a-day.html
├── the-family.html
├── our-playrooms.html
├── parent-information.html
├── contact.html
└── src/
    ├── icons.jsx                 (25 inline icons)
    ├── illustrations.jsx         (blobs, doodles, animal mascots)
    ├── dividers.jsx              (cloud + wave dividers)
    ├── sections-top.jsx          (TopBar, Logo, Header, Hero, AboutBlock)
    ├── sections-mid.jsx          (Rooms, Approach, Safeguarding, Testimonials — home only)
    ├── sections-bottom.jsx       (BabyRoomCTA, ParentInfoTeasers, BookAVisit form, Newsletter, Footer)
    ├── app.jsx                   (home root)
    ├── our-purpose.jsx           (Our Purpose page sections + root)
    ├── a-day.jsx                 (A Day page sections + root)
    ├── the-family.jsx            (The Family page sections + root)
    ├── our-playrooms.jsx         (Playrooms page sections + root)
    ├── parent-information.jsx    (Parent Info page sections + root)
    └── contact.jsx               (Contact page sections + root)
```

## Run it locally

The site is plain HTML + browser-rendered JSX (via the Babel CDN). No install,
no build. You just need to serve the folder over HTTP — opening the `.html` files
directly with `file://` works in some browsers but blocks the script loads in others.

Pick one of these:

**With Python (already on macOS):**

```sh
cd "path/to/project"
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

**With Node (if you have it):**

```sh
npx serve .
```

**With VS Code:** install the "Live Server" extension, right-click `index.html`,
choose "Open with Live Server".

## Deploy to GitHub Pages

This repo is set up to be hosted directly on GitHub Pages — no build step, no
config files needed.

### One-time setup

1. Create a new **public** repository on GitHub. Don't tick "Add a README" — this
   project already has one. Note the repo name (e.g. `wendy-house-site`).
2. From this folder, run:

   ```sh
   git remote add origin https://github.com/<YOUR-USERNAME>/<REPO-NAME>.git
   git branch -M main
   git push -u origin main
   ```

3. On GitHub: go to your repo → **Settings** → **Pages** (left sidebar).
4. Under **Build and deployment** → **Source**, choose **Deploy from a branch**.
5. Under **Branch**, choose `main` and `/ (root)`. Click **Save**.
6. Wait ~1 minute. The page will refresh and show:
   `Your site is live at https://<YOUR-USERNAME>.github.io/<REPO-NAME>/`

That's the URL you share with Gari.

### Pushing later updates

Every time you change a file:

```sh
git add .
git commit -m "Describe the change"
git push
```

GitHub Pages auto-redeploys within ~30–60 seconds.

## Known limitations (intentional, for this preview)

- **Forms don't email anyone yet.** Both forms (home-page enquiry, contact-page
  enquiry) `console.log` their values to the browser console. Wiring up real
  email delivery is a later step.
- **No CMS.** Editing copy means editing the `.jsx` files directly. A friendly
  editor for non-technical users will be added later.
- **Some external links are placeholders.** Facebook, Famly app, Catering Twist,
  Open in Maps, Privacy/Terms/Cookies, social-media buttons — these still point
  to `#` because there are no real URLs for them yet.

## Design system (already in place, used across every page)

- **Colors** (Tailwind extend, set in every `.html`): cream, creamDeep, ink,
  inkSoft, sage, sageDeep, peach, peachDeep, eagles, bumble, butter, owl
- **Fonts**: Fraunces (display), Nunito (body), Caveat (handwritten accents)
- **Shapes**: `.blob-a`, `.blob-b`, `.blob-c` (asymmetric border-radius blobs)
- **Animations**: `.float-slow`, `.float-slower`
- **Dividers**: `<CloudDivider/>`, `<WaveDivider/>` from `src/dividers.jsx`
- **Icons**: `<IconArrow/>`, `<IconMail/>`, `<IconHeart/>`, etc. from `src/icons.jsx`
- **Mascots**: `<EagleMascot/>`, `<BumblebeeMascot/>`, `<ButterflyMascot/>`,
  `<OwlMascot/>` from `src/illustrations.jsx`
