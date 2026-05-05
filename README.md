# QA Test Automation — Playwright + TypeScript

End-to-end UI test suite built with Playwright and TypeScript using the Page Object Model.

### Technologies

- **Playwright** (`@playwright/test`): test runner + browser automation
- **TypeScript**: typed page objects and tests
- **Node.js**: runtime
- **dotenv**: local environment variable loading (via `playwright.config.ts`)

### Application under test

- **Base URL**: `https://the-internet.herokuapp.com/`
- **Covered areas (examples)**:
  - **Form Authentication** (`/login` → `/secure`)
  - **Dynamic Loading** (`/dynamic_loading/1`)
  - **Checkboxes** (`/checkboxes`)

### Requirements

- **Node.js 22+**
- **npm**
- Playwright browsers installed locally (see installation section)

### Installation

```bash
npm ci
npx playwright install --with-deps
```

### Environment variables

The login tests require valid credentials to be provided via environment variables.

- **Local runs**: add them to the root `.env` file (this repo already reads it through `dotenv` in `playwright.config.ts`).
- **CI runs**: provide them as GitHub Actions secrets and the workflow will inject them.

Required variables:

- `**VALID_USERNAME`**: valid username for `/login`
- `**VALID_PASSWORD**`: valid password for `/login`

Example `.env`:

```env
VALID_USERNAME=tomsmith
VALID_PASSWORD=SuperSecretPassword!
```

### Running the tests

Run the default project (desktop Chrome):

```bash
npm test
```

Run headed:

```bash
npm run test:headed
```

Run a single spec:

```bash
npx playwright test tests/login.spec.ts
npx playwright test tests/dynamic.loading.spec.ts
npx playwright test tests/checkboxes.spec.ts
```

### Reports

- **HTML report**: generated at `playwright-report/`
- **JSON results**: generated at `test-results.json` (configured in `playwright.config.ts`)

Open the HTML report:

```bash
npm run test:report
```

### Trace viewer

Traces are configured in `playwright.config.ts` (currently `trace: 'on-first-retry'`).

- **Where traces live**: under `test-results/` (Playwright creates a per-test folder when a trace is produced)
- **How to open a trace**:

```bash
npx playwright show-trace test-results/**/trace.zip
```

### Project structure

Key directories:

- `**pages/**`: Page Objects (POM)
  - `base.page.ts`: common navigation helper (`open(path)`)
  - `home.page.ts`: “Available Examples” links
  - `login.page.ts`: login form + `login(username, password)`
  - `successful.login.page.ts`: secure area + logout
  - `dynamic.loading.page.ts`: dynamic loading example
  - `checkboxes.page.ts`: checkbox example
- `**tests/**`: UI specs
  - `login.spec.ts`
  - `dynamic.loading.spec.ts`
  - `checkboxes.spec.ts`
- `**utils/**`:
  - `test.setup.ts`: Playwright fixtures that expose page objects (e.g. `homePage`, `loginPage`)
  - `assertions.ts`: shared assertion helpers (keeps specs clean)
  - `timeouts.enum.ts`: centralized timeouts for flaky/slow UI states
- `**entities/**`:
  - `login.data.row.entity.ts`: `LoginDataRow` used as the login data provider entity

### Design decisions & trade-offs

- **Page Object Model + fixtures**: Page objects live in `pages/` and are injected via Playwright fixtures in `utils/test.setup.ts`. This keeps specs small and consistent, but adds a bit of indirection (tests depend on fixture wiring).
- **Data-driven login coverage**: Login is parameterized via a small data provider (`LoginDataRow`) so valid + invalid scenarios share the same flow. The trade-off is slightly more abstraction vs. very explicit tests.
- **Centralized assertions**: Conditional assertions were moved into `utils/assertions.ts` to keep specs readable. The trade-off is that debugging sometimes requires jumping into the assertions helper.
- **Explicit “slow UI” timeouts**: `Dynamic Loading` uses `utils/timeouts.enum.ts` and longer `toBeHidden` timeouts to reduce flakiness. The trade-off is slower feedback when the app is down/hung, but the intent is stability for async UI behavior.
- **Secrets for credentials**: Credentials are loaded from `.env` locally and from GitHub Secrets in CI. This avoids committing sensitive values, but requires one-time secret setup in the repo.
- **Artifacts prioritized for debugging**: CI uploads the HTML report always and traces only on failures. This optimizes storage while keeping enough evidence to debug failed runs.

### GitHub Actions (CI)

Workflow file: `/.github/workflows/tests.yml`

What it does:

- Runs on **pull requests** to `main` and on **push** to `main`
- Installs dependencies and Playwright browsers
- Executes `npx playwright test --project=desktop-chrome`
- Uses **GitHub Secrets** for credentials:
  - `secrets.VALID_USERNAME`
  - `secrets.VALID_PASSWORD`

Caching:

- `**node_modules`** (keyed by `package-lock.json`)
- **Playwright browser binaries** (`~/.cache/ms-playwright`)

Artifacts:

- **Always uploaded**
  - `playwright-report-desktop-chrome` (HTML report folder)
  - `test-results-desktop-chrome` (`test-results.json`)
- **Uploaded on failure**
  - `playwright-traces-desktop-chrome` (`test-results/**/trace.zip`)

### AI tools

The only AI tool used to build and refactor this project was **Cursor Agent** (this chat).