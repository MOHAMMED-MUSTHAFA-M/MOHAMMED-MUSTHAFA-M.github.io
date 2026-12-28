# Mohammed Musthafa M: portfolio
HTML, CSS and vanilla JavaScript for GitHub Pages.

- `index.html`, `css/`, `js/`, `images/`: personal portfolio
- `menu.html`, `PIXELMARKprime.png`: PIXELMARK, independent and protected
- `MYWBG001.png`: original photo, kept so old links work

## Preview
`python3 -m http.server`, then open http://localhost:8000

## Deploy
Push to the `mohammed-musthafa-m.github.io` repository root. In Settings > Pages, deploy from `main`, `/ (root)`.

## Contact form
The Formspree endpoint is the `action` of `#form` in `index.html`. After deploying, send a test message and confirm it arrives.

## Search engines
1. In Google Search Console, add a "URL prefix" property for the site address.
2. Choose "HTML tag" verification, paste the tag Google gives you into the `<head>` of `index.html`, deploy, then click Verify.
3. Under Sitemaps, submit `sitemap.xml`.
4. Use URL Inspection on the home page and choose "Request indexing".
5. In Bing Webmaster Tools, import the site from Search Console, or add it and submit the sitemap.
6. Check the indexing and performance reports over the following weeks. Ranking and indexing are not guaranteed.

## Version 4
Added: `fonts/` (self-hosted, licences included), `404.html`, `SECURITY-CHECKLIST.md`, `images/pixelmark-logo.webp`.
The meta Content Security Policy in `index.html` blocks inline scripts and styles; add a verification meta tag freely, but put any new code in `css/` or `js/`.
