# Aurelle Product Corrections Design

## Intent

Correct the existing Aurelle storefront's product facts and order flow without changing its visual identity. The third main section (`#collection`) will use the five confirmed scent names from the supplied packaging references: Chamomile, Unscented, Lavender, Green Tea, and Rose.

## Goals

- Centralize pricing, promotion, and the WhatsApp ordering number in the existing data module.
- Offer a single mask for $4 and a box of 5 for $15, with the original box price of $25 and a 40% Christmas Offer discount.
- Preserve the existing collection component, classes, layout, animations, and responsive behavior while adding the single-mask choice.
- Make WhatsApp order lines include product type, quantity, scent, and correct prices.
- Update static SEO, Open Graph, Twitter, and JSON-LD metadata to match the corrected offer.
- Add the supplied authentic product images to the collection section when the original image files are available to the workspace.
- Keep unverified delivery, payment, social, and medical information out of customer-facing copy and report it for confirmation.

## Non-goals and anti-goals

- No redesign, new layout, typography, color, spacing, animation, or responsive behavior.
- No generated or fictional packaging imagery.
- No invented delivery fees, delivery times, payment methods, social URLs, or medical guarantees.
- No unrelated refactoring or new runtime dependencies.

## Constraints

- Existing React 18 + TypeScript + Vite architecture and global CSS remain authoritative.
- Existing bag shape, quantity limits, navigation anchors, and interaction structure remain compatible.
- The current `yarn.lock` user modification must not be overwritten.
- The five scents shown on the supplied packaging references are the confirmed scent names.
- The supplied image files must be used unchanged apart from fitting the existing image containers; if they are not available as files, the implementation must report that asset gap rather than fabricate replacements.

## Approaches considered

1. **Conservative shared-data correction (selected).** Extend the current `src/data.ts` configuration with a single-mask offer and image references, update existing components to consume those values, and keep unknown business data hidden. This minimizes UI and regression risk.
2. **Component-specific hardcoded corrections.** Patch prices and copy directly into each component. This is faster initially but would preserve the duplicate-value problem and make WhatsApp/SEO drift likely.
3. **Broader storefront refactor.** Reorganize product, checkout, and SEO into new feature folders. This adds unrelated churn and conflicts with the no-redesign/minimum-change constraint.

The selected approach is the conservative shared-data correction because the project already has the right central configuration seam and the request explicitly prioritizes consistency without visual change.

## Design

`src/data.ts` will own the offer definitions, promotion label, discount math, WhatsApp number, confirmed scent names, and product image references. The product section will keep the current scent selector and add a product-type selector using the existing field/control styling; the bag will store enough information to price single masks and boxes correctly while preserving existing scent selection and quantity behavior. The WhatsApp formatter will derive each line and total from the same offer data.

`index.html` will use the corrected offer in its static title, descriptions, Open Graph/Twitter tags, and Product JSON-LD. The structured data will avoid unsupported shipping/payment/health claims. FAQ and ritual copy will only publish packaging-backed facts supplied in the request; business-dependent FAQ entries remain hidden until confirmed.

The image swap will use the original supplied product files in the existing package/image containers. Since the current workspace has no image files corresponding to the displayed references, asset wiring is conditional on receiving accessible files and will be reported as pending otherwise.

## Verification

- Run the existing production build.
- Run targeted static checks for stale `$20` references, corrected prices, WhatsApp digits, scent names, metadata, and structured data.
- Review the diff for unchanged CSS classes and unrelated file changes.
- Report any unresolved image or business-information gaps explicitly.
