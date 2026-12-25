# UI starter

The panel's dashboard UI on its own: the app shell, the design tokens, the component
kit and a few example pages, with no backend. It's plain Vue 3, Vite, Tailwind 4 and
vue-router, so you can put any API behind it.

```sh
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check, then build to dist/
```

## What's in it

| Path | What it is |
| --- | --- |
| `src/layouts/AppShell.vue` | The app frame: sidebar (collapsible, a drawer on phones), header with breadcrumbs, command palette (Cmd+K or Ctrl+K). |
| `src/layouts/AuthLayout.vue` | The sign-in frame: form on the left, an animated band and a preview on the right. |
| `src/nav.ts` | The sidebar's items and the app's name. Start here. |
| `src/components/ui/` | The base kit: shadcn-vue components on reka-ui (button, dialog, select, dropdown, sheet, tooltip, input, OTP and more). |
| `src/components/dash/` | The dashboard's own look: `DashButton`, `DashTable`/`DashTh`/`DashTr`/`DashTd`, `DashTabs`, `DashTray`, `DashCard`, `FilterPills`, `SearchWell`, `ToolbarButton`, `StatusBadge`, `TablePagination`, `GaugeDial`, `UsageMeter`, `StatGrid`, `BarChart`, `SettingsSection`, `EmptyArt` and more. |
| `src/components/icons/` | 65 filled icons: `<FilledIcon name="..." />`. Lucide (`@lucide/vue`) is there too. |
| `src/styles/app.css` | The design tokens (light and dark) and the styles the components use. |
| `src/pages/` | Examples: home dashboard, a table with search, filters, sort, selection and pages, a detail page with tabs, settings, activity, every component on one page, sign-in, sign-up, password reset, not found. |
| `src/data.ts` | Sample data. Replace it with calls to your API. |

## How a page works

A page sets its breadcrumb and header buttons with `DashHeader`, then lays out its content:

```vue
<DashHeader :crumbs="[{ label: 'Items', href: '/items' }, { label: item.name }]">
    <template #actions>
        <DashButton variant="primary" icon="plus" label="New item" />
    </template>
</DashHeader>

<DashTray icon="table-fill" title="Summary">
    ...
</DashTray>
```

Add the page to `src/router.ts` and, if it belongs in the sidebar, to `src/nav.ts`.

## Restyling it

Colours, edges and shadows are CSS variables in `src/styles/app.css`, once for light
(`:root`) and once for dark (`.dark`). Change them there and every component follows.
Tailwind gets them as classes:

- Text: `text-fg-primary`, `fg-secondary`, `fg-tertiary`, `fg-muted`, `fg-faint`
- Surfaces: `bg-surface-main`, `surface-sidebar`, `surface-raised`, `surface-hover`, `surface-tray`, `surface-well`, `surface-control`
- Edges: `border-edge`, `edge-row`, `edge-control`, `edge-field`, `edge-tabs`, `edge-strong`
- Status: `bg-status-live`, `status-pending`, `status-down`, `status-deploying`, `status-stopped`
- Brand blue: `--dash-blue` and the `--dash-blue-*` gradient stops (primary buttons, checkboxes)

Fonts are Instrument Sans (body), Geist (UI) and Geist Mono, served from
`src/assets/fonts` (all under the SIL Open Font License). Swap the logo in
`src/layouts/AppMark.vue`.

Light, dark or system is picked from the account menu (bottom of the sidebar) and
remembered on the browser (`src/composables/useAppearance.ts`).

## Copy and translations

Every string goes through `$t()` in templates or `trans()` in scripts
(`src/lib/i18n.ts`). Today that returns the English text. Call `addMessages()` with a
dictionary, or swap in vue-i18n, when you need other languages.

## Licence

This code comes from the ServerOS panel, which is under the
[GNU AGPL v3](LICENSE), and so is this starter. In short: you can use and change it,
including in a commercial product, but if people use your app over a network you must
offer them its full source code under the AGPL. If you need to keep your app closed,
ask ServerOS about a commercial licence (see `.github/LICENSING.md` in the panel's
repo; it's free for companies under $500,000 a year).

The ServerOS name and logo aren't part of the licence and aren't in this starter.
Third-party pieces keep their own licences: reka-ui, Tailwind, Lucide and the shadcn-vue
patterns are MIT or ISC, and the fonts are under the SIL Open Font License.
