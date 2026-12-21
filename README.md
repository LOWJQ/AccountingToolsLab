# AccountingToolsLab

AccountingToolsLab is a free Malaysia-friendly accounting tools website for freelancers, students, small business owners, side-hustle sellers, and beginners. It provides simple invoice, SST, calculator, and guide pages for everyday record-keeping and learning.

Production domain:

```text
https://www.accountingtoolslab.com
```

## Current Status

A Next.js App Router site with accounting calculators, invoice and receipt PDF
editors, a browser-only bank reconciliation matcher, guides, SEO routes and a
contact API. There is no database, login, payments, advertising or AI service.

The tool catalogue in `lib/data/tools.ts` and guide catalogue in
`lib/data/guides.ts` are the source of truth for available pages and navigation.

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Vercel Analytics
- Vercel Speed Insights
- Vercel deployment target

## Folder Structure

```text
app/                Next.js App Router routes, root layout, sitemap, and robots files.
components/         Layout, calculator, invoice, contact, tool, SEO, and UI component folders.
hooks/              Client hooks for invoice/receipt state, PDF generation, and reconciliation workers.
lib/                Calculator logic, invoice helpers, contact helpers, shared data, SEO helpers, and utilities.
types/              Small shared TypeScript types that are still used across the app.
public/             Static assets such as logos, favicons, OG images, and guide images.
tests/              Lightweight TypeScript/Node tests for calculators, invoice logic, contact API helpers, and SEO helpers.
```

## Routes and shared code

- `app/` defines the public URLs. Preserve route files, redirects and metadata
  assets when reorganizing components.
- `lib/data/tools.ts` and `lib/data/guides.ts` supply the directories and related
  links; `app/sitemap.ts` advertises canonical pages.
- `lib/utils/` contains shared download, image-processing and date helpers.
- Invoice and receipt tools share PDF generation and editor controls while
  keeping separate document data and browser storage.
- Reconciliation parsing, matching and Excel report creation run in a local
  worker. Excel libraries load only when needed.
- `tests/fixtures/` holds fictional reconciliation data used by tests, rather
  than shipping demo data with application logic.

Generated `.next/`, `.test-dist/`, `*.tsbuildinfo`, and `node_modules/` are
ignored build/runtime output. Keep the source tests and lockfile; they are
needed to verify behavior and reproduce dependency installations.

## Design system

`tailwind.config.ts` is the bridge between Tailwind and the site’s semantic
tokens. `app/globals.css` supplies inherited values and the few rules that
need to apply across routes.

| Level | Ownership and examples |
| --- | --- |
| Primitive | Use Tailwind’s palette, text sizes and line heights, spacing, radii, shadows, and transition defaults. `next/font` supplies Inter for site text and Playfair Display 700 for homepage headings. The homepage wrapper scopes `--font-playfair` to that route. |
| Semantic | CSS aliases resolve to the Tailwind palette with `theme()`. Use `bg-surface` for the shared surface, `text-tool-text` for the tool foreground, `outline-focus` for the keyboard indicator, and `text-field-error` / `border-field-error` for invalid fields. The color aliases currently represent opaque colors. |
| Component | Shared classes and variants own anatomy and state. `control-field`, `action-primary`, and `action-secondary` define visual behavior. Use `toolInputClass` and `toolButtonClass` for standard calculator sizing. `compactToolInputClass` supports denser desktop text, and `SelectMenu` owns trigger and option sizing. Properties such as `--result-inset-radius` stay within the surface that uses them. |

The site uses one light theme. Tokens inherit from the document root, and
`color-scheme: light` keeps native controls in that theme when the device
prefers dark. Let the browser supply system colors in forced-colors mode.
Keep keyboard focus visible with an outline, since box shadows can be
suppressed in that mode. Use the existing `h-11` or `min-h-11` size for
standard tool controls. The mobile tool-page rule keeps text entry at 16 px.

Use `z-tool-sticky` (30) for a sticky toolbar, `z-popover` (40) for a
floating surface above tool content, `z-header` (50) for the global
header, and `z-modal` (60) for the skip link and document loading feedback
above site chrome. Layers inside the header are local to its stacking context.
The editors and reconciliation use `dialog.showModal()` and the browser top layer.

### Responsive layout

- Use `page-frame` for the shared 1240 px content axis and the existing
  16, 24, and 32 px gutters. The frame, navigation, and editor overlays
  account for device safe areas. Keep full-width backgrounds on the outer
  section so the contents align with the frame.
- Invoice and receipt line items default to stacked fields. At 40 rem of
  editor width, the labels and fields align in columns. Subgrid shares
  tracks between the header and item rows where available. The same
  column definition provides a regular-grid fallback.
