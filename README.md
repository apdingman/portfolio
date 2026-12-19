# Portfolio

Source for [adamdingman.net](https://adamdingman.net).

## Develop

```sh
npm install
npm run dev      # local server
npm run build    # production build in dist/
```

Site text lives in `src/content/*.yaml`, checked against the schemas in `src/content.config.ts`.

## Decisions

- **Framework:** Astro, static output
- **Language:** TypeScript
- **Styling:** Tailwind
- **Content:** typed Markdown/YAML, separate from layout
- **Deploy:** GitHub Actions to GitHub Pages on each push to `main`
- **DNS:** Route 53, edited by hand
- **Analytics:** none
- **Shape:** one home page plus case study pages
- **Contact:** email and LinkedIn only; no phone number on the site or in the repo
- **Look:** type-led, light and dark modes
