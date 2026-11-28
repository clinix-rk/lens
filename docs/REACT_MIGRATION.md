# Clinix Lens — Angular → React Migration Plan

> Status: **Approved** — Phase 0 scaffolding in progress.  
> Goal: Same functionality and UI (Clinix / Noguchi Gold design), rebuilt as a React SPA.  
> Angular app at `Clinix-Angular-lens` stays intact for the full migration.

---

## 1. Current Angular inventory

| Area | Status | Notes |
|------|--------|--------|
| **Patients** list + search + pagination + add dialog | Complete | Debounced search, page sizes 10/25/50/100 |
| **Patient detail** + PDF upload/view/delete | Complete | Tabs: Complains, Suggestions, Treatments, Prescriptions, Payments |
| **Patient info** edit dialog | Complete | Multi-select allergies/conditions, date of birth |
| **Doctors** list + detail + dialog CRUD | Complete | |
| **Complains / Suggestions / Treatments / Prescriptions / Payments** | Complete | Record dialogs; hierarchical picker; PDF print for Rx & receipts |
| **Finances** | Complete | Filters (date range, doctor, payment method), Form 25 PDFs |
| **Appointments** | Stub | Placeholder UI only |
| **Users** | Stub | Route exists; empty shell |
| **Search** | Mock | Static demo results; not in sidebar |
| **Auth** | Placeholder | Interceptor stub; no login UI |
| **API** | Complete | `ApiClientService` + OpenAPI-aligned types (`docs/openapi.json`) |
| **Design** | Complete | Material 3 + Tailwind 4; Montserrat/Inter; light/dark tokens |

**Routes today:** `/` → `/patients`, `/patients/:id`, `/doctors`, `/doctors/:id`, `/appointments`, `/finances`, `/users`, `/search`

**Backend:** `proxy.conf.json` → `http://localhost:8080` under `/api` (`apiBaseUrl: /api/v1`).

---

## 2. Recommended React stack

| Concern | Choice | Why |
|---------|--------|-----|
| App shell | **Vite + React 19 + TypeScript** | Matches current SPA; no SSR need |
| Routing | **TanStack Router** | Type-safe routes; lazy routes like Angular |
| Server state | **TanStack Query** | Lists, detail, mutations, cache invalidation |
| Tables | **TanStack Table** | Patients/doctors/finances/record lists |
| Forms | **TanStack Form + Zod** (or RHF + Zod if preferred) | Complex dialogs (patient, Rx medicines) |
| UI kit | **shadcn/ui** (Radix) | Dialog, Tabs, Select, Combobox, DatePicker, Toast, etc. |
| Styling | **Tailwind CSS v4** | Already used in Angular; map design tokens 1:1 |
| Icons | **Material Symbols Outlined** (CDN/font) or Lucide | Keep Material icon names for visual parity |
| Dates | **date-fns** + `en-IN` / `en-GB` locale | Replace Moment + Material date adapter |
| HTTP | **fetch** wrapper (or ky/axios) | Auth header hook + unified API error logging |
| PDF | `<iframe>` / blob URL in Dialog | Same as current PDF viewer dialog |
| Tests | **Vitest + Testing Library** | Align with current Vitest usage |
| Package manager | **npm** (same as Angular) | |

**Not recommended for v1:** Next.js (SSR unused), Redux (Query covers server state).

---

## 3. Repo layout (approved)

| Item | Decision |
|------|----------|
| React app path | `/mnt/personal/Projects/Clinix/lens/` |
| Angular app | Remains intact at `Clinix-Angular-lens` |
| Forms | React Hook Form + Zod (shadcn guide) |
| Icons | Lucide (meaningful names) |
| Stubs | Appointments / Users / Search kept as stubs |
| API types | User will provide; do not generate yet |
| Theme | Keep existing shadcn taupe theme in `lens` (do not force Noguchi remap) |

```text
/mnt/personal/Projects/Clinix/lens/   # React Vite app
  src/
    app/                 # providers, router, layout
    features/            # same feature boundaries as Angular
    shared/              # ui wrappers, hooks, utils
    lib/                 # api client, query keys, env
    styles/              # Tailwind + Clinix tokens
    components/ui/       # shadcn primitives
```

Angular reference (read-only for parity): `/mnt/personal/Projects/Clinix-Angular-lens/`

---

## 4. Folder / feature mapping

| Angular | React |
|---------|--------|
| `core/api/api.types.ts` | `lib/api/types.ts` (prefer generate from `docs/openapi.json`) |
| `core/api/api-client.service.ts` | `lib/api/client.ts` + `lib/api/routes.ts` |
| `core/api/api-url-builder.ts` | `lib/api/url-builder.ts` |
| `core/interceptors/*` | `lib/api/fetch.ts` (auth header + error normalize) |
| `core/components/sidebar` | `app/layout/sidebar.tsx` |
| `core/services/pdf.service` | `shared/hooks/use-pdf-viewer.ts` + dialog |
| `core/services/confirmation.service` | AlertDialog / confirm helper |
| `features/*` | `features/*` (same names) |
| `shared/components/multi-select-with-add` | `shared/components/multi-select-with-add.tsx` |
| `shared/components/hierarchical-type-picker` | `shared/components/hierarchical-type-picker.tsx` |
| `environments/*` | `import.meta.env.VITE_API_BASE_URL` |

Preserve **feature-wise architecture** from `docs/CLAUDE.md`.

