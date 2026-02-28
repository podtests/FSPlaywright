# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Common Development Commands

- **Install dependencies**
  ```bash
  npm ci   # installs exact versions from package-lock.json (if present)
  npm install   # fall‑back if lockfile missing
  ```
- **Run the full test suite**
  ```bash
  npx playwright test
  ```
- **Run a single test file**
  ```bash
  npx playwright test tests/specs/e2e.spec.ts
  ```
- **Run a single test by its title**
  ```bash
  npx playwright test -g "Add item to cart validation"
  ```
- **Run tests in a specific browser** (overrides the default projects in `playwright.config.ts`)
  ```bash
  npx playwright test --project=chromeTest   # Chrome
  npx playwright test --project=firefox      # Firefox
  npx playwright test --project=webkit       # Safari/WebKit
  ```
- **Update Playwright binaries**
  ```bash
  npx playwright install
  ```
- **Generate HTML report** (already configured in `playwright.config.ts`)
  After a run, open `playwright-report/index.html`.

## High‑Level Architecture

- **Test runner**: Playwright Test (configured in `playwright.config.ts`). Uses a single test directory `./tests/specs`.
- **Page Object Model (POM)**: All page objects live under `tests/pom/`. Each page class encapsulates locators and actions and returns the next page object to enable fluid chaining, e.g., `LoginPom → HomePOM → ProductPOM → CartPOM → CheckoutPOM → SuccessPOM`.
- **Data Layer**: Typed data structures are defined in `tests/dataControllerLayer/` (`*DataLayer.ts`). They represent the shape of JSON test data.
- **DAO (Data Access Object) Layer**: Input and output DAOs live in `tests/dao/inputDao/` and `tests/dao/outputDao/`. They convert between the raw data layer objects and the POM‑level actions.
- **Utility Layer**: Helper functions such as `readJSonDataForTestCase` are in `tests/utils/`.
- **Verification Layer**: Assertions are grouped in `tests/verificationLayer/` (e.g., `successPageAssertions.ts`).
- **Global Setup/Teardown**: `globalsetup.ts` and `globalteardown.ts` are invoked before and after the entire test run via `playwright.config.ts`.
- **Configuration**: `playwright.config.ts` defines test timeout, base URL (`https://demo.evershop.io/`), reporters, and browser projects.

## Adding a New Page (e.g., a Discount page)
1. **Create a new POM** under `tests/pom/` (e.g., `discountPom.ts`). Follow existing patterns: inject `Page` in the constructor, define `Locator`s, and expose async methods that perform actions and return the next page object.
2. **Add any required Data Layer and DAO** if the page consumes structured input.
3. **Update test specs** to import and use the new POM, chaining it after the previous step (e.g., `await productPOM.clickDiscountLink();`).
4. **Optionally add verification helpers** in `tests/verificationLayer/` for the discount page.
5. Run the test suite to ensure the new page integrates cleanly.

## Project Structure Overview (selected folders)
```
FSPlaywright/
├─ tests/
│  ├─ specs/          # Playwright spec files
│  ├─ pom/            # Page Object Model classes
│  ├─ dao/
│  │   ├─ inputDao/   # Input DAOs
│  │   └─ outputDao/  # Output DAOs
│  ├─ dataControllerLayer/  # Typed data layer objects
│  ├─ utils/          # Helper utilities (e.g., JSON loader)
│  └─ verificationLayer/   # Assertion helpers
├─ playwright.config.ts   # Test runner configuration
├─ globalsetup.ts / globalteardown.ts
└─ package.json
```

## Verification Checklist
- [ ] Run `npm install` to ensure all dev dependencies are present.
- [ ] Execute `npx playwright test` and confirm the existing suite passes.
- [ ] After adding a new page, add a test that uses the new POM and verify it runs.
- [ ] Open the generated HTML report (`playwright-report/index.html`) to confirm test results.

*Generated with [Claude Code](https://claude.com/claude-code)*