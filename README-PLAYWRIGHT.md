# EAEmployee Playwright Test Framework

This is a TypeScript Playwright Test framework for the EAEmployee ASP.NET Core MVC application. It uses Page Object Model classes under `src/pages`, shared fixtures under `src/fixtures`, and requirement-oriented specs under `tests`.

## Requirements

- Node.js 22+ and npm
- Playwright browsers (`npx playwright install chromium`)
- The application running at `BASE_URL` (default `http://127.0.0.1:5114`)
- .NET 8 SDK for the application itself

## Setup and execution

```powershell
npm install
npx playwright install chromium
Copy-Item .env.example .env
npm test
npm run report
```

Set `START_APP=true` when the .NET 8 SDK is installed and Playwright should launch the app automatically. Leave it `false` when the app is already running.

Set `API_KEY` in `.env` to enable the protected API contract tests. Without it, those tests are explicitly skipped rather than counted as passes. The default seeded admin credentials are `admin` / `password`; override them with `ADMIN_USERNAME` and `ADMIN_PASSWORD`.

## Test coverage

- `smoke.spec.ts`: public navigation, invalid login, administrator login/logout.
- `employee-crud.spec.ts`: create, onboarding checkboxes, duplicate-email behavior, edit, and confirmed delete with cleanup.
- `employee-features.spec.ts`: combined filters, dashboard KPIs/distributions, contribution links, and available exports.
- `api.spec.ts`: API-key enforcement, pagination envelope, normalization, and not-found behavior.

## Reports and artifacts

- HTML report: `playwright-report/index.html`
- JUnit XML: `test-results/results.xml`
- Failure traces/screenshots/videos: `test-results/`

## Current repository execution blocker

The repository application could not be started in the current environment because only .NET SDK 5.0.201 is installed while `EAEmployee.Net8.csproj` targets `net8.0` (`NETSDK1045`). Once .NET 8 is installed, start the app with `dotnet run --no-launch-profile --urls http://127.0.0.1:5114` and run the commands above.
