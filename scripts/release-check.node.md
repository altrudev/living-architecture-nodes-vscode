# Node: scripts/release-check.js

## Static layer

### Purpose

Validates Marketplace metadata, listing copy, privacy/license synchronization, Workspace Trust declarations, version ordering, trusted OIDC publishing identity, workflow authority, PNG icon, and stable-release blocking.

### OIDC publishing checks

The release check verifies that:

- Marketplace auth strategy is `github-oidc`;
- trusted repository is `altrudev/living-architecture-nodes-vscode`;
- trusted workflow is `.github/workflows/publish-marketplace.yml`;
- OIDC audience is `marketplace.visualstudio.com`;
- publishing remains manual-only;
- only the publish job receives `id-token: write`;
- checkout/setup/upload/download actions are pinned to exact commits;
- no `secrets.VSCE_PAT` path exists;
- the workflow publishes the exact verified VSIX with `--oidc --packagePath`.

## Dynamic layer

### Current stability state

OIDC repository controls remain in place for the pre-release → stable release path. Marketplace trust-policy registration remains externally pending.

### Security notes

The check distinguishes repository configuration from external Marketplace trust-policy state. It must not report OIDC fully configured merely because the YAML exists.

### Regression triggers

- Automatic push/tag publishing appears.
- OIDC authority expands beyond the publish job.
- Trusted repository/workflow/audience changes.
- PAT secrets reappear.
- Marketplace copy drifts from implemented behavior.
- Version or tier semantics become stale.
- Permanent Marketplace listing copy starts embedding current/next version numbers instead of delegating them to the changelog.
- Stable release blockers disappear without evidence.


### 2026-09-29 client-data hardening

The release gate now requires SECURITY.md and package-lock.json, requires zero runtime dependencies, pins @vscode/vsce 4.0.0 in both package metadata and lockfile, requires npm ci --ignore-scripts in Marketplace automation, and rejects ad-hoc npx fetching of vsce.


### Live Marketplace stable version

The release gate requires an explicit independently verified `current_stable_version`, requires the 0.1.3 pre-release to be greater than it, and requires `PRODUCT_ROADMAP.md` to carry the same current-stable value. This prevents repository release-state drift from the public Marketplace.


### Live pre-release artifact evidence

The release gate requires the live Marketplace pre-release version to equal the package version and requires the recorded source commit, SHA-256, file count, manual publication method, and byte-match verification evidence. This is independent of the still-pending automated OIDC publishing gate.

### Recent mutation, 2026-12-30

Handles a stable candidate as well as a pre-release. Records 0.1.4 as the live pre-release and 0.1.0 as the live stable version.

0.2.0 recorded as the live stable release.