- Keep editable rows in normal flow. Give long user data wrapping room and
  put genuine wide data tables in a named, keyboard-focusable scroll region
  where needed. Reserve space while browser-saved receipt data loads.
- Header overlays use layers local to the header. Scrollable menus use the
  measured header height and the dynamic viewport. Keep document actions
  on the tool-sticky layer and native dialogs in the browser top layer.

### Interaction and recovery

- Use native controls for standard form choices. In the shared option picker,
  arrows and typing move the highlighted option, Enter commits the choice,
  and Escape returns focus to the trigger without changing the selection.
- Focus the first invalid field after submission and associate each field
  with its error. Keep entered values through recoverable failures and give
  the user a clear way to retry. Keep contact-form undo in the current page
  session because contact drafts can contain personal data.
- Guard asynchronous actions at the point they start and show a pending state.
  When a completed download leads back to editing, restore the scroll position
  and focus the editor’s download action.

### Motion

- Use `duration-feedback` (120 ms) and `ease-feedback` for short state
  feedback. Use `disclosure-chevron` for reversible rotation and
  `popover-enter` for an opacity cue at the panel’s final location.
- Open and close surfaces immediately for input and focus. Keep dialogs,
  tabs, and in-flow disclosure content available as soon as their state
  changes. Avoid animating layout properties or adding travel to navigation
  links.
- On desktop the header tracks scroll direction and the document toolbar
  shares its visible edge. Keep the header pinned on mobile and when reduced
  motion is enabled. Use immediate scroll positioning for reduced motion.

### Accessibility

- Give each route one `main` landmark with `id="main-content"` and
  `tabIndex={-1}` for the shared skip link. Keep headings and table headers
  meaningful when read without the visual layout.
- Prefer the native modal dialog with a visible title, a safe initial
  action, Escape dismissal, and focus returned to the invoking control.
  Keep duplicate file inputs hidden when a named button opens the picker.
- Pair automated scans with keyboard, high-contrast, and zoom checks.
  Identify the tested routes and states when reporting results.

### Visual hierarchy and color

- Keep the base surface white. Use `surface-subtle` for result panes and
  inset previews, with spacing and a single divider to show their relationship
  to the parent. A result pane follows its enclosing 8 px workspace corner,
  inset by the 1 px border.
- Use the navy `action-primary` treatment for the main action. Secondary
  commands can be outlined, and contextual links can use text and an
  underline. Reserve teal and amber status colors for explicit outcomes and
  cautions. Keep status wording alongside its icon.
- Use `control-border` for essential field boundaries and the shared focus
  outline for keyboard states. The control edge and subtle surface share
  a low-chroma OKLCH hue. Both have in-gamut sRGB fallbacks.
- Use `shadow-popover` for floating menus. Keep normal cards flat with one
  visible boundary. The homepage document illustration keeps its
  illustrative depth, and editor dialogs keep a solid tinted backdrop and
  dialog elevation. Use Lucide’s default 2-unit stroke and 16 px inline icons
  for standard actions and disclosures. Larger icons suit mobile navigation
  and standalone completion states.

### Typography and typesetting

- Use `page-title` for compact page headings, `article-title` for editorial
  headings, and `section-title` for the responsive section tier. These roles
  balance short multiline headings. Use `reading-copy` for lead and body
  prose at 16 px with 28 px line spacing and a maximum measure of 70ch. Guide
  articles share that measure for prose while allowing tables to use the
  full content width.
- Keep Inter for the interface and body, and use Playfair Display 700 on
  the homepage. The shipped Inter has a weight axis and both faces have
  their own x-height and cap height. Neither asset exposes an optical-size
  axis. Keep Next’s adjusted font fallbacks and swap behavior. Let native
  shaping and system fallback handle scripts outside the supplied glyphs.
- Keep default numeral spacing in prose. Right-align comparable amounts
  with tabular figures at consistent precision in numeric columns. Use
  `tool-result-value` for large values that must fit a results panel.
  Currency text continues to come from the locale formatter, including
  separator and symbol placement.

### Component contracts and states

- Compose `ToolWorkspace` with its existing input and result slots. Keep
  route-level layout in `Container` and `ToolPageLayout`. Prefer a native
  button for actions and a link for navigation. Add a prop when a caller
  needs a real variant and keep defaults compatible.
