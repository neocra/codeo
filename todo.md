# Codeo — to-do

Drawn from `docs/development/progress.md` (priorities, known limitations, missing verifications) and from the
placeholders still visible in the app. One step = one checkbox; tick it once it is done **and verified**.

## 1. Priorities — remote access (phase 6)
- [ ] Pair a real phone by scanning the desktop QR code: runtime key pinned at pairing, Face ID that really recognises the face, keychain and network changes on a physical device
- [ ] Receive an approval notification end to end on a dev build with real APNs / FCM keys (permission, token registration, tap → Approvals)

## 2. Missing features
- [ ] Jira as a ticket source (replace the placeholder in `Tickets.tsx` and `CreateTaskDialog.tsx`)
- [ ] Plugins screen (phase 8, still a placeholder in `Plugins.tsx`)
- [ ] Open a pull request from a standalone session (its `codeo/session-…` worktree)
- [ ] Automatically clean up the worktree of a finished standalone session
- [ ] Save review comments as drafts (today they are lost when leaving the screen)
- [ ] Post review comments to the GitHub PR
- [ ] Render agent messages as markdown (headings, lists, code, tables) instead of raw text, on desktop and mobile, with clickable links that open their target (browser, file, PR)

## 3. Improvements — tickets and pull requests
- [ ] Tickets: go beyond the limit of 50 open issues per repository (pagination)
- [ ] Tickets: update issues live (webhooks) instead of re-reading them on demand
- [ ] Tickets: sync the task status back to the GitHub issue (beyond `Closes #N`)
- [ ] PR: track status and checks through webhooks rather than polling every 2 minutes
- [ ] PR: stack the PRs of parallel lanes that depend on each other
- [ ] PR: merge from Codeo
- [ ] PR: support a remote other than `origin`

## 4. Improvements — worktrees
- [ ] Best-of-N: delete the worktrees of the losing proposals once the winner is chosen
- [ ] Offer to delete local `codeo/…` branches once their PR is merged

## 5. Remote access security
- [ ] Certificate pinning between the mobile app and the gateway
- [ ] Sign messages end to end (runtime ⇄ phone)
- [ ] Enforce Face ID on the runtime side, not only in the app
- [ ] Run several gateway instances (shared rate limiters and relays)

## 6. Gateway / infra
- [ ] Test the gateway against a real PostgreSQL server (not only PGlite)
- [ ] Test several gateway processes on the same database
- [ ] Sign the installers (signing secrets) so that auto-update works on macOS

## 7. Providers
- [ ] Codex: wire up Codeo approvals (the SDK has no permission callback; look for an alternative)
- [ ] Verify Codex in a worktree

## 8. Manual checks in the app
- [ ] Worktree bar of the session panel (creation, deletion, modified worktree → confirmed forced deletion)
- [ ] Tickets screen on a real GitHub repository (not only the demo data)
- [ ] PR polling with the real `gh` on a real PR
- [ ] Create a real PR on GitHub from the Review screen
- [ ] PR badge on the task list and "Open pull requests" card on the home page, to click

## 9. Design
- [ ] Add the mascot (missing from the Codeo Motion artifact, see `docs/design/README.md`)
