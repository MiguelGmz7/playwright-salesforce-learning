# Playwright Salesforce Learning

A personal learning project for exploring end-to-end test automation with [Playwright](https://playwright.dev/) against Salesforce (and general web targets). Notes and setup guides are kept as an [Obsidian](https://obsidian.md/) notebook inside the `Notebook/` folder.

---

## Tech Stack

| Tool | Purpose |
|---|---|
| [Node.js](https://nodejs.org/) | Runtime |
| [@playwright/test](https://www.npmjs.com/package/@playwright/test) | Test framework & browser automation |
| [@cucumber/cucumber](https://www.npmjs.com/package/@cucumber/cucumber) | BDD runner for the SauceDemo feature files |
| [Obsidian](https://obsidian.md/) | Learning notebook (`Notebook/`) |

---

## Prerequisites

- **Node.js** (LTS recommended)
- A **Salesforce Developer Edition** org — see [`Notebook/How to Create a Free developer edition.md`](Notebook/How%20to%20Create%20a%20Free%20developer%20edition.md) for step-by-step setup

---

## Installation

```bash
# 1. Clone the repo
git clone https://github.com/MiguelGmz7/playwright-salesforce-learning.git
cd playwright-salesforce-learning

# 2. Install dependencies
npm install

# 3. Install Playwright browsers (first time only)
npx playwright install
```

---

## Running Tests

```bash
# Run all tests (Chromium + Firefox, fully parallel)
npx playwright test

# Run a specific test file
npx playwright test tests/myfirstest.spec.js

# Open the HTML report after a run
npx playwright show-report
```

---

## Cookie / MFA Test (`cookieTest.spec.js`)

To use this test you need to run it in **headed mode** so you can interact with the MFA prompt:

```bash
npx playwright test tests/cookieTest.spec.js --headed
```

When the MFA code input appears:

1. Check your email for the MFA code.
2. **Paste** the code into the Playwright console — do **not** click *Save* manually; let the test handle it.

---

## SauceDemo BDD Tests (Cucumber + Playwright)

Gherkin features live in `SauceDemo/features/`. Step definitions **and** hooks live together in `SauceDemo/sauceDemoPageObject/stepDefinitions/`, and the page object is [`LoginPage.js`](SauceDemo/sauceDemoPageObject/LoginPage.js).

### Cucumber profile

[`cucumber.js`](cucumber.js) defines a `sauce` profile:

```js
module.exports = {
  sauce: {
    paths: ['SauceDemo/features/**/*.feature'],
    require: ['SauceDemo/sauceDemoPageObject/stepDefinitions/**/*.js'],
  },
};
```

The `require` glob loads every `.js` file in `stepDefinitions/`, so **steps and hooks share the same glue** — no separate glue for hooks is needed (`Before` / `After` / `AfterStep` are registered exactly like `Given` / `When` / `Then`).

### Running scenarios

```bash
# Run everything in the SauceDemo profile
npm run test:sauce
# (same as) npx cucumber-js --profile sauce

# Check what would run without launching a browser
npx cucumber-js --profile sauce --dry-run
```

### Running by tag

Available tags in [`loginSauceDemo.feature`](SauceDemo/features/loginSauceDemo.feature): `@login`, `@negative`, `@positive`, `@parameterisation`, `@foo`.

```bash
# One tag
npx cucumber-js --profile sauce --tags "@positive"

# Tag expressions
npx cucumber-js --profile sauce --tags "@login and @negative"
npx cucumber-js --profile sauce --tags "@positive or @parameterisation"
npx cucumber-js --profile sauce --tags "@foo and not @negative"
```

Via npm scripts (defined in [`package.json`](package.json)):

```bash
npm run test:sauce
npm run test:sauce:tag -- "@positive"
```

#### Why the `--` after the script name?

`--` tells npm to stop parsing options and pass everything after it unchanged to the script. Without it npm may consume arguments that start with a dash (e.g. `--tags`, `--dry-run`) as its own options. A plain value like `"@positive"` is often appended even without `--`, but that depends on the npm version, so use `--` to be safe.

To avoid typing it, add one script per tag, e.g.:

```json
"test:positive": "cucumber-js --profile sauce --tags @positive",
"test:negative": "cucumber-js --profile sauce --tags @negative"
```

Or call `npx cucumber-js --profile sauce --tags "@positive"` directly (no npm layer, no `--` needed).

### How tags affect the hooks

[`hooksSauceDemo.js`](SauceDemo/sauceDemoPageObject/stepDefinitions/hooksSauceDemo.js):

- `Before` — no tag filter, runs for every scenario (launches Chromium, creates context and page).
- `After({ tags: "@foo" })` — only runs for scenarios tagged `@foo` (`@negative @foo` and `@positive @foo`).
- `AfterStep` — saves a screenshot to `screenshots/` when a step fails.
- Nothing closes the browser yet; add an untagged `After` calling `await this.browser.close()` if needed.

### VS Code Cucumber extension: "Undefined step" warning

If the editor reports `Undefined step: ... ([object Object])` on a step that exists, it is **not** a code problem. The extension only looks for glue in its default locations (e.g. `features/**/*.js`) and ignores the `sauce` profile in `cucumber.js`, so it never finds the files in `SauceDemo/sauceDemoPageObject/stepDefinitions/`. (`[object Object]` is a formatting bug in the extension's message.)

Fix: [`.vscode/settings.json`](.vscode/settings.json) points the extension at the right paths:

```json
{
  "cucumber.features": ["SauceDemo/features/**/*.feature"],
  "cucumber.glue": ["SauceDemo/sauceDemoPageObject/stepDefinitions/**/*.js"]
}
```

Reload the VS Code window afterwards. You can verify with `npx cucumber-js --profile sauce --dry-run`, which should report no undefined steps.

---

## Project Structure

```
.
├── Notebook/                          # Obsidian learning notes
│   ├── Setup.md                       # Key technologies & Playwright init
│   └── How to Create a Free developer edition.md
├── tests/
│   └── myfirstest.spec.js             # First test (browser & page contexts)
├── SauceDemo/
│   ├── features/
│   │   └── loginSauceDemo.feature     # Gherkin scenarios (tagged)
│   └── sauceDemoPageObject/
│       ├── LoginPage.js               # Page object
│       └── stepDefinitions/
│           ├── stepsSauceDemo.js      # Step definitions
│           └── hooksSauceDemo.js      # Before / After / AfterStep hooks
├── .vscode/settings.json              # Cucumber extension feature/glue paths
├── cucumber.js                        # Cucumber profiles (`sauce`)
├── playwright.config.js               # Playwright configuration
└── package.json
```

---

## Playwright Configuration Highlights

Defined in [`playwright.config.js`](playwright.config.js):

- **Test directory:** `./tests`
- **Test timeout:** 40 s · **Assertion timeout:** 10 s
- **Browsers:** Chromium, Firefox (parallel)
- **Reporter:** HTML (`playwright-report/`)
- **Trace:** collected on first retry

---

## Notebook

Notes are written in Markdown and maintained as an [Obsidian](https://obsidian.md/) vault inside `Notebook/`. Open that folder directly in Obsidian to navigate linked notes, view embedded images, and follow the learning path.

| Note | Description |
|---|---|
| [`Setup.md`](Notebook/Setup.md) | Key technologies and Playwright init command |
| [`How to Create a Free developer edition.md`](Notebook/How%20to%20Create%20a%20Free%20developer%20edition.md) | Step-by-step Salesforce Developer org setup |

---

## Repository

- **GitHub:** <https://github.com/MiguelGmz7/playwright-salesforce-learning>
- **Issues:** <https://github.com/MiguelGmz7/playwright-salesforce-learning/issues>
