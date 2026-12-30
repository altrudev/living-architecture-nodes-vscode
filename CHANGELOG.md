# Changelog

## 0.2.0 — Stable

The first normal release since 0.1.0. Apart from the left-bar icon, the code is the same as pre-release 0.1.4, so everything below since 0.1.0 is new here.

- The lists in the side panel can be opened, so you can see and click the missing, stale and orphan files.
- The handoff export always looks at the files again first.
- The icon in the left bar shows the bars and the tick. It was a plain square.
- `CHANGELOG.node.md` is no longer listed as an orphan.
- Files are only created or exported in a workspace you trust, and never outside it.
- Exports leave out source code, full file lists and the folder's path on your computer.
- Free. The paid plans described in PRODUCT-TIERS.md don't exist yet.

## 0.1.4 — Pre-release

Canonical adapter-engine migration.

### Changed

- Converted VS Code scanning into a thin `lan.adapter.v1` host adapter.
- Vendored the exact allowlisted Free runtime from private LAN Core commit `44f0b9400b4ccba2bcc63660c59d042cd6d1a400`.
- Delegated workspace authority and signed entitlement consumption to the same canonical runtime.
- Preserved VS Code-specific health scoring, tree UI, commands, and custom exclusion globs as host policy.
- Added deterministic vendored-core provenance/hash verification.

### Fixed

- The lists in the side panel can be opened. Each section showed its number, but had no arrow, so missing, stale and orphan files could not be seen or clicked.
- The handoff export looks at the files again first. It used to export the last scan, even when files had changed since.
- The scanner is tested against the public protocol's conformance cases.

### Release state

- Published on Marketplace on 2026-12-30. The file served there matches the one built here, byte for byte.

## 0.1.3 — Pre-release

Marketplace publication verified live.

Local-first economics and commercial-boundary synchronization.

### Changed

- Made Free / Pro / Team execution economics explicit: subscriptions unlock capabilities, not scan credits.
- Declared ordinary local scans unmetered by LAN.
- Declared entitlement refresh out-of-band rather than per-check.
- Declared remote compute production-disabled and prohibited silent remote fallback.
- Preserved the existing client-data/security hardening and Free/Pro/Team activation gates.

### Verification

- Paid production remains disabled.
- Paid prices remain unpublished.
- Free remains account-optional and local-first.
- Remote compute remains disabled.

## 0.1.2 — Pre-release

Listing durability and release-channel cleanup.

### Changed

- Replaced stale version-specific Marketplace release copy with durable stable/pre-release channel wording.
- Removed the hard-coded pre-release version from the Free/Pro/Team Marketplace section.
- Moved exact version tracking to the changelog and release manifest.
- Added a release gate that rejects stale version-specific Marketplace wording.

### Security and client-data hardening

- Removed absolute workspace paths from diagnostic handoff exports.
- Unified JSON and Markdown export sanitization.
- Added defensive redaction for secret-shaped path metadata.
- Escaped hostile Markdown/control characters in exported path values.
- Replaced diagnostic files atomically instead of truncating an existing destination inode.
- Changed node-draft creation to exclusive create so existing files cannot be overwritten.
- Added restrictive file/directory permissions where POSIX modes are supported.
- Added adversarial export, hard-link, symlink, traversal, and overwrite regression tests.
- Added a public SECURITY.md with private vulnerability-reporting guidance.
- Locked @vscode/vsce 4.0.0 in package-lock.json and removed ad-hoc npx fetching from the release workflow.

### Verification

- Runtime dependencies remain empty.
- npm audit for the locked release toolchain reports 0 vulnerabilities.
- No runtime feature or entitlement behavior changed in this release.
- Free core operation remains account-optional and local-first.
- Paid Pro/Team capabilities remain disabled.
- Stable promotion remains blocked until the existing production entitlement, billing, upgrade, and artifact gates pass.

## 0.1.1 — Pre-release

This is the controlled pre-release path toward the Living Architecture Nodes 0.2.0 commercial product update.

### Added

- Product Status command and Free-tier entitlement boundary.
- Local signed-entitlement adapter architecture using VS Code SecretStorage.
- Marketplace listing metadata, Resources links, support/privacy documents, and release manifest.
- Explicit Workspace Trust support.
- Workspace path confinement for file writes and diagnostic exports.
- Release-listing consistency checks.
- Marketplace PNG icon.
- Manual-only GitHub Actions trusted OIDC publishing workflow with no stored Marketplace PAT.

### Changed

- Generated `.node.md` files are explicitly described as **generated drafts**, not verified architecture truth.
- Extension/runtime version strings are derived from `package.json` to avoid stale version claims.
- Diagnostic exports require a trusted workspace.
- Marketplace wording now distinguishes Free functionality from future optional Pro/Team verification depth.

### Security

- Workspace traversal outside the active root is rejected.
- Symbolic-link path escape is rejected for protected read/write targets.
- Mutation commands are blocked in Restricted Mode.
- Production entitlement signing keys and Stripe secrets are not present in the extension.
- Marketplace publishing uses a short-lived GitHub OIDC identity; the workflow is excluded from the VSIX and does not use a VSCE PAT secret.

### Commercial status

Paid Pro/Team capabilities are **not enabled** in this pre-release. Free core operation remains available without an account. A check that is not executed is reported as **NOT VERIFIED**, not as a failure or safety verdict.

## 0.1.0 — Initial release

- Workspace architecture-memory scan.
- Sidebar status view.
- Missing `.node.md` generation.
- Dirty/stale node detection.
- Orphan node detection.
- Local JSON and Markdown handoff export.
- Local-first operation with no telemetry.
