# STATE - living-architecture-nodes-vscode
Updated: 2026-12-30, VPS

## Now
0.1.4 is live as a pre-release. The only normal version is still 0.1.0 (June), whose panel can't be opened. 0.2.0 is built: same code plus the left-bar icon, normal release, not uploaded.

## Next
1. Val uploads the 0.2.0 .vsix at marketplace.visualstudio.com/manage, with his personal Microsoft account (a private window, because the browser picks another one).
2. Then record 0.2.0 as live in release/listing-manifest.json, scripts/release-check.js and PRODUCT_ROADMAP.md.

## Checked
- 0.2.0 run in VS Code 1.151.1 on Linux, 2026-12-30: sections open, untrusted folder refused, draft asks first, export fresh, left-bar icon fixed.

## Gotchas
- Build a normal release WITHOUT --pre-release. Check each version's PreRelease flag in the Marketplace API afterwards: 0.1.1 was recorded as stable but wasn't.
- GitHub Actions are off, so the trusted-publishing workflow can't run.
