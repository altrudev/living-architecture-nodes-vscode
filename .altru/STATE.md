# STATE - living-architecture-nodes-vscode
Updated: 2026-12-30, VPS

## Now
0.1.4 candidate on branch altru/finish, all checks pass. Marketplace still has 0.1.3 (pre-release) and 0.1.1 (stable).

## Last session
- The panel's sections could not be opened, so nobody could see which files were missing. Fixed.
- The export used an old scan. Fixed.
- `npm test` failed on main (EXPERIMENTS.md had no node). Fixed.
- PR #1 and #2: the fault they fix is already gone with the vendored core; their cases are now a test here.

## Next
1. Merge, build with `npm run package -- --pre-release`, upload the .vsix by hand on the Marketplace publisher page (Val).

## Gotchas
- GitHub Actions are off, so the trusted-publishing workflow can't run. 0.1.3 was uploaded by hand too.
- "Stale" compares file times. After a fresh git clone the times mean little.
