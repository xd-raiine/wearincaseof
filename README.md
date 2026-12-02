# wearincaseof.ca

Brand site for In Case Of: field manuals you wear. Built with Eleventy, published to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`. The store lives at shop.wearincaseof.ca (Fourthwall).

## Run it

```
npm install
npm start        # http://localhost:8081
npm run build    # writes _site/
```

## Where things live

- `src/_data/situations.json`: the copy for every situation (broadcast line, steps, sources). Written once, used by every page. Step status: `S` sourced, `I` inferred, `C` check before print.
- `src/_data/cases.json`: cases and which situations they collect.
- `src/_data/corrections.json`: the public corrections log. Add an entry and bump the case version for every fix.
- `src/_data/site.json`: switches.
  - `noindex`: hide from search. Turn off at launch, and delete `src/robots.txt`'s `Disallow`.
  - `draft`: shows the review banner and flags `C` steps. Turn off after medic sign-off.
  - `shopOpen`: points Shop links at the store.
- `src/01/`: the Case 01 zine page (prints as a zine, one situation per page).

## Rules

- Not medical advice. Every step must trace to a listed public source, and a medic signs off before print.
- `[regional number]` in the copy becomes 911 via the `regional` filter.
