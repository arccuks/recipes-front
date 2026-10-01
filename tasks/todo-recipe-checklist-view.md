# Recipe checklist view

Goal: a clean, read-only recipe page for use while cooking. Each ingredient has a checkbox,
so you can tick off what is already gathered or added. Ticks survive a refresh or a locked
phone on the same device.

Decided with the user:

- Checkboxes on **ingredients only**. The description is shown as read-only text.
- Ticks are stored on **this device** (localStorage, per recipe). No backend change.
- Reached from a **separate button on the recipe card**. Clicking the card still opens Edit.
- Portions: the **scale page gets a button** that opens the checklist with the portions
  entered there. The portion count travels in the URL (`?portions=6`), so a refresh keeps it.
- Shop grouping and cost totals are out: the price data is approximate and can match the
  wrong products.

## Plan

- [x] `routes.recipeView`: `url(id, portions?)` builds `/recipe/view/:id[?portions=N]`.
      Register it in `protectedRoutes`.
- [x] `src/hooks/useRecipeChecklist.ts`: `useRecipeChecklist(recipeId)` returns
      `{ checkedIds, toggle, reset }`.
      - Key `recipe-checklist-<id>`. The prefix goes in `Keys.ts`.
      - Every read and write is wrapped in try/catch, so blocked storage only means ticks
        are not remembered.
      - Ticks expire after 24 h, so last week's cooking does not show up already ticked.
- [x] `src/pages/recipes/RecipeView.tsx`, one column, mobile first, inside `DefaultForm`
      (no save button):
      - Header: name, then duration and portions (with the recipe's own count when scaled).
      - `RecipeChecklist`: rows are a `<label>` wrapping a native checkbox, the name and
        the scaled `amount uom`. The whole row is the tap target, at least 44 px tall.
        Ticked rows are dimmed and struck through and stay in place. A "3 / 8" count and a
        "Notīrīt" button.
      - The description as read-only HTML.
      - Footer: "Labot" (opens Edit) and Back.
- [x] `RecipeCard`: a `ButtonCircle` with the `ListChecked` icon that opens the view at the
      original portions.
- [x] `RecipesForm` scale mode: a "Saraksts" footer button that opens the view with the
      entered portions. It replaces the `document.location.href` check with `scalePortions`.
- [x] `npm run lint`, `npm run type-check`, `npm run build`.

## Review

Done. A recipe card's new checklist button and the scale page's "Saraksts" button both open
`/recipe/view/:id`. The scale page passes its portions as `?portions=N`, and the amounts are
scaled from that.

- `useRecipeChecklist` stores the ticked ingredient ids per recipe, along with the time they
  were saved. An entry older than 24 h is dropped when read. Clearing every tick removes the key.
- `RecipeChecklist` keeps ticked rows in place: they are dimmed and struck through, not moved.
- `RecipesForm` now picks its footer button from `scalePortions`. It no longer checks
  `document.location.href`.
- The description is rendered as the saved Jodit HTML. That is acceptable because only family
  accounts can edit recipes.

Verified: `npm run lint`, `npm run type-check`, `npm run build` all exit 0.
Not verified: a browser run against the backend (needs a login and a running API).
