# OpenLens

**Follow a municipal claim back to the data behind it.**

OpenLens is a browser-based prototype for exploring Belgian municipalities. It connects a claim to the observation, evidence and dataset that support it, while keeping confidence, assumptions and limitations in view.

> **Prototype with example data.** The app uses sample figures and simulated source records. It makes no requests to real data providers. Use it to explore the workflow.

[Run locally](#run-locally) · [Explore the prototype](#explore-the-prototype) · [Read the architecture](docs/architecture.md)

![OpenLens Observatory showing sample claims, risks and opportunities](docs/screenshots/observatory.webp)

## Explore the prototype

### Start with a municipality

Open **Municipalities**, select **Geel** and review the sample claims, risks and opportunities in one place. Charts show where trends could sit alongside the evidence.

![OpenLens municipality workspace for Geel showing the sample claim and related signals](docs/screenshots/municipality.webp)

### Trace the evidence

Open the example growth claim to follow the evidence chain. The claim view puts the confidence score, assumptions and limitations alongside the observations and dataset references.

![OpenLens claim detail showing confidence, evidence lineage, assumptions and limitations](docs/screenshots/claim-evidence.webp)

### Group evidence around a question

Use **Cases** to see how related claims and evidence can sit together in a policy workspace. The dataset catalogue and ontology illustrate how source metadata and concepts fit into the same model. Dataset upload, profiling and settings are interface previews.

## Run locally

Use Node.js 22.12 or newer and pnpm 10.33.0.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:8080](http://localhost:8080). The app runs entirely in the browser.

```sh
pnpm lint
pnpm typecheck
pnpm build
pnpm preview
```

The build produces a static React app in `dist/`. Configure your host to serve `index.html` for client-side routes such as `/municipalities/geel`.

## How it works

The React and TypeScript frontend uses Vite, Tailwind CSS and TanStack Query. The mock API in `src/services/mockApi.ts` serves the example municipalities, datasets, claims and cases from `src/data/mockData.ts`. The [architecture guide](docs/architecture.md) describes the evidence model.

## Contributing and license

See the [contribution guide](CONTRIBUTING.md) and [security policy](SECURITY.md). OpenLens is released under the [MIT License](LICENSE).
