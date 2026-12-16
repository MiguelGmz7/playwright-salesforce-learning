# Regression Report

- Command: `npx playwright test ./tests/salesforceUITests.spec.js`
- Date: 2026-12-12T06:58:57.188Z
- Total: 4 | Passed: 4 | Failed: 0 | Other: 0

## Failed

None 🎉

## Passed

- ✅ Salesforce JWT Frontdoor login (7651 ms)
- ✅ Contracts (6192 ms)
- ✅ Accounts (8198 ms)
- ✅ Create a new Account (11278 ms)

## Fix summary

- **Create a new Account**: Root cause: test typed SLA Expiration Date as 12/31/2024, but the org user's locale expects DD/MM/YYYY (error: 'Your entry does not match the allowed format 31/12/2024'), so Save failed and the record page never opened. Change: tests/salesforceUITests.spec.js now picks the date via the date picker (Today), reads the locale-formatted value, and asserts that exact value (exact-match regex) on the Details tab. Status: fixed (4/4 passing).
