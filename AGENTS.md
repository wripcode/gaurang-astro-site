# AGENTS.md — rules for working on gaurang.pro

Read this file first, then `dev-data/doc/STACKI.md` (rules for the Stacki visual editor) and `dev-data/doc/GUIDE.md` (details and examples).
If a rule here and your own idea disagree, this file wins. If a rule looks wrong, stop and ask. Do not change rules silently.

**Stack:** Astro 7 (static) · Astro `ClientRouter` for page transitions · TypeScript · plain global CSS · GSAP · Astro content collections (markdown files).
**Not used:** Barba, Tailwind, scoped `<style>` blocks, component `<script>` tags.

---

## 1. The rules

### Structure

1. **One layout.** `src/layouts/BaseLayout.astro` owns `<html>`, `<head>`, header, `<main>` and footer. Pages never write `<html>` or `<head>`.
2. **Every horizontal band is a `BlueprintRow`.** Never hand-write `.blueprint-row`, `.rail-cell` or `.crosshair` markup.
3. **The rail cell is a `<div>`, never `<aside>`.** `BlueprintRow` already does this.
4. **A page only fetches data and lists sections.** No markup of its own, no `<script>`, no `<style>`.
5. **Sections get data through props. They never fetch.** Pages fetch, convert (see `src/lib/entry.ts`), and pass plain objects down.
6. **Site-wide values come from `src/data/site.ts`.** Never type the email, Cal link or role twice. Nav links come from `src/data/nav.ts`.

### CSS

7. **All CSS is global**, in `src/styles/`, imported only from `src/styles/index.css`. No scoped `<style>` in `.astro` files.
8. **No hex colours, no magic numbers in components.** Use tokens from `src/styles/tokens.css`. New value = new token.
9. **Every colour token exists in both themes.** Dark is `:root`, light is `:root[data-theme="light"]`. Same names in both. Add to both or to neither.
10. **No `!important`.** Raise specificity instead.
11. **Breakpoints are `1120px`, `820px`, `640px` only.** Put each `@media` right after the rule it changes, in the same file. If you change one, change `src/scripts/core/breakpoints.ts` too.
12. **Naming:** `block`, `block-element`, `block--modifier`. A component's CSS prefix matches its file (`nav-*` in `navbar.css`).

### JavaScript

13. **No `<script>` in components.** Behaviour = one file in `src/scripts/modules/<name>.ts` + `data-module="<name>"` on an element. The file name is the module name.
14. **A module returns a cleanup function** if it adds a listener, timer, GSAP tween or ScrollTrigger.
15. **JS finds elements with `data-*` attributes, never with styling classes.**
16. **Import GSAP only from `@/scripts/core/gsap`.** Never from `"gsap"`.
17. **Only `src/scripts/core/router.ts` listens to `astro:*` events.** The one exception is the small inline script in `ThemeInit.astro`, which must run before first paint.
18. **Animate only `transform` and `opacity`.** Never width, height, borders or grid sizes. The blueprint lines must stay still.
19. **Hidden start states live in CSS** (`motion.css`), not in `gsap.from()`. Use `gsap.to`. Never use `clearProps` on reveal tweens.
20. **Respect `prefers-reduced-motion`.** Create tweens inside `gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", …)`.

### Content

21. **Content is markdown in `src/content/<collection>/`.** Fields are defined in `src/content.config.ts`. File name = URL slug.
22. **Per-page metadata is passed to `BaseLayout` as props** (`title`, `description`, `image`, `noindex`, `type`). For entries, use `seo?.title ?? title`. Extra head tags for one page go in `slot="head"`.
23. **Drafts:** `draft: true` is visible in dev and not built in production. Use `getLab()` / `getWriting()` from `src/lib/content.ts`, never raw `getCollection` on those two.

### Quality

24. **Every component that takes props has a typed `interface Props` with a one-line comment per prop.** Stacki reads it.
25. **Accessible by default:** one `<h1>` per page, `labelledby` or `ariaLabel` on every `BlueprintRow` section, decorative things `aria-hidden="true"`.
26. **Works with JS off and with reduced motion.** Content must be visible in both cases.
27. **Everything must stay editable in Stacki. Follow `docs/STACKI.md`.** Its checklist (section 11) is part of the definition of done.

---

## 2. Where does new code go?

| I am adding…                                | It goes in…                                                          |
| ------------------------------------------- | -------------------------------------------------------------------- |
| A page                                      | `src/pages/<name>.astro` (thin: layout + sections)                   |
| A full-width band of a page                 | `src/components/sections/<page>/Name.astro`, built on `BlueprintRow` |
| A band used on several pages                | `src/components/sections/shared/Name.astro`                          |
| A small reusable piece (card, chip, button) | `src/components/ui/Name.astro`                                       |
| Header / footer / head pieces               | `src/components/layout/`                                             |
| Grid primitives (row, crosshair)            | `src/components/blueprint/` — change only with the owner's approval  |
| Behaviour (clock, copy, animation)          | `src/scripts/modules/<name>.ts`                                      |
| Styles for a component                      | `src/styles/components/<name>.css` + one `@import` in `index.css`    |
| A colour, size or duration                  | `src/styles/tokens.css`                                              |
| Text or links used site-wide                | `src/data/site.ts`                                                   |
| A new content type                          | `src/content.config.ts` + `src/content/<name>/`                      |
| Data helpers                                | `src/lib/`                                                           |

