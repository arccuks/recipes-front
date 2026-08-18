# Recipe image carousel (multi-image support)

## Context

The backend (uncommitted work in `D:\Work\Git\Arccuks\recipes-backend`) replaced the single
`Recipes.image` column with a normalized `RecipeImages` child table. Clean break - the API no longer
returns `image` and no longer accepts `imageData` on the recipe payload.

### New API contract

Responses (`POST /api/recipe`, `POST /api/recipe/:id`, `POST /api/recipe/create`, `PUT /api/recipe/:id`):

```jsonc
"recipeImages": [{ "id": 12, "recipeId": 3, "path": "uploads/image_...jpg", "sortOrder": 0 }]
```

Request payload - array order IS the carousel order (index becomes `sortOrder`):

```jsonc
"recipeImages": [
  { "id": 12 },                                  // keep existing image, move to this position
  { "imageData": "data:image/jpeg;base64,..." }   // new upload
]
```

- existing row missing from the array -> deleted server side (row + file)
- never send `id` and `imageData` on the same entry (backend would keep the old row *and* create a new one)
- more than 10 entries -> `400 { message: "Maximum 10 images per recipe" }`

## Plan

- [x] `src/interfaces/IRecipeImage.ts` (new) - `id?`, `recipeId?`, `path?`, `sortOrder?`, `imageData?`, `uid?`
- [x] `src/interfaces/IRecipe.ts` - drop `image` / `imageData`, add `recipeImages: IRecipeImage[]`
- [x] `src/utils/ImagePath.ts` (new) - `NO_IMAGE_PATH`, `resolveImageSrc` (data URL wins over stored path)
- [x] `src/components/image/ImageCarousel.tsx` (new) - generic carousel: slide track, swipe, arrows,
      keyboard, counter, thumbnail strip, open-full-size; optional `onRemove` / `onMove` turn on edit mode
- [x] `src/components/file-upload/FileUploader.tsx` - `handleFiles(File[])` + `multiple` + `accept`,
      per-file size validation, input reset so the same file can be picked twice
- [x] `src/pages/recipes/components/RecipeImages.tsx` (new) - glue: base64 conversion, 10-image cap,
      append/remove/reorder, renders carousel + uploader
- [x] `src/pages/recipes/RecipesForm.tsx` - replace single-image block with `RecipeImages`
- [x] `src/pages/recipes/RecipesAdd.tsx` - seed `recipeImages: []`
- [x] `src/pages/recipes/components/RecipeCard.tsx` - cover = `recipeImages[0]`, badge with image count
- [x] `src/components/image/ImagePreview.tsx` - deleted (superseded, single-image only)
- [x] Verify: `npm run type-check`, `npm run lint`, `npm run build`

## Review

### Files changed

- new: `src/interfaces/IRecipeImage.ts`, `src/utils/ImagePath.ts`,
  `src/components/image/ImageCarousel.tsx`, `src/pages/recipes/components/RecipeImages.tsx`
- changed: `src/interfaces/IRecipe.ts`, `src/components/file-upload/FileUploader.tsx`,
  `src/pages/recipes/RecipesForm.tsx`, `src/pages/recipes/RecipesAdd.tsx`,
  `src/pages/recipes/components/RecipeCard.tsx`
- deleted: `src/components/image/ImagePreview.tsx`

### Behaviour

- Mobile first: full-width 4:3 viewport, swipe to change image (vertical page scroll preserved via
  `touch-pan-y`), thumbnails scroll horizontally. On `lg` the carousel sits next to the uploader.
- Edit mode shows "move left / move right / delete" for the visible image; the first image is labelled
  "Galvena" because `sortOrder` 0 is what the recipe list card shows as cover.
- Newly uploaded images become the visible slide; deleting clamps the index.
- Scale/read-only mode (`disabledInputs`) hides the uploader and all edit controls.

### Verification performed

- `npm run type-check` clean, `npm run lint` clean (0 warnings), `npm run build` succeeds.
- Render check: the components were server rendered (temporary `ssr-check.tsx` built with
  `vite build --ssr`, then deleted) against a realistic image list - two stored images plus one
  freshly picked one. 31/31 assertions passed:
  stored images resolve to `http://localhost:3010/uploads/...`, a new image previews straight from its
  data URL, counter/aria-label/track transform/arrows/thumbnails/cover marker render, the full size link
  appears for stored images and is absent for a data URL, uploader is `multiple` + `accept="image/*"`,
  the limit hint counts correctly, `disabled` drops the uploader and every edit control while keeping the
  carousel, the empty state shows the placeholder, and the list card uses image 0 as cover with a
  count badge.

### Not verified

- No click-through in a browser: this session has no browser automation and the pages are behind login.
  Worth a manual pass on add / edit / scale (upload several, reorder, delete, save, reload).
