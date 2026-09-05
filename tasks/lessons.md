# Lessons

## `cmd | tail` hides the exit code

**Session (2026-08-19):** Verifying the backend before wiring the frontend `deviceId`, I ran
`npx tsc --noEmit 2>&1 | tail -20; echo "TSC EXIT: $?"` and reported "backend type-check is clean".
`$?` there is **`tail`'s** exit code, and the harness's own "exit code 0" is the pipeline's - also
`tail`'s. `tsc` was in fact exiting **2** with nine errors, and the backend could not even boot. I told
the user the opposite of the truth.

**Rules for myself:**

- Never read a pass/fail verdict off a pipeline. Redirect to a file, capture the exit code of the command
  itself, then read the file: `cmd > out.log 2>&1; echo "EXIT: $?"; cat out.log`.
- A silent `tail` is not proof of success. Zero lines out of `tail -20` can equally mean nothing was
  printed or that the last 20 lines happened to be blank - if a check is meant to prove something, make it
  print the thing it proved.
- When a verification tool and a runtime disagree, the runtime wins. Booting the app found the crash that
  my misread type-check had declared absent.

## Check for concurrent edits before reporting on another repo's state

**Session (2026-08-19):** I read `git status` in the backend at the start of the task and reasoned from it
for the rest of the session. Meanwhile a model/service-layering refactor I had no part in was writing to that
repo - `userModel.ts`, `authHelperService.ts` and `loginAttemptModel.ts` were gutted at 12:50-12:52, minutes
after my snapshot, and new service files appeared that my snapshot never listed. In this same window my own
frontend changes were committed by someone other than me. My mental model of both repos was stale, and I
nearly attributed the resulting backend breakage to the work I was verifying.

**Rules for myself:**

- `git status` in a second repo is a snapshot, not a subscription. Re-run it, and check `ls -l` mtimes,
  before blaming or crediting any change there.
- When a build breaks in a repo I did not edit, establish *whose* change broke it before touching anything.
  Do not "fix" or stash concurrent in-flight work to unblock my own verification - report the block instead.
- My working tree is not private. Re-read `git status`/`git log` before describing what is or is not
  committed, rather than assuming the tree still looks the way I left it.

## Buttons go through the button components

Correction (2026-09-05): a new overlay control was written as a raw `<button>` with Tailwind
classes, copying the neighbouring `<a>` pill. Clickable controls use `ButtonBase` and its
wrappers - `ButtonCircle` for the round icon buttons, which is what the carousel chevrons right
next to it already were. They carry the shared focus ring, disabled handling, tooltip and
active state; a hand rolled `<button>` carries none of it and drifts.

Rule: before styling a `<button>` by hand, check `src/components/buttons/`. A raw `<button>` is
only defensible when the element is not button shaped at all (the carousel thumbnail tiles).

The same went for the hand styled `<a>` next to it. A navigation stays an anchor - a `<button>`
with `window.open` loses middle click, ctrl click and "copy link address" - but it wears the
same clothes as the buttons: `ButtonLink` / `ButtonLinkCircle`. The look now lives in
`buttonStyles.ts`, so button and anchor share one definition, and the component files keep fast
refresh (`react-refresh/only-export-components` fails the lint on a non component export).

Follow up: "the tile is not button shaped" was not a good enough reason to leave the carousel
thumbnails as raw `<button>`s either. The design system grew two neutral options instead -
`variant="bare"` (no colours) and `size="none"` (no padding) - so a control that is a surface for
its own content still goes through `ButtonBase` and keeps the focus ring, the disabled handling
and the tooltip. Reach for that before hand rolling the element.

That conversion also turned up a real bug: `ButtonBase` never set `type`, so every button in the
app defaulted to `type="submit"`. It now defaults to `"button"` - submitting is the case that has
to say so.

## Prettier runs at four spaces - and only over what I touched

Mistake (2026-09-05): reformatted the files touched by the create/edit navigation change with
`npx prettier --write`. The repo had no prettier config, so it fell back to its defaults - two
space indent, `printWidth` 80 - and rewrote 20 files end to end, burying a ~60 line change in an
800 line diff. Reverted with `git checkout --` and re-applied the edits by hand.

Fixed at the root: `.prettierrc.json` now pins `tabWidth: 4`, `printWidth: 80` and
`endOfLine: "auto"` (auto matters - the working tree is CRLF, and prettier's `lf` default rewrote
every line of every file it read), with an override putting JSON and YAML config at two spaces.
`.prettierignore` keeps it off `dist`, `.vite` and the lockfile. The config is named
`.prettierrc.json` rather than `.prettierrc` so it matches its own `*.json` override.

Rule: prettier is safe to run now, but the repo is not fully formatted - 34 files still drift, so
a repo wide `--write` is still a huge unrelated diff. Format only the files the current change
touches, and check `git diff --stat` afterwards: a formatter that reports more churn than the
change itself is misconfigured, not helpful.