---

## 3. Recipes (short)

**New section:** create the component, use `BlueprintRow` with the next `num` ("01", "02"…), a short caps `label`, `tick` only if the row is tall, pass the heading id as `labelledby`, `contentClass="section-body"`, `module="reveal"` if items use `data-reveal`. Add it to the page. Check 390px.

**New page:** `src/pages/name.astro` → `<BaseLayout title=… description=…>` + sections. Add to `src/data/nav.ts`. Rail numbers start at `00` and go up by one.

**New collection:** add to `src/content.config.ts` (Zod schema, `glob` loader), create the folder with one example file, add a getter in `src/lib/content.ts` and a converter in `src/lib/entry.ts`, add the index page and a `[...id].astro` page.

**New module:** create `src/scripts/modules/name.ts` with a default export `(el) => cleanup`. Use `data-module="name"`. It is picked up automatically.

---

## 4. Facts about Astro's router (checked in Astro 7 source — do not "fix" these)

- Astro **replaces all attributes of `<html>`** on every navigation. That is why `ThemeInit.astro` re-applies `data-theme` and the `js` class in `astro:before-swap`. Do not put state on `<html>` without handling this.
- Identical inline scripts in `<head>` run **once**, not on every navigation. Module scripts (`<script>` with `import`) also run once.
- Header and footer use `transition:persist`. They are **not re-rendered** on navigation, so the active nav link is updated by JS (`core/page.ts`). Server-rendered `aria-current` covers first load and no-JS.
- Page modules are destroyed in `astro:before-preparation` and mounted again in `astro:page-load`. `mountPage()` is idempotent.
- Back/Forward scroll restore is built into the router. Do not add your own.
- `<html transition:animate="none">` turns off the browser's default crossfade. The leave fade is GSAP, in `router.ts`.

---

## 4b. Stacki (visual editor) — full rules in `docs/STACKI.md`

The short version. Read the file for the reasons and the exceptions.

- **Sections, UI parts and pages must open visually in Stacki.** No `{...spread}`, no dynamic tags, no built class names there. Only primitives (`blueprint/`, `layout/`, `layouts/`, `SpecCell`) may use them.
- **Props:** typed `interface Props`, a `/** */` line per prop, defaults in the destructure. Editable props are `string`, `number`, `boolean` or a string-literal union. Arrays and objects are for data passed from pages.
- **Loops** are `.map` over a prop or variable. **Conditions** are `cond && <X />` or one ternary with a plain test. No function calls or arrow functions in a test. No nested ternaries. Do filter / sort / format / "is active?" in the frontmatter or `src/lib/`.
- **Classes** are literal strings. `class:list` only with a real condition.
- **Tokens** only in `tokens.css`, with the same names in dark and light. A one-line comment above each group (it becomes the heading in Stacki).
- **Content:** `z.enum` for choices, `reference()` for links, `z.boolean()` for flags, no `.transform()`.
- **Never edit a file in an agent while it is open in Stacki.** Commit before and after a Stacki session and read the diff.
- **Open questions** (where Stacki writes styles, whether it reads `z.coerce.date()`) are tests T1–T7 in `docs/STACKI.md` section 9. Do not guess the answers.

---

## 5. Before you say "done"

Run, and read the output:

```bash
pnpm check     # must print 0 errors
pnpm build     # must complete; note the page count
pnpm preview   # then look at it at 1440, 1120, 820 and 390px, in dark AND light
```

Then tick every item:

- [ ] Follows rules 1–27.
- [ ] New section uses `BlueprintRow`. No hand-written rail or crosshair.
- [ ] No `<style>` or `<script>` added to a component. No hex colours. No `!important`.
- [ ] Looks right in dark and light, at 1440 / 1120 / 820 / 390px, with no horizontal scroll.
- [ ] Content is visible with reduced motion on and with JS off.
- [ ] Every module has a cleanup. After 10 page navigations there is still one clock interval and no console errors.
- [ ] Nothing site-wide is typed twice.

## 6. Commands

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm check      # type check (needs TypeScript 6, not 7)
pnpm build
pnpm preview
pnpm format
```

**Do not upgrade TypeScript to 7** until `astro check` supports it. It fails with "does not currently support TypeScript 7.0".

---

## 7. Git & Release Workflow

1. **Always work on `dev`.** Do all implementation, styling, and experiments on the `dev` branch. Never commit or push feature work directly to `main`.
2. **Only commit/push when asked.** While iterating (`pnpm dev` at `http://localhost:4321`), keep changes on the working tree or on `dev` for review; only push to `origin/dev` when the user asks, and only merge/push to `main` after explicit approval.
3. **Syncing `main`:** When approved, fast-forward/merge `dev` into `main`, push `origin/main`, and switch back to `dev`.
4. **Pre-commit verification:** Before every commit, inspect `git status -s` and `git diff`, format touched files (`pnpm format` or targeted `prettier --write`), and verify `pnpm check` (0 errors) and `pnpm build` succeed.
5. **Commit messages:** Write clear, imperative, single-line summaries describing the actual change (e.g., `Add Contact page with inquiry workflow`, `Refine hero spacing and light theme`). No vague `"wip"`/`"fix"` messages, no `--no-verify`, and no force-pushes.
6. **Respect local edits:** Never revert or overwrite the user's uncommitted edits without explicit instruction; inspect `git diff` if unexpected modified files appear before staging.
