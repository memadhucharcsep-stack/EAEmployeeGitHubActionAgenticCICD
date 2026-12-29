# Playwright execution summary

**Run date:** 2026-12-28 (Asia/Calcutta)  
**Command:** `npx playwright test`  
**Browser:** Chromium  
**Base URL:** `http://127.0.0.1:5114`  
**Application status:** unavailable; the app could not start because the installed SDK is .NET 5.0.201 and the project targets .NET 8.0 (`NETSDK1045`).

## Result

| Status | Count | Notes |
| --- | ---: | --- |
| Failed | 8 | Browser/API setup requests received `net::ERR_CONNECTION_REFUSED`. |
| Skipped | 7 | 4 API tests require `API_KEY`; 3 serial CRUD tests were not reached after setup failed. |
| Passed | 0 | No application assertions could execute while the app was offline. |
| Total | 15 | Full discovered suite. |

## Generated artifacts

- HTML report: `playwright-report/index.html`
- JUnit report: `test-results/results.xml`
- Failure evidence: screenshots, videos, traces, and error contexts under `test-results/`

After installing .NET 8, start the application or set `START_APP=true`, configure `API_KEY`, and rerun `npm test`.
