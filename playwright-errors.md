# Playwright Automation Report

- Run time: 2026-12-11 21:25:19 -0600
- Command: `./node_modules/.bin/playwright test --reporter=list` (not started; Node.js preflight failed)
- Result: `blocked`
- Summary: passed: unavailable / failed: unavailable / skipped: unavailable / interrupted: unavailable; test discovery did not start

## Errors

### Node.js preflight

- Test file: Not applicable; preflight failed before test discovery.
- Error type: Setup/runtime prerequisite
- Message: `node --version` failed with `bash: node: command not found`. The local Playwright executable exists, but it cannot run without Node.js available on `PATH`.
- Relevant stack or expected/received details: The required runtime check did not succeed, so the Playwright command was not invoked.
- Artifacts: None generated for this attempt.

## Notes

- No tests were executed; individual test outcomes and counts are unavailable.
- The configured suite targets Chromium. Its Salesforce tests may create Account records; no Salesforce actions occurred because the run did not start.
- Existing files under `test-results/` were not treated as artifacts from this attempt.