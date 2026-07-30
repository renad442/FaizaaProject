# HSMSB CRM & Credit Monitoring Portal — Rewrite Plan

Migration from the single-file `legacy/index.html` (Alpine.js + Tailwind CDN + Chart.js,
hardcoded/localStorage data) to a real Vue 3 app backed by the AutoCount Accounting REST API.

## 1. Current state (legacy app) — findings

- Single file, no build step, no tests, no types.
- `customers` data is hardcoded and persisted to `localStorage["apex_customers"]` — no real API calls.
- No auth: "Sign Out" just shows a toast; no login screen, token, or route protection.
- All logic lives in one ~400-line `portalApp()` Alpine component — no separation of concerns.
- "Current date" is hardcoded (`new Date("2026-06-17")`) in three places — a demo shortcut.
- No input validation beyond HTML `required`; numeric fields coerced with `Number()` (silently `NaN`).
- No loading/error states (nothing to fail yet — no network calls exist).
- Fixed 16:9 "device frame" layout — fine for a mockup, wrong for a real responsive app.
- Repeated inline SVGs (15+ copies) instead of a shared icon component.

## 2. Target stack

Vue 3 (`<script setup>` + TypeScript) + Vite + Pinia + Vue Router + Axios + Zod (validation) +
Vitest + Vue Test Utils (unit/component tests) + Playwright (e2e, later) + MSW (API mocking in
tests) + ESLint + Prettier + Husky/lint-staged.

## 3. Confirmed API contract (AutoCount Accounting Web API)

Base URL: `http://1.9.147.135:8015` (⚠️ plain HTTP — push for TLS before this carries real
customer/financial data and JWTs in production).

This is **not** a conventional REST CRUD API — it's AutoCount's query-style API: most reads are
`POST` with a JSON filter body (`AccNo`, `RecordCount`, date ranges), not `GET` with query params.

### `POST /api/v3/Login`

Request: `{ "UserID": "...", "Password": "..." }`
Response includes `JWTToken` (bearer token to use on subsequent calls), plus company/session
metadata (`CompanyName`, `DatabaseName`, `IsApproved`, etc.).

### `POST /api/Debtor/GetDebtor`

Filter body: `{ "AccNo": ["300-00034"] }` (also supports `RecordCount`, `DateFrom`/`DateTo`,
`CreatedTimeFrom`/`To`, `LastModifiedFrom`/`To`).

Response is an array; each record repeats most fields at the top level **and** nests a fuller
record inside `Data: [...]` (with `LastModified`, `Guid`, `AutoKey` only present there) — parse
`Data[0]` when present, fall back to the top-level object.

Raw field → domain `Customer`:

| AutoCount field                    | →                                          | `Customer` field                           |
| ---------------------------------- | ------------------------------------------ | ------------------------------------------ |
| `AccNo`                            |                                            | `id`                                       |
| `AutoKey`                          |                                            | `autoKey` (needed for Update/Delete calls) |
| `CompanyName`                      |                                            | `name`                                     |
| `Phone1`                           | normalize (strip leading `0`, prefix `60`) | `phone`                                    |
| `CreditLimit`, `OverdueLimit`      |                                            | as-is                                      |
| `Outstanding`                      |                                            | `currentBalance`                           |
| `IsActive` (`"T"`/`"F"`)           | → boolean                                  | `isActive`                                 |
| `LastModified`, `CreatedTimeStamp` | → `Date`                                   |                                            |

**Phone format gotcha**: real data is local format (`"0139550353"`), not the demo's
`"60123456789"` — the WhatsApp link builder needs a `normalizePhoneForWhatsApp()` util (strip
non-digits, drop leading `0`, prepend `60`) or `wa.me` links will be broken.

### `POST /api/Debtor` (create), `POST /api/Debtor/UpdateDebtor`, `POST /api/Debtor/DeleteDebtor`

