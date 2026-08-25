# Shared control styling: buttons + inputs

Goal: buttons, inputs, selects, text editor and sliders agree on the concerns they
share (radius, height, border, focus, disabled, motion) instead of each defining
its own. Direction chosen: **inputs are the baseline** (2.375rem / 0.375rem radius)
because selects, text editor and slider already follow those values -- only buttons
move, so the visual delta stays small.

## Layering

theme tokens (index.css) -> control.css -> button.css / input.css -> components

## Tasks

- [x] Create `src/css/control.css` with the shared control tokens
- [x] Re-point `src/css/input.css` at the control tokens (keep the `--input-*` names
      as the public interface so selects/editor/slider keep working)
- [x] Re-point `src/css/button.css` at the control tokens
- [x] `index.css`: import control.css, fix `--color-text-disabled` (was near-black
      `#1f1f1f` on dark surfaces), route the global control transition through the token
- [x] `ButtonBase.tsx`: radius, height scale, focus ring and disabled treatment from tokens
- [x] `Input.tsx`: radius + disabled border from tokens (drop hardcoded `border-gray-300`)
- [x] `Input.css`: fix `--input--input-font-size` typo, transition from token
- [x] Verify: `npm run build`, `npm run lint`, token-usage audit

## Review

See bottom of file.

---

## Review

### New layer

`src/css/control.css` holds what every interactive control shares: radius, a 5-step
height scale, border colour, one focus ring, the disabled palette, transition and
elevation. `button.css` and `input.css` now only hold what is specific to them and
alias the rest. The `--input-*` names were kept as the public interface so selects,
text editor, slider, table and file uploader needed no changes.

### Behaviour changes (deliberate)

| | before | after |
|---|---|---|
| Button radius | `rounded-lg` 0.5rem | `--control-radius` 0.375rem (matches inputs/selects) |
| Button height `md` | `min-h-10` 2.5rem | `--control-height` 2.375rem (matches `--input-height`) |
| Button focus | `ring-2` + `ring-offset-2`, colour per variant | shared `--control-focus-ring` box-shadow, no offset |
| Input focus colour | `rgba(45,156,219,.3)` = #2D9CDB | `--color-accent` #3b82f6 at 30% |
| Button disabled | `opacity-50` + surface-alt/secondary/border | same tokens, no `opacity-50` -> identical to a disabled input |
| Input disabled bg | `rgba(207,207,207,.6)` light grey on a dark theme | `--control-disabled-bg` (surface-alt) |
| Input disabled border | hardcoded `border-gray-300` | `--input-color-border-disabled` (was a 0-use token) |
| `--color-text-disabled` | `#1f1f1f` near-black on dark surfaces | `--color-text-secondary` |
| Input font-size | broken `var(--input--input-font-size)` -> inherited 16px | `--input-font-size` 0.8125rem, matching selects |
| `--input-border-color` | #2d2d2d (1 use, diverged) | `--control-border-color` #404040 like every other control |

`--color-text-disabled` is read by FileUploader, RecipeIngredientSelect and
TextEditor too, so disabled text is now readable in all of them.

Removed `--input-color-border-raw` (only ever referenced by itself).

### Gotcha worth remembering

The first cut gave the `danger` variant `[--control-focus-ring-color:var(--color-error)]`
to recolour its ring. That does nothing: `--control-focus-ring` is composed at `:root`,
so `var(--control-focus-ring-color)` is substituted there and the *already-resolved*
string is what inherits. Overriding the colour further down is too late. Dropped it -
every control now shares one accent ring. To recolour per element, the `box-shadow`
composition has to be declared on that element.

### Verification

- `npm run build`, `npm run lint`, `npm run type-check` all clean.
- Built bundle inspected: all 5 `min-h-[var(--control-height-*)]` utilities emitted,
  `rounded-[var(--control-radius)]` -> `border-radius`, and
  `focus-visible:shadow-[var(--control-focus-ring)]` compiles to a real `box-shadow`
  (not a shadow *colour*). lightningcss also emitted an `@supports` fallback for the
  `color-mix()` ring.
- Token audit: no new dangling `var()` refs. Pre-existing ones left alone:
  `--color-primary`, `--color-danger` (undefined), and the four `--color-table-*`
  tokens in `css/table.css` which nothing reads.