---

## 5. Angular Material → shadcn / Tailwind map

| Material | shadcn / approach |
|----------|-------------------|
| `mat-dialog` | `Dialog` |
| `mat-form-field` + `mat-input` | `Input` + `Label` + `Field` pattern |
| `mat-select` | `Select` |
| `mat-autocomplete` | `Combobox` (Command + Popover) |
| `mat-datepicker` | `Calendar` + Popover (react-day-picker) |
| `mat-tabs` | `Tabs` |
| `mat-button` / icon button | `Button` (+ `size="icon"`) |
| `mat-icon` | Material Symbols / Lucide |
| `mat-tooltip` | `Tooltip` |
| `mat-progress-spinner` | `Spinner` / Loader2 |
| `mat-chips` | `Badge` / custom chip |
| Confirmation dialog | `AlertDialog` |
| Snackbars (if any) | `sonner` / `Toast` |
| Cards / list rows | Tailwind + existing Clinix card styles (not heavy card chrome) |

**Design tokens:** port `docs/DESIGN.md` and `src/styles.scss` CSS variables into Tailwind `@theme` / CSS variables (`--clinix-*`), including light/dark and glassmorphism sidebar tokens. Keep Montserrat + Inter.

---

## 6. Data layer pattern

```text
UI → TanStack Query hooks → api client → /api/v1 → Spring (8080)
```

- **Query keys:** hierarchical, e.g. `['patients', { page, q }]`, `['patients', id]`, `['patients', id, 'prescriptions']`.
- **Mutations:** invalidate related keys after create/update/delete.
- **Pagination:** mirror Angular (`pageNo` / `pageSize` / `totalElements`).
- **Blob endpoints:** Rx PDF, receipt PDF, patient PDF, Form 25 — keep as blob + object URL.
- **Types:** start by copying `api.types.ts`; later optionally `openapi-typescript` from `docs/openapi.json`.

---

## 7. Migration phases

### Phase 0 — Foundation (no product features)
1. Scaffold Vite React TS app under `apps/web`.
2. Tailwind v4 + shadcn init; theme tokens from DESIGN.md.
3. TanStack Router + Query providers; Vite proxy `/api` → `8080`.
4. Port `ApiRoute` / URL builder + typed client methods.
5. App shell: collapsible sidebar, brand “Clinix” / “Cx”, outlet.
6. Vitest smoke setup.

**Exit:** blank layout navigates; API client can hit health/list endpoint.

### Phase 1 — Patients core
1. Patients list (search debounce, pagination, navigate to detail).
2. Add patient dialog.
3. Patient detail shell + info dialog + PDF upload/view/delete.

**Exit:** parity with Angular patients flows.

### Phase 2 — Patient clinical tabs
1. Complains (+ hierarchical type picker + record dialog).
2. Suggestions, Treatments (same list/dialog pattern).
3. Prescriptions (medicine rows, add-medicine, print-details, PDF).
4. Payments (receipt PDF).

**Exit:** full patient record parity.

### Phase 3 — Doctors + Finances
1. Doctors list/detail/CRUD dialogs.
2. Finances filters + table + Form 25 / summary PDF.

**Exit:** sidebar destinations used in production are complete.

### Phase 4 — Shared polish + stubs
1. Confirmation + PDF viewer shared components.
2. Multi-select-with-add.
3. Appointments / Users / Search stubs (same as Angular today).
4. Dark theme toggle if present / parity with tokens.
5. Locale formatting (`en-IN` currency/dates).

### Phase 5 — Cutover
1. Feature parity checklist (below) signed off.
2. Point deploy/docs to React; remove or archive Angular.
3. Update `docs/CLAUDE.md` / rules for React conventions.

---

## 8. Feature parity checklist

- [ ] Sidebar collapse + routes + gold active indicator
- [ ] Patients search / pagination / add
- [ ] Patient detail tabs + edit info
- [ ] Patient PDF upload / view / delete
- [ ] Complains CRUD + category tree picker
- [ ] Suggestions CRUD
- [ ] Treatments CRUD + categories
- [ ] Prescriptions CRUD + medicines + print PDF flow
- [ ] Payments CRUD + receipt PDF
- [ ] Doctors CRUD + detail
- [ ] Finances filter + list + Form 25 PDFs
- [ ] Confirm delete dialogs
- [ ] Light/dark visual tokens
- [ ] Appointments / Users / Search stub parity
- [ ] Proxy to same API

---

## 9. Approved decisions

1. **Location:** `/mnt/personal/Projects/Clinix/lens/`
2. **Forms:** React Hook Form + Zod
3. **Icons:** Lucide (meaningful)
4. **Stubs:** migrate Appointments / Users / Search as stubs
5. **Auth:** no-op for now (match Angular)
6. **API types:** wait for user-provided types; do not generate in Phase 0
7. **Angular:** keep intact after migration
8. **Theme:** preserve existing shadcn color scheme in the React app

---

## 10. Out of scope (unless requested)

- Changing backend contracts
- New features beyond Angular parity
- Mobile-native apps
- Full auth/login productization
- Pixel-perfect Material motion; visual/UX parity is the bar, not identical DOM

---

## 11. Success criteria

- Same routes and user workflows against the same API.
- Clinix design tokens, typography, and layout feel unchanged.
- Lists/dialogs/PDFs behave as today.
- Angular can be removed without functional regression.
