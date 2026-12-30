# STATE - living-architecture-nodes-vscode
Updated: 2026-12-30, VPS

## Now
0.1.4 is live as a pre-release. The only normal version is still 0.1.0 (June), whose panel can't be opened. 0.2.0 is built: same code, normal release, not uploaded.

## Next
1. Val opens 0.1.4 in a real VS Code and checks that the panel sections open.
2. Val uploads the 0.2.0 .vsix at marketplace.visualstudio.com/manage, with his personal Microsoft account (a private window, because the browser picks another one).
3. Then record 0.2.0 as live in release/listing-manifest.json, scripts/release-check.js and PRODUCT_ROADMAP.md.

## Gotchas
- Build a normal release WITHOUT --pre-release. Check each version's PreRelease flag in the Marketplace API afterwards: 0.1.1 was recorded as stable but wasn't.
- GitHub Actions are off, so the trusted-publishing workflow can't run.
