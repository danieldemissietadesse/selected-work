# Daniel Demissie · Selected work

[See all nine projects](https://danieldemissie.com/work/) · [Take the three-project tour](https://danieldemissie.com/work/operations/) · [Watch the captioned example](https://danieldemissie.com/work/locallens.mp4)

Start with the [Corello.ai Custom Demo](https://danieldemissie.com/showcase/corello-custom-demo/?view=handoff&role=quality&compareTo=pending). I built it independently to explore how a manufacturing team could use one set of job records across shifts. Switch to Estimator and try a quantity of 48.

![Corello.ai custom demo with a sample job handoff](site/images/corello-custom-demo.jpg)

Each case opens without signing in. Expand **How it works** for the implementation, tests and limits of each example.

| Case | Engineering question |
| --- | --- |
| [Corello.ai Custom Demo](https://github.com/danieldemissietadesse/corello-custom-demo) | How should an inspection change affect the next shift and a repeat quote? |
| [LocalLens](https://github.com/danieldemissietadesse/locallens-orders) | Can persistent business agents find a deal that benefits every owner? |
| [Helm · Idea Bank](https://github.com/danieldemissietadesse/hilm-studio) | How much value belongs to a phrase shared by several ideas? |
| [Betoch](https://github.com/danieldemissietadesse/betoch-approvals) | How can AI help route a maintenance issue while preserving owner authority? |
| [Galileo Audio Lab](https://github.com/danieldemissietadesse/galileo-audio-lab) | Which sounds are overhead, and how well can a microphone array estimate direction? |
| [Asymmetric](https://github.com/danieldemissietadesse/asymmetric-lab) | Which evidence should block a simulated trade? |
| [Vervet](https://github.com/danieldemissietadesse/vervet-regtest) | What proves a recovering node has caught up? |
| [Updraft](https://github.com/danieldemissietadesse/updraft-cnn) | Can a convolutional Double DQN learn to fly a course it has never seen? |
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

Visit [the full index](http://127.0.0.1:8080/work/) or [the short tour](http://127.0.0.1:8080/work/operations/). The demos live in the nine linked repositories. Local demo links require their built files in `preview/showcase/<repository>/`. The homepage and résumé belong to the parent website.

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
