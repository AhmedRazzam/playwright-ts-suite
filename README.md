# Sauce Demo — Playwright + TypeScript UI suite

End-to-end tests for [saucedemo.com](https://www.saucedemo.com) written in Playwright and TypeScript,
structured around the Page Object Model.

This is a second stack alongside my Selenium/Java framework
([sauce-demo-selenium-testing](https://github.com/AhmedRazzam/sauce-demo-selenium-testing)), so the
same application is covered by two toolchains and the test design can be compared directly.

## What it covers

**Login** — valid credentials, wrong password, locked-out account, empty username, empty password.
Each negative case asserts on the specific message shown to the user, not just that "an error appeared".

**Cart** — badge count increments per item, removing the last item clears the badge, and the cart
page lists the correct items with checkout available.

## Structure

```
pages/        Page Object classes - all locators live here, never in tests
tests/        Specs, written as readable steps against the page objects
playwright.config.ts   Base URL, browsers, traces and screenshots on failure
```

## Why it is built this way

- **Page Object Model.** When the UI changes, one class changes, not every test.
- **No hard waits.** Playwright's auto-waiting plus explicit `expect` assertions.
- **Deterministic selectors.** `data-test` attributes rather than brittle CSS chains or XPath. The
  config sets `testIdAttribute: 'data-test'`, since Playwright looks for `data-testid` by default.
- **Evidence on failure.** Traces, screenshots and video are captured on failure, so a red build
  comes with something to look at.
- **Parallel by default**, with retries only in CI.

## Running it

```bash
npm install
npx playwright install
npm test
```

Headed, or with the HTML report:

```bash
npm run test:headed
npm run test:report
```

## Notes

Sauce Demo is a public practice site built for this purpose, and the credentials above are its
published test accounts. No real user data is involved.
