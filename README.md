# Daniel Demissie · Selected work

[See all eight projects](https://danieldemissie.com/work/) · [Take the three-project tour](https://danieldemissie.com/work/operations/) · [Watch the captioned example](https://danieldemissie.com/work/locallens.mp4)

The same case studies serve two audiences. A visitor can open a working example and see the result without creating an account. A developer can expand **How it works** to read what I built, see the limits of the example and inspect the exact implementation and tests.

| Case | Engineering question |
| --- | --- |
| [LocalLens](https://github.com/danieldemissietadesse/locallens-orders) | Which business can approve a credit on a shared order? |
| [Hilm](https://github.com/danieldemissietadesse/hilm-studio) | Can someone change a vote without being counted twice? |
| [Inspection Desk](https://github.com/danieldemissietadesse/inspection-desk) | Can an answer cite a checklist and change when the rows change? |
| [Betoch](https://github.com/danieldemissietadesse/betoch-approvals) | How does an API prevent an unauthorized or stale repair decision? |
| [Galileo Audio Lab](https://github.com/danieldemissietadesse/galileo-audio-lab) | Do learned spline functions improve accuracy for unseen speakers? |
| [Vervet](https://github.com/danieldemissietadesse/vervet-regtest) | What proves a recovering node has caught up? |
| [Asymmetric](https://github.com/danieldemissietadesse/asymmetric-lab) | How can related reports disagree even after an update? |
| [Campus Exchange](https://github.com/danieldemissietadesse/campus-exchange) | Can both participants complete a marketplace conversation? |

## Run locally

Use Node.js 22+, npm and Python 3. The build writes static HTML. The preview uses the same URL structure as the deployed site.

```sh
npm ci
npm run build
npm test
mkdir -p preview
ln -s ../site preview/work
python3 -m http.server 8080 --bind 127.0.0.1 --directory preview
```

Visit [the full index](http://127.0.0.1:8080/work/) or [the short tour](http://127.0.0.1:8080/work/operations/). The demos live in the eight linked repositories. Local demo links require their built files in `preview/showcase/<repository>/`. The homepage and résumé belong to the parent website.

## Verification

[Static tests](site.test.mjs) check the order, unique identifiers, screenshots, local assets, source links and captions. The [browser suite](smoke.mjs) starts signed out and opens every project from the public index at desktop and phone widths. It exercises a real interaction in each sample and verifies video playback, seeking and keyboard dismissal. It uses the hosted examples and writes only sample browser state.

```sh
npx playwright install chromium
npm run smoke
```

With an existing Chrome installation, run `BROWSER_CHANNEL=chrome npm run smoke`. Set `PORTFOLIO_ORIGIN` to test another complete deployment.

## Structure

Edit [projects.mjs](projects.mjs) and rebuild both routes with [build.mjs](build.mjs). The static capture and captions come from the LocalLens sample workflow. The media viewer uses built-in browser controls. The navigation bridge connects the older static homepage to the new index. No project keys or visitor accounts are needed.

[Departure Mono](site/font/LICENSE) is distributed under its included license. AI coding assistance was used to produce, test and document these portfolio pages.
