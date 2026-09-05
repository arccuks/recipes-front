# Create -> edit page navigation

Goal: after a successful create the user lands on that record's edit page; a failed
create keeps them on the add page with the values they typed.

## Plan

- [x] `CrudClient.create` adopts the created record into `item`, so the add page
      learns the new id (the API already returns the row - see `IngredientApi.add`).
- [x] New `src/hooks/useSaveAction.ts`:
      - `useCreateAction(client, editUrl, listUrl)` - create, then `navigate(editUrl(id), { replace: true })`;
        falls back to the list when the API answers without an id.
      - `useUpdateAction(client, listUrl)` - keeps today's "edit saves, go back to the list".
- [x] Forms stop navigating on save - the page owns the flow, the form owns the fields.
- [x] Add pages pass `useCreateAction(...)` as `action`.
- [x] Edit pages (ingredient, permission, role, tag, user) pass `useUpdateAction(...)`;
      recipe edit / scale keep `update` (they already stay on the page).
- [x] `npm run lint` + `npm run type-check`.

## Review

Done. A successful create now lands on the new record's edit page; a failed one leaves the user
on the add form with everything they typed, next to the error toast.

- `CrudClient.create` adopts the created row into `item` (`isCreatedRow` - only a payload that
  carries an id, so a bare `{ message }` answer cannot replace the record the form renders).
  `IngredientApi.add` already relied on the create endpoint answering with the row.
- `src/hooks/useSaveAction.ts` - `useCreateAction(client, editUrl, listUrl)` and
  `useUpdateAction(client, listUrl)`. The create redirect uses `replace: true`, so Back from the
  edit page returns to the list, not to an add form for a record that now exists. Without an id
  in the answer it falls back to the list, which is where creates used to land.
- Navigation left the forms: they only `await action()` and keep the `loading` guard, which is
  what `RecipesForm` already did. `IngredientForm` keeps `useNavigate` for the related recipe
  chips.
- Edit pages pass `useUpdateAction`, so "save, back to the list" is unchanged. Recipe edit and
  recipe scale still pass `update` and stay on the page, as before.

Behaviour deltas: only the create path. Nothing else about save changed.

Verified: `npm run lint`, `npm run type-check`, `npm run build` all clean.

Note: the previous plan in this file (the `useApi` unification, all items done) was archived to
`tasks/todo-api-unification.md`.
