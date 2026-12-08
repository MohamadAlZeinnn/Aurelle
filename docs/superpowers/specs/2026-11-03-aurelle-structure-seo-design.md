# Aurelle Structure, SEO, and GEO Design

## Intent

Restructure the existing Aurelle single-page React storefront into focused, maintainable files while preserving the current rendered UI, CSS classes, content, interactions, responsive behavior, and ordering flow. Improve technical SEO and GEO (machine-readable discoverability for search engines and AI agents) using the content already present in the app.

## Goals

- Make `App.tsx` an app-shell/orchestration component rather than the home for unrelated state and effects.
- Split shared behavior and presentational responsibilities into focused hooks, layout components, sections, and product UI components.
- Preserve the current DOM hooks that CSS and effects rely on, including IDs, class names, localStorage key `bag`, hash links, and WhatsApp order construction.
- Reduce unnecessary work by keeping event listeners and observers scoped to the components that own them, using stable callbacks where appropriate, and avoiding new runtime dependencies.
- Improve semantic HTML, page metadata, canonical URL support, social metadata, and Schema.org JSON-LD without making claims beyond the existing demo content.
- Keep the page responsive by preserving existing responsive CSS and adding only safe structural safeguards when the current markup requires them.

## Non-goals

- No visual redesign, copy rewrite, pricing change, product behavior change, routing, CMS, server-side rendering, or payment integration.
- No replacement of the current SVG package illustrations or global CSS system.
- No speculative SEO claims such as real availability, reviews, shipping promises, or medical benefits.

## Anti-goals

- Do not change the current desktop/mobile layout or interaction timing unless required to prevent a verified regression.
- Do not change the bag data shape, `localStorage` key, quantity limits, navigation hashes, or WhatsApp URL format.
- Do not add dependencies merely for metadata or state management.

## Constraints

- Existing Vite + React 18 + TypeScript setup.
- Existing files use global CSS class names and inline SVGs; class names and relevant element structure must remain stable.
- Existing placeholder product, delivery, and instruction copy must remain clearly marked as placeholder content.
- Verification must include the existing production build and targeted static checks for document metadata/schema and key behavior contracts.

## Approaches considered

1. **Conservative extraction (selected).** Keep the current single-page architecture and public UI contract, move state/effects/metadata into focused modules, and organize components by responsibility. This gives the best regression profile for a no-UI-change request.
2. **Feature-folder reorganization.** Move each feature into a deeper feature-first tree with colocated data and styles. This is extensible but creates more import and path churn than needed for the current app.
3. **Full app-shell/SEO layer.** Add a broader semantic/accessibility and metadata framework. It could provide more long-term structure but would risk changing behavior and introducing infrastructure beyond the request.

The selected approach is conservative extraction because the current app is already visually componentized; the main problem is ownership and organization, not missing UI primitives.

## Design

### Application shell

`App.tsx` will compose the progress indicator, header, main sections, footer, and bag drawer. Bag state and persistence will move to a dedicated hook with the existing `Bag` type and quantity semantics. Scroll-reveal and scroll-progress effects will be owned by small hooks or shell utilities so the component tree remains declarative.

### Components

Components will be grouped into clear responsibility folders:

- `components/layout`: header, footer, progress indicator, page shell concerns.
- `components/sections`: hero, product/collection, story, ritual, closing, FAQ.
- `components/product`: package illustration, swatch/quantity/order presentation, bag drawer.
- `hooks`: bag persistence and interaction effects.
- `lib` or `seo`: reusable metadata/schema builders that consume the existing data module.

The exact folder names may follow the least disruptive path discovered during planning; exports will remain named and behavior-compatible.

### SEO and GEO

`index.html` will retain its current language, viewport, theme color, description, robots, Open Graph, Twitter, and font declarations while correcting encoding-safe text and adding a canonical URL placeholder only if a stable site origin is available in the project. JSON-LD will be generated from the existing brand, product, variants, and FAQ data so visible content and structured data cannot drift. The schema will describe a demo storefront and avoid unsupported offer, review, stock, or health claims.

Semantic headings, landmarks, navigation labels, image dimensions/alt text, and FAQ accordion semantics will be preserved or tightened only where this does not alter presentation.

### Responsive and performance guardrails

The current CSS breakpoints remain authoritative. The refactor will not introduce new layout rules unless a structural move exposes an existing responsive issue. Browser listeners/observers will be cleaned up on unmount, motion preferences will continue to be honored, and package SVGs will remain inline to avoid new asset loading behavior.

## Verification

- `npm run build` must pass with TypeScript and Vite.
- A static check will confirm required metadata, JSON-LD fields, canonical handling, and FAQ/product parity.
- A static or unit-level check will confirm the bag key, quantity cap, hash anchors, and WhatsApp URL inputs are unchanged.
- The final diff will be reviewed specifically for class-name, ID, markup, copy, and event-handler regressions.
