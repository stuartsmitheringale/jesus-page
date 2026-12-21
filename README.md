# jesus.page

A simple, lasting website for Christian content — built with semantic HTML5, CSS, and a little JavaScript.

## How shared elements work

- `partials/header.html` — the site header (logo + menu button)
- `partials/nav.html` — the navigation links (inserted into the header)
- `partials/footer.html` — the footer

Every content page loads these three files via JavaScript (`js/main.js`).  
Edit any of those three files and every page on the site updates the next time it is loaded.

## Adding a new page

1. Copy an existing page (e.g. `about.html`).
2. Change the title, main content, and meta description.
3. Keep the two slots and the script tag:

```html
<div id="header-slot"></div>
<!-- your content in <main> -->
<div id="footer-slot"></div>
<script src="/js/main.js"></script>
```

4. Add a link in `partials/nav.html`.

## Hosting on Cloudflare Pages (free)

1. In the Cloudflare dashboard go to **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Select this repository (`jesus-page`).
3. Framework preset: **None** (or Static HTML).
4. Build command: leave empty.
5. Build output directory: `/` (or leave default).
6. Deploy.

Then add the custom domain `jesus.page` under the project’s Custom domains tab (the domain must be on Cloudflare nameservers).

## Local preview

Open any `.html` file in a browser, or run a simple server:

```bash
npx serve .
```

Note: the includes only work when served over HTTP (not via `file://`).
