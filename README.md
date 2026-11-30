# Antiphōnon

Official website for Antiphōnon, the artist duo formed by Ailin Dong and Kathy H. Zhou.

- **Domain:** https://antiphonon.com
- **Repository:** https://github.com/DALingithub/antiphonon
- **Hosting:** GitHub Pages
- **Stack:** Static HTML, CSS and JavaScript (no build step)

## Enable GitHub Pages

1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch `main` and folder `/ (root)`, then save.
4. Under **Custom domain**, enter `antiphonon.com` and save.
5. Once DNS has propagated and GitHub has issued the certificate, enable **Enforce HTTPS**.

## DNS at Spaceship

In **Advanced DNS**, configure:

| Type | Host | Value |
|---|---|---|
| A | @ | `185.199.108.153` |
| A | @ | `185.199.109.153` |
| A | @ | `185.199.110.153` |
| A | @ | `185.199.111.153` |
| CNAME | www | `DALingithub.github.io` |

Remove conflicting parking/default A or CNAME records for `@` or `www`, but do not remove unrelated MX or TXT records used by email services. DNS propagation may take up to 24 hours.

The root `CNAME` file is already set to `antiphonon.com`.

## Updating the site

Edit `index.html` for content, `assets/site.css` for styling, and `assets/site.js` for interactions. Changes pushed to `main` will be published automatically after Pages is enabled.

## Media

The Antiphōnon installation gallery currently references publicly published project images hosted on Kathy H. Zhou's portfolio. The Grand Parade graphic is an original SVG included in this repository.
