# TapCalc reusable offline saved-job evidence

This is a reusable verification layer for the existing browser suite, not another application build or a deployment. It is independent of PR #4. Run node --test tests/offline-saved-job-evidence.test.mjs to test the checker using fabricated evidence; passing those tests is not evidence that TapCalc or a physical iPhone passed.

## Attach to the existing native installed-worker test

Use an independently authorized complete source/build on a fresh, dedicated, persistent browser profile and a loopback server. Keep the same origin and profile across build swaps. Disable live Shared Jobs in the test runtime and enforce egress denial in the actual runner; the verifier's request-log check is defense in depth, not a firewall. This offline gate requires no backend writes. A private Firebase sandbox can separately exercise cloud sync, not replace this local offline test.

1. Baseline online: through the TapCalc UI, create one synthetic job with a unique tapcalc-synthetic-<run-id> name, two operations, and distinguishable saved fields. Select the second operation. Wait for the saved-on-device state. Capture exact storage bytes and visible selected operation.
2. Candidate online: serve the reviewed candidate on the same origin, wait for the verified worker generation, and reopen the same job. Check the exact workspace response fingerprint and saved state.
3. Candidate offline: fully close and restart the browser on that same profile. Set the new context offline before navigation. Reopen the real entry through the active worker, make one fresh, deliberately uncached same-origin request and verify it fails, and verify that the loopback server request counter did not increase.
4. Rollback online: serve the actual approved rollback artifact at the same origin. Verify old workspace and active worker fingerprints before reopening the same job.
5. Rollback offline: repeat the cold restart, same offline controls with a distinct non-cacheable probe, and check identical job bytes and selected operation.

Call readWorkingCopy(page,{origin,legacyKey}) from the native runner for read-only storage and UI state. The runner must provide the persisted job ID, browser-launch and profile IDs, trusted workspace/active-worker digests, service-worker response source, loopback server count before/after offline navigation, and request audit. Compare expected digests from the reviewed artifact manifests, not from the observed requests. Feed those measurements to validateSavedJobRollback; the unit-test fixture demonstrates the expected shape. Do not generate evidence from mocked app responses, clear storage, or use a public/live site. Keep raw job snapshots and profiles local; report the digest and verdict only.

State at creation: verifier tests and collector syntax checked. The collector has not run against the full app here. Wire it into the authorized browser runner when available and keep that passing result separate from ordinary repository checks.
