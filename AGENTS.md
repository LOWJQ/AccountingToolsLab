# AccountingToolsLab contributor guidance

## Design engineering

- Use the Tailwind scales and existing semantic aliases. Add a token when a
  shared role needs one value or a coordinated change across consumers.
- Use the shared title and reading styles. In comparable numeric columns,
  use tabular figures, right alignment, and locale-aware formatting.
- Reuse `ToolWorkspace`, its field and action styles, and `SelectMenu` for
  calculator forms. Keep native elements and existing prop contracts. Use
  `SelectMenu` sizing props and its flat or grouped options contract.
- Use `control-field` for shared field states and `action-primary` or
  `action-secondary` for common button treatments. Keep intentional geometry
  with the caller and document sizing exceptions in the design-system guide.
- Use the named Tailwind layers for overlays that cross feature boundaries.
  Keep local layer values inside an isolated component.
- Align page content with `page-frame`. Let editor panels reflow by available
  width, and keep genuine data-table scrolling inside the table region.
- Reserve elevation for floating surfaces. Use the semantic control border,
  focus, and subtle-surface styles where they already match the role.
- Check changed controls on desktop and mobile with a keyboard. Verify focus,
  disabled and error states, reduced motion, and forced colors as applicable.
  Preserve the 16 px mobile tool-field text and 44 px standard tool controls.
- Focus the first invalid field after submission. Preserve drafts through
  recoverable failures, restore focus when closing temporary surfaces, and
  guard asynchronous actions against duplicate activation.
- Use the shared feedback motion for disclosures. Keep focus and input
  available during animation and verify the reduced-motion state.
- Compare representative route and state screenshots before and after a shared
  visual change. Describe intended differences and approved exceptions in the
  [design-system guidance](README.md#design-system).
- Keep the tool first, put decision-critical guidance next to the relevant
  action, and use server-rendered disclosures for optional details. Follow the
  [tool content guidance](README.md#tool-page-content) when changing copy.
