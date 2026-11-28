# Wheel It Names

A privacy-first, no-account naming workshop for small ideas: describe what needs a name, pick a vibe, make a batch of suggestions, shortlist contenders, then spin a wheel. It runs as a static site; name ideas and the shortlist stay in the visitor's browser (`localStorage`).

## Run locally

No build step or package install is needed. Serve this directory as static files, for example:

```sh
python3 -m http.server 8000 --bind 0.0.0.0
```

Then open `http://localhost:8000`.

## Publish with Hostinger from GitHub

This is plain HTML, CSS and JavaScript, so there is no build command.

1. Push this repository to GitHub and keep the site files (`index.html`, `style.css`, `app.js`, `privacy.html`, and `public/`) at the repository root.
2. In Hostinger hPanel, open the Git deployment / repository import flow for the website and connect the GitHub repository. Choose the branch you want to publish (for this workspace, `arena/5f347cf7-wheelitnames-com`) and set the deploy path to the website's public document root, commonly `public_html`.
3. Leave the build command empty. If Hostinger asks for a deployment directory, deploy the repository root; the `public/` folder contains the generated hero artwork and is served as `/public/name-orbit.png`.
4. Connect the domain `wheelitnames.com` to the hosting plan and enable HTTPS. Test the home page, `/privacy.html`, the wheel, refresh persistence, sharing and the text download on the live domain.
5. Whenever changes are pushed to the selected GitHub branch, configure Hostinger's Git deployment to pull/deploy that branch (automatic deploy behavior depends on the selected Hostinger plan and setup).

If the plan does not offer Git deployment, use Hostinger's GitHub-connected deployment option if available for the account, or build a deployment workflow that copies these static files to the site's document root. No Node build is required.

## AdSense setup (after Google approval)

The page includes a deliberately restrained, labeled ad-space placeholder between the intro and the naming workshop. It is **not** a live ad and does not load Google scripts. Before enabling ads:

- Complete the AdSense site review and use the publisher and ad-unit IDs issued for the site; do not copy sample IDs or publish an empty fake ad.
- Replace the `#ad-slot` placeholder in `index.html` with the AdSense code for the approved responsive ad unit. Add Google's site-level script once, using the exact snippet from the AdSense account.
- Update `privacy.html` before enabling ads to accurately explain Google's and any other advertising partners' use of cookies/local storage, ad personalization, measurement, and how visitors can manage consent and preferences. Check the requirements that apply to the site's audience and visitor locations.
- Publish the required `ads.txt` file using the exact line supplied by AdSense. Do not guess the publisher ID.
- Keep ads visually distinct from controls and never place them where an accidental click could be mistaken for a tool action.

The current site has no analytics package, account backend, third-party font request or ad network integration. The hero artwork is generated and stored in `public/name-orbit.png`.

## Files

- `index.html` — accessible app structure, SEO description and ad placeholder.
- `style.css` — responsive liquid-glass visual system and motion preferences.
- `app.js` — on-device naming suggestions, shortlist, wheel, share/download and local persistence.
- `privacy.html` — plain-language privacy notice (review/update it when adding services or ads).
- `public/name-orbit.png` — generated hero artwork.
