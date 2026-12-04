# China Town Uganda: website

Clean China Town Uganda website: branches, real social media links (with logos) and a contact form. No sample items, prices or cart.

Live site: https://doreenats232.github.io/china-town-clean/

## Edit the content

Almost everything is in one file: `src/config.ts`

- `BRAND`: slogan, WhatsApp number, phone numbers, opening hours, and `contactEmail`.
  Set `contactEmail` to the real China Town email and the "Send by email" buttons appear.
- `SOCIALS`: TikTok, Instagram, Snapchat, X and YouTube links.
- `BRANCHES`: branch names, addresses, status (`open` or `opening_soon`) and map coordinates.
- `SHOW_SHOP`: this copy is set to `false`, so there are no items or cart.


## Run locally

```bash
npm install
npm run dev
```

## Build and deploy

```bash
npm run build
```

`dist/index.html` is a single self-contained file, so it runs on GitHub Pages with no extra setup.
The `gh-pages` branch holds that built file, and GitHub Pages serves it from there.
