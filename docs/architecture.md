# Architecture

OpenLens is a client-only single-page app. All data comes from `src/services/mockApi.ts`,
which returns the records in `src/data/mockData.ts` after a short artificial delay, so the UI
already behaves like it talks to a remote API. Swapping in a real backend means replacing the
functions in `mockApi.ts`; the pages only depend on their signatures.

## Domain model

The types live in `src/types/index.ts`.

```text
Dataset ──< Evidence ──< Observation ──< Claim >── Municipality
                                           │
                               Risk / Opportunity
                                           │
                                         Case (bundles claims and evidence around a question)
```

- **Dataset**: a source of data, such as Statbel population figures.
- **Evidence**: one value taken from a dataset, with unit and timestamp.
- **Observation**: a factual finding about a municipality in one domain, based on evidence.
- **Claim**: an interpretation built on observations. It carries a status (`validated`,
  `disputed`, `hypothetical`), a confidence score with a breakdown (data quality, methodology,
  recency, consistency), and explicit limitations and assumptions.
- **Risk / Opportunity**: consequences derived from one or more claims.
- **Case**: a workspace around a policy question that collects claims and evidence.
- **Ontology concept**: shared vocabulary per domain (population, energy, mobility, ...).

## Lineage

The claim detail page (`/claims/:id`) walks this chain backwards: claim → observations →
evidence → dataset. This is the core idea of OpenLens: no statement without a traceable source.