- Use `ToolSelectField` for a labeled tool select. It supplies the regular
  44 px / 16 px menu variant and accepts an optional trigger ID. Direct
  `SelectMenu` usage keeps the compact desktop size by default. Give it
  either flat `options` or named `groups`, as in the SST category picker.
  Pass `aria-describedby` for context that accompanies the selected value.
  The trigger owns expansion and each option owns selection. Arrow keys
  and typeahead move across group boundaries. Home and End jump to either
  end, Enter or Space commits, and Escape or Tab closes the menu. An empty
  list disables the trigger.
- Keep focus and validation independent. An invalid editable field exposes
  `aria-invalid` and uses the error border. Associate explanatory copy with
  `aria-describedby` when available. A disabled field uses native
  `disabled`. For async actions, keep a clear pending label and guard
  against repeat submissions. Give icon-only controls an accessible name and
  hide decorative icons from assistive technology. Use Lucide and the
  existing 16 px action icon size by default.
- Keep document workflow state in its feature. Editor dialogs use a shared
  native dialog lifecycle and backdrop. Focus the safe action in a destructive
  confirmation. Keep explicit tool slots and typed props. Add a compound,
  polymorphic, or behavior-only API when multiple callers need the same new
  contract. Document state transitions before adding a new workflow.

| Control state | Shared treatment |
| --- | --- |
| Default and hover | `control-field` uses the semantic control boundary. Enabled hover changes the edge color. Geometry belongs to the caller or existing size variant. |
| Focus and invalid | Keyboard focus uses a visible outline. Invalid fields keep the error edge during focus and hover, with descriptive text linked to the control. |
| Disabled and pending | Native disabled fields and buttons use shared muted styling. Async controls supply a visible pending label and keep repeat-activation guards in the feature. |
| Selected | `SelectMenu` uses an explicit selected state and check mark. Focus and selection are independent until the option is committed. |

### Approved exceptions and follow-up

- PDF, spreadsheet and print output have their own typography, color,
  and size constraints. The editable invoice and receipt canvases keep
  their document-specific controls. Apply site theme tokens to the browser
  controls around those documents.
- The header currency combobox owns its search, loading, retry, and
  active-descendant behavior. The contact topic keeps a native select.
  Contact fields use 48 px rows and medium corners. Document cells retain
  their dense geometry and tinted error surface while sharing the field
  state treatment. The SST amount control keeps its currency prefix and
  draws the focus outline around the combined control.
- Some legacy controls and content cards still carry local color, shadow and
  radius recipes. Consolidate them when changing those surfaces and the
  shared visual role is clear. Use the state table to check parity before
  reusing a shared treatment.

### Checking for visual drift

Use the same browser, viewport, route, and fixture data to compare before
and after changes. Start with the homepage, tool directory, trial balance,
prepayment schedule, invoice and reconciliation. Check a narrow phone
viewport and a desktop viewport. Include open menus and dialogs, keyboard
focus, disabled or invalid inputs, and reduced motion and forced colors when
those states are affected. Record expected changes in the review. This
repository uses manual browser comparisons and has no committed screenshot
baseline or browser test dependency.

## Tool page content

Put the working tool first. Use the introduction to state the outcome and
surface limitations that matter before someone enters data. Below the tool,
explain how to interpret the result and give an example when it adds something
the interface cannot show. Keep privacy, storage and compliance details visible
where a user needs them to make a decision.

Use native disclosure for optional worked examples and recurring questions.
Keep the answers in the initial HTML and use the same FAQ data for visible
answers and structured data. Link to an existing guide for extended examples or
theory. Use compact related-tool links for the next task.

