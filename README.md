# Distinction as Primitive

*Formerly Distinction Physics. The project and the treatise carry the same name. See [NAMING.md](NAMING.md) for the ruling and Tom's reasoning, 2026-08-04, and the 2026-08-05 correction.*

This repository (deployed site) is the canonical home of the Distinction Project. Other locations (`~/Distinction_Project`, `~/BoundaryFramework`, `~/living-epistemic-work-concept`) are superseded.

The name changed because the work is not hard physics and should not be confused with it. It is the metaphysics, the logic, and the ethics of being an OLU — an observer that is computationally bounded and has a sense of persistence over time. Ontological humility before epistemic humility: we have no access to absolutes, and third-person "reality" is a human construct triangulated from first-person experience. What follows is a question about what it means to know as such an observer, and then a question about what to do.

A meta-theoretical framework that reads the structure of accessible reality through two axioms about distinction-making under energy constraints — offering interpretive vocabulary complementary to established science, not a new physics.

## The Framework

**Axiom 1**: All distinctions cost energy *(imported from Landauer's principle)*
**Axiom 2**: All observers have finite energy budgets

From these the framework genuinely derives one structural result — *effective discreteness* — and then offers a unified interpretive reading (consistent with, not replacing, established physics) of:
- Quantization and uncertainty (quantum mechanics)
- Entropy and the Second Law (thermodynamics)
- Consciousness as self-referential distinction
- Spacetime as boundary network structure

## Canonical nodes

- [Least-Time Learning — the canonical statement](docs/canonical/least-time-learning.md). Ruled by Tom Cassidy, 2026-08-24. The pedagogy chapter of the thesis: learning is optimised by minimising the learner's total effort-time over a distinction network. CE, Zenjin and SSi reference this node; they do not restate it. Its detail is treatise §4.13.
- [Scaling is the primitive, position is an agreement](docs/canonical/scaling-is-the-primitive.md). Ruled by Tom Cassidy, 2026-08-29. Nothing observed relates to a position on a number line; that is an agreement about how much more one thing is than another. Comparison is a concept, the numeral and the number line are facts. The eleven-relation unification is stated and not yet cashed.
- [The shared root — what the distinction thesis and Configuration Economics actually have in common](docs/canonical/shared-root.md). First articulation, 2026-09-06, forming, not ruled. The root stated once, what each branch adds, and five places they would disagree if pushed. Three rulings wanted, two ruled 2026-09-06.
- [The floor and the observer](docs/canonical/the-floor-and-the-observer.md). Ruled 2026-09-06. "Observer-independent" was doing two jobs: C1 dissolved *true from nowhere*, not *invariant across the observer class*, and the floor only ever needed the second.
- [CANON — the distinction thesis](docs/CANON.md). First assembly, 2026-07-14.

## Development

```bash
npm install
npm run dev         # astro dev
npm run build       # astro build
npm run test        # vitest, covering src/lib
npm run typecheck   # tsc --noEmit
```

There is no CI in this repository. The GitHub Actions workflow that swept `claude/*` branches
onto main was deleted on 2026-09-04 (`af56978`) after Actions was retired across the estate on
2026-08-31; nothing auto-merges here or in the alexander repo, and the checks it was meant to
provide now run nightly on watson-1. Run the tests and the typecheck yourself before pushing.

`npm run sync-pedagogy` regenerates `src/lib/pedagogy-core.generated.ts` from
`pedagogy-core/pedagogy-core.md` in the [alexander](https://github.com/thomascassidyzm/alexander)
repo. Edit the canonical source there, get it merged, then re-sync here — never edit the
generated file directly.

## Deployment

dp.tomcassidy.co is served by **Cloudflare Pages** (project `distinction-physics`), built on
watson-1 and direct-uploaded: `scripts/deploy-pages.sh` (sets `DEPLOY_TARGET=cloudflare`,
which swaps in `@astrojs/cloudflare`). Cloudflare never builds this repo. The Pages project
holds `ANTHROPIC_API_KEY` (the guide at `/api/guide`) and `KV_REST_API_URL` /
`KV_REST_API_TOKEN` (the shared Upstash counter) as secrets.

Every push to `main` deploys itself: `dp-pages-deploy.timer` on watson-1 (units in
`ops/systemd/`) checks `origin/main` every 2 minutes and, when it has moved, runs
`scripts/pages-autodeploy.sh` in its own clone at `~/.cs-builds/dp-pages`. Log:
`journalctl --user -u dp-pages-deploy -n 50`. Each `x/index.html` also ships as `x.html`, so
`/x` and `/x/` both answer 200, as they do on Vercel.

The **Vercel project stays on as the fallback** and still builds `main` with `@astrojs/vercel`
(the default target). DNS for tomcassidy.co is at Vercel; dp is a CNAME to
`distinction-physics.pages.dev`. **Way back:** delete that one `dp` CNAME record in Vercel
DNS (tomcassidy.co, zenjin team) and the wildcard ALIAS sends dp to Vercel again.

## Structure

- `/src/content/treatise/` - The treatise itself: ten modules (0-9) of section files, plus
  `meta.ts`, `bibliography.ts`, `glossary.ts` and the `types.ts` content schema. See
  [TREATISE_ARCHITECTURE.md](TREATISE_ARCHITECTURE.md).
- `/src/content/graph/` - The concept network rendered at `/explore`: concepts, distinctions
  and relationships, held to the treatise's wording (`f348f0f`, 2026-08-30).
- `/src/content/essay-1/` - Essay sections and configuration, rendered at `/essay`.
- `/src/content/propositions.ts` - The earlier concept-network format, unchanged since January
  2026. Nothing imports it; the live network is `/src/content/graph/`.
- `/src/lib/guide-prompt.ts` - System prompt for Alexander, the reading companion in the
  sidebar. Composed from the shared `PEDAGOGY_CORE` and a treatise-specific overlay. (The guide
  was called Leibniz in earlier drafts.)
- `/src/lib/guide-request.ts`, `/src/lib/guide-tools.ts` - Request handling, and the tools
  Alexander uses to read the site on demand rather than carry a copy of it (`e31edc5`).
- `/src/pages/` - Astro pages: `/`, `/intro`, `/essay`, `/explore`, `/treatise`,
  `/treatise/module-0` through `module-9`, and `/api/guide`.
- `/src/components/` - Site components, with the treatise block renderers under
  `/src/components/treatise/`.
- `/scripts/sync-pedagogy.mjs` - The pedagogy-core sync.

## Status

V8 · Working paper. The transcendental core has held up under repeated rounds of adversarial
critique; downstream physics claims are scoped as interpretation/consistency, not derivation.