HTTP verb assumed POST for all three (matches `GetDebtor`'s pattern) — **not yet confirmed**.

⚠️ **`DeleteDebtor` hits a live accounting database.** Recommendation: don't wire hard delete into
the UI by default — use `UpdateDebtor` with `IsActive: "F"` ("deactivate") instead. Revisit only
if the user explicitly wants hard delete exposed.

Also unconfirmed: whether `AccNo` is caller-supplied on create or system-generated.

### `POST /api/Invoice/GetInvoice`

Returns invoice headers (plus line-item detail in `IVDTL[]`, which the CRM doesn't need). Sample
header fields:

| AutoCount field             | →           | `Order` field                  |
| --------------------------- | ----------- | ------------------------------ |
| `DocNo`                     |             | `id`                           |
| `DocDate`                   | → `Date`    | `date`                         |
| `FinalTotal` / `NetTotal`   |             | `amount`                       |
| `Outstanding` (per-invoice) |             | `outstanding` — drives aging   |
| `Cancelled`, `DocStatus`    | filter only | exclude if `Cancelled === "T"` |
| `DebtorCode`                | join key    | matches `Debtor.AccNo`         |

**No `DueDate` field exists on invoices** — only `DocDate`. The legacy app's literal "due date
badge" doesn't map onto real data.

**Aging computation (derived, not stored)**: for each customer,
`unpaid = invoices.filter(i => i.outstanding > 0 && !cancelled)`;
`creditAgingDays = unpaid.length ? max(daysSince(i.date)) : 0` (age of the oldest unpaid invoice).

**Fetch strategy**: don't call `GetInvoice` once per customer (N+1). Call it once in bulk
(date-windowed, e.g. last 12 months) and group client-side by `DebtorCode` in `customersStore` —
merging debtors + invoices is a store-level orchestration step, not a per-component fetch.

### Still open (not blocking, confirm before/while building)

- Exact HTTP verb for `UpdateDebtor` / create / `DeleteDebtor`.
- Whether `AccNo` is caller-supplied or server-generated on create.
- Meaning of `DocStatus` enum values (only seen `"V"` so far, alongside `Cancelled: "T"`).
- Whether credit-term days are available anywhere (to compute a real due date instead of the
  aging-days proxy).

## 4. Phased implementation plan

### Phase 0 — Project scaffolding ✅ DONE

- [x] `git init`, legacy demo preserved at `legacy/index.html`
- [x] Vue 3 + Vite + TS scaffolded, `package.json` → `hsmsb-portal`
- [x] Tailwind CSS v4 via PostCSS (Inter font, ported scrollbar styles)
- [x] `.env.development` with `VITE_API_BASE_URL`, typed via `vite-env.d.ts`
- [x] ESLint (flat config) + Prettier + Vitest + Vue Test Utils + MSW, `@` → `src/` alias
- [x] Husky pre-commit → `lint-staged` (verified working)
- [x] Folder structure (`api/ stores/ components/ views/ composables/ types/ utils/ router/ tests/`)
- [x] Pinia + Vue Router wired into `main.ts` / `App.vue`, dev server verified booting

### Phase 1 — Componentize the legacy UI (mock data still) ✅ DONE

- [x] `AppSidebar`, `AppHeader`, `StatCard`, `PerformanceChart`, `RemindersQueue`,
      `CustomerTable`, `CreditAgingTable`, `CustomerDrawer`, `AddCustomerModal`, `AppToast`
- [x] `@lucide/vue` (maintained fork of the now-deprecated `lucide-vue-next`) instead of
      15+ inline `<svg>` copies
- [x] `PerformanceChart.vue` wraps Chart.js lifecycle reactively (`onMounted`/`onUnmounted`)
- [x] Real `vue-router` routes (`/`, `/customers`, `/credit`, `/settings`) replace the
      Alpine `activeTab` string switch; `AppLayout.vue` hosts the sidebar/header/`RouterView`
      shell plus the shared `CustomerDrawer`/`AppToast` overlays
- [x] Dropped the legacy's fixed 16:9 "device frame" for a real responsive `h-screen` layout
- [x] Shared mock state lives in module-singleton composables (`useCustomers`, `useToast`,
      `useCustomerDrawer`) rather than Pinia — deliberately staged before Phase 3
- [x] Verified in-browser via Chrome automation: all 4 routes render, drawer opens/closes,
      add-customer flow updates the sidebar count + fires a toast, reset-demo-data works,
      no console errors

### Phase 2 — API layer

- [ ] `api/http.ts`: Axios instance, JWT bearer interceptor, 401 → logout, typed `ApiError`
- [ ] `api/auth.ts`, `api/customers.ts`, `api/invoices.ts` per the contract above
- [ ] Central error normalization

### Phase 3 — State management (Pinia)

- [ ] `authStore`: token, user, login/logout, `isAuthenticated`
- [ ] `customersStore`: fetch + merge debtors/invoices, `stats`/`filteredCustomers` getters
      (direct port of the legacy `get stats()`/`get filteredCustomers()` logic)
- [ ] `uiStore`: toast, drawer/modal state
- [ ] Remove `localStorage["apex_customers"]` — API becomes source of truth

### Phase 4 — Types & domain mapping

- [ ] `Customer`, `Order`, raw→domain mappers (tables above)
- [ ] Replace hardcoded "system date" with real `new Date()`
- [ ] Pagination/search-debounce once real data volume is known

### Phase 5 — Loading & error states

- [ ] `useAsyncState` composable (loading/error per store action)
- [ ] Skeleton/spinner + retry banner per view; distinguish "not loaded" vs "loaded, zero results"
- [ ] Global 401 → login redirect, 5xx → toast + retry

### Phase 6 — Validation

- [ ] Zod schemas for Add/Edit Customer form (phone format, credit limit ≥ 0, etc.)
- [ ] Surface server-side field errors on the form
- [ ] Sanitize WhatsApp template variables before interpolation

### Phase 7 — Security

- [ ] Push for HTTPS on the API host before production use
- [ ] Token storage: prefer httpOnly cookie if backend supports it; else in-memory/sessionStorage
      (not `localStorage`)
- [ ] Real `LoginView` + `router.beforeEach` auth guards
- [ ] No `v-html` on API-derived strings
- [ ] Dependency audit cadence (note: `@vue/test-utils`'s transitive `js-beautify`→`brace-expansion`
      DoS is dev-only/unreachable — deliberately not force-downgraded; recheck periodically)
- [ ] PDPA consideration: don't log full customer PII records to console/error trackers

### Phase 8 — Testing

- [ ] Unit tests: store logic, date/aging math, `formatRM`, WhatsApp URL builder
- [ ] Component tests: `CustomerTable`, `AddCustomerModal` validation, `Toast`
- [ ] MSW mocks for `/Login`, `/GetDebtor`, `/GetInvoice`
- [ ] Playwright e2e: login → dashboard → search → drawer → add customer

### Phase 9 — CI polish

- [ ] CI pipeline: lint → typecheck → test → build on every PR
- [ ] Per-environment `.env` files (never hardcode API URL as a literal elsewhere)

### Phase 10 — Cutover

- [ ] Feature-parity check against `legacy/index.html`
- [ ] Swap over, then delete `legacy/`

## 5. Progress log

- **2026-07-30**: Phase 0 complete (6 commits). Dev server verified booting with Tailwind, Pinia,
  and Vue Router all wired. Next: Phase 1 (componentize UI with mock data, before wiring the real
  API in Phase 2).
- **2026-07-31**: Phase 1 complete. Legacy Alpine `portalApp()` split into 10 components + 3
  composables + a real router (4 routes replacing the tab-switch). Verified live in Chrome:
  dashboard/customers/credit/settings all render, drawer + add-customer + reset-demo-data flows
  work, no console errors. `lint`/`typecheck`/`format` all clean. Next: Phase 2 (API layer against
  the AutoCount contract in §3).