When revising a tool, review available Search Console queries and keep useful
answers to relevant intents. Update the tool’s sitemap date for substantial
content changes. Use the [Google Search people-first content guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
to review whether the page helps someone complete the task.

## Environment

The canonical production URL is configured in `lib/seo/site.ts`:

```text
https://www.accountingtoolslab.com
```

Contact form email delivery uses Resend through the App Router API route at
`/api/contact`. Configure these server-side environment variables:

```text
NEXT_PUBLIC_SITE_URL=https://www.accountingtoolslab.com
RESEND_API_KEY=
CONTACT_TO_EMAIL=accttoolslab@gmail.com
CONTACT_FROM_EMAIL=AccountingToolsLab <onboarding@resend.dev>
TURNSTILE_SECRET_KEY=
CONTACT_TURNSTILE_TIMEOUT_MS=8000
CONTACT_RESEND_TIMEOUT_MS=10000
```

Configure the public Cloudflare Turnstile site key for the browser widget:

```text
NEXT_PUBLIC_TURNSTILE_SITE_KEY=
```

Do not prefix `RESEND_API_KEY` or `TURNSTILE_SECRET_KEY` with `NEXT_PUBLIC_`.
Add the variables to `.env.local` for local development and to Vercel
Environment Variables for production. For production, `CONTACT_FROM_EMAIL`
should use a verified sender or domain in Resend. `onboarding@resend.dev` is
mainly for testing. `CONTACT_TO_EMAIL` should be a valid comma-separated list
of recipient email addresses; if it is configured incorrectly, the contact API
fails safely instead of silently falling back.

The contact API includes an in-memory rate limiter for local/dev/test. That
fallback is not cross-instance protection on serverless deployments. The route
uses a small `RateLimitStore` interface so Redis, Vercel KV, or another shared
store can be wired later without changing request handling.

Contact form security behavior:

- Request bodies are read with a hard byte limit before JSON parsing.
- Required fields, email, topic, page URL, field lengths, and unsafe control characters are validated server-side.
- A honeypot field silently accepts likely bot submissions without sending email.
- Cloudflare Turnstile is verified server-side when configured.
- Cloudflare Turnstile and Resend requests use server-side timeouts so a slow
  provider does not leave the API waiting indefinitely.
- Resend and Turnstile secrets are server-only and must not use `NEXT_PUBLIC_`.
- Proxy IP headers are trusted only on Vercel or when `CONTACT_TRUST_PROXY_HEADERS=true` is explicitly set behind a trusted proxy.

When self-hosting behind a trusted reverse proxy, set
`CONTACT_TRUST_PROXY_HEADERS=true` only if the proxy strips incoming
`x-forwarded-for` / `x-real-ip` headers before setting its own. Vercel is
trusted automatically through `VERCEL=1`.

After changing local environment variables, restart `npm run dev`. After
changing Vercel environment variables, redeploy the project.

To test the contact form locally:

1. Create `.env.local`.
2. Add `RESEND_API_KEY`.
3. Add `CONTACT_FROM_EMAIL`.
4. Add `CONTACT_TO_EMAIL`.
5. Add `NEXT_PUBLIC_TURNSTILE_SITE_KEY`.
6. Add `TURNSTILE_SECRET_KEY`.
7. Restart the dev server.
8. Submit the form from `/contact`.
9. If it fails, check the dev terminal for the safe Resend status summary.
10. Check the Resend dashboard logs.

## Production Security

`next.config.mjs` applies baseline HTTP security headers to every route:

- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `X-Frame-Options: DENY`
- `Permissions-Policy` disabling camera, microphone, geolocation, payment, USB, and browsing topics
- `Content-Security-Policy`

The CSP is intentionally staged instead of nonce-only. It keeps the app
compatible with Next.js App Router, Cloudflare Turnstile, Vercel Analytics,
Vercel Speed Insights, uploaded invoice logo/QR previews, and PDF generation.
It allows `data:` and `blob:` only for media/image/worker cases where the app
needs local previews or generated files.

Manual browser checks after CSP changes:

1. Open `/contact` and confirm the Turnstile widget loads.
2. Submit a valid contact form message in a staging environment.
3. Open `/tools/invoice-generator`.
4. Upload an invoice logo and payment QR image and confirm previews render.
5. Preview and download an invoice PDF.
6. Check the browser console for CSP violations.
7. Confirm Vercel Analytics and Speed Insights still receive events in production.

The contact rate limiter currently uses the in-memory fallback in
`MemoryRateLimitStore`. That is useful for local/dev/test, but it is not enough
across multiple serverless instances. For production abuse protection, wire the
exported `RateLimitStore` interface to Redis, Vercel
KV, Upstash, or another shared store with atomic increment and expiry. Keep
store credentials server-only; do not expose them with `NEXT_PUBLIC_`.

Production security checklist:

- Keep `RESEND_API_KEY` and `TURNSTILE_SECRET_KEY` server-only.
- Configure both `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` in production.
- Keep `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL` valid and monitored.
- Do not set `CONTACT_TRUST_PROXY_HEADERS=true` unless the app is behind a trusted proxy that strips incoming forwarding headers.
- Confirm `/api/contact` returns safe validation errors and does not expose provider secrets or raw provider errors.
- Confirm `/contact` loads Turnstile and can send a staging message after every CSP change.
- Confirm `/tools/invoice-generator` can preview uploaded logo/QR images and download PDFs after every CSP change.
- Keep dependency audit findings in a separate tracked task when they require a major Next.js upgrade.

Recommended Vercel Firewall rules for the contact API:

1. Create a custom rule named `Rate limit contact API`.
2. Match `Path equals /api/contact` and `Method equals POST`.
3. Use `Rate Limit` with `Fixed Window`.
4. Count by `IP` first. Add `JA4 Digest` as an additional key if available in your plan and traffic view.
5. Start with `10 requests per 10 minutes` per key, then adjust after reviewing real traffic.
6. Use `Log` for the first deployment window if you want to observe behavior safely.
7. Change the action to the default `429` response or `Deny` once you confirm legitimate submissions are not blocked.

Enterprise-only or plan-dependent Vercel Firewall options, such as token bucket
rate limiting, user-agent/header counting keys, or managed OWASP rulesets, are
nice-to-have extras. They are not required for the current contact form because
the app already has server-side validation, Turnstile, request size limits,
provider timeouts, and an application-level in-memory fallback limiter.

## Invoice Generator Privacy

The invoice generator is client-side and designed for simple PDF invoices and
record-keeping. When localStorage is available, edits are saved automatically in
the same browser on the same device. The library keeps up to 50 invoices with
customer details, dates, items, amounts, taxes, discounts, and notes. The last
used invoice number and currency preference are also stored locally.

Shared business details are saved separately in `atl-business-profile`, including
the business logo, payment details, payment QR image, and terms. Those images can
persist across page reloads and new invoices. Individual invoice records and the
legacy single-draft parser omit images; this does not mean images are excluded
from all localStorage.

Uploaded invoice logos and payment QR images are validated before use. They are
used for previews, PDF output, and the locally saved business profile. The invoice
generator does not upload invoice details or images to a server. This does not
disable the website's separate hosting, analytics, or contact-form services.

Starting a new invoice keeps existing invoices and shared business details.
Preview opens a page-fitted PDF in a separate tab. Download PDF starts the
download and replaces the editor with a completion view: edit the same invoice,
start a new invoice, download the generated file again, or open My invoices.
Pending edits are saved immediately before downloading or starting a new invoice.
New invoices reuse business details, logo, payment information, terms, and currency;
customer details, invoice items, and invoice-specific adjustments start fresh.
Deleting an invoice removes only that invoice. Reset removes
the current invoice and shared business profile, including its images, but keeps
other saved invoices and the last used invoice number. Clearing the website's
browser site data removes all local website storage.

Exported JSON backups include saved invoices and the shared business profile,
including any saved logo and payment QR image. Imports are read in the browser.
Downloaded PDFs and backups are separate files and are not deleted by clearing
browser storage. People using the same browser profile may be able to access
saved invoices, so the public Privacy Policy explains shared-device access and
keeping backup files private.

The invoice generator does not submit, validate, or connect invoices to
LHDN/MyInvois and should not be treated as professional accounting, tax, or
legal advice.

## Development

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Run tests:

```bash
npm test
```

The test runner compiles the lightweight TypeScript tests with
`tsconfig.test.json`, then runs the compiled `.test.js` files through
`scripts/run-tests.mjs`. The project does not currently use Vitest or a browser
component test runner; add one only if component interaction tests become worth
the extra setup.

Run linting:

```bash
npm run lint
```

Run a TypeScript type check without emitting files:

```bash
npx tsc --noEmit
```

Build for production:

```bash
npm run build
```

Static metadata assets are served from `public/`. The default OG image and the
invoice/guide OG image are 1200x630 JPEG files so metadata and
actual asset dimensions stay aligned.

Run a dependency audit:

```bash
npm audit --audit-level=moderate
```

Current audit note: Next.js advisories may require a major Next upgrade
according to `npm audit fix --force`. Do not force that automatically; treat it
as a separate framework migration and verify App Router routes, metadata,
security headers, analytics, Turnstile, and PDF generation after upgrading.

## Deployment

The project is prepared for Vercel deployment.

Before deploying, check:

- The custom domain is configured in Vercel
- Apex and HTTP traffic redirect to `https://www.accountingtoolslab.com`
- Footer and navigation links work
- Sitemap and robots output use the production domain
- Security headers are present on the homepage and key routes
- CSP does not block Turnstile, invoice previews, PDF downloads, or analytics
- Contact email is correct
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` are configured together
- Vercel Analytics and Speed Insights are enabled

Recommended production build check:

```bash
rm -rf .next
NEXT_TELEMETRY_DISABLED=1 npm run build
```

On Windows PowerShell, use:

```powershell
Remove-Item -LiteralPath .next -Recurse -Force
$env:NEXT_TELEMETRY_DISABLED='1'
npm.cmd run build
```

## Next Steps

1. Add more guide content for accounting topics only when there is a clear search intent.
2. Review Privacy Policy and Terms before major public launch updates.
3. Add more focused tests as calculator behavior expands.
4. Wire the contact rate limiter to Redis, Vercel KV, or another shared store if the site needs cross-instance production rate limiting.
