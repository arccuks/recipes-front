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
