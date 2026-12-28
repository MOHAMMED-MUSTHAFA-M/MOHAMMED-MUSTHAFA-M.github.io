# Deployment security checklist

## In the source now
- Meta Content Security Policy on `index.html` (own files, plus Formspree)
- No keys or secrets; self-hosted fonts; no third-party scripts; no unsafe HTML injection
- Form honeypot, validation and duplicate-send lock; no phone or home address on the portfolio

## GitHub Pages limits
- `.htaccess` and custom response headers are not supported.
- A meta policy cannot set `frame-ancestors`, so clickjacking protection needs a header from a proxy or CDN.
- HSTS and other headers are set by the host. Check the live headers before relying on them.
- `menu.html` has no policy because it was left untouched. It shows a phone number.

## For you to do and verify
- [ ] Settings > Pages > Enforce HTTPS
- [ ] Two-factor authentication and recovery codes: GitHub, email, Formspree, LinkedIn, Instagram
- [ ] In Formspree, check spam filtering and allowed domains on your plan
- [ ] Remove old CV PDFs from the repository and consider its Git history
- [ ] Only with a custom domain: registrar 2FA and domain lock, DNS records, SPF, DKIM and DMARC for any mail sent from it. These don't apply to github.io or your Gmail address.
