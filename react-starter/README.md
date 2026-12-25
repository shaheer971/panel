# React UI starter

The panel's dashboard UI in React: the app shell, the design tokens, the component kit
and the example pages, with no backend. It's TypeScript and Tailwind 4, ported from the
Vue starter (`../ui-starter`) and checked against it screen by screen.

There are two ways to run it, sharing one component package:

| Folder | What it is |
| --- | --- |
| `packages/ui` | The design system: components, layouts, pages, tokens, fonts, icons. No router, no framework. |
| `apps/next` | A Next.js 16 app (App Router) that uses it. |
| `apps/tanstack` | A Vite app with TanStack Router that uses it. |

```sh
npm install
npm run dev:next       # http://localhost:3000
npm run dev:tanstack   # http://localhost:5173
npm run build          # build both apps
npm run types:check    # type-check the package and both apps
```

Keep the app you want and delete the other. To use only the package in your own app,
copy `packages/ui` in (or publish it), then follow "Using the package" below.

## What's in the package

| Path | What it is |
| --- | --- |
| `src/layouts/AppShell.tsx` | The app frame: sidebar (collapsible, a drawer on phones), header with breadcrumbs, command palette (Cmd+K or Ctrl+K). |
| `src/layouts/AuthLayout.tsx` | The sign-in frame: form on the left, an animated band and a preview on the right. |
| `src/nav.ts` | The sidebar's items and the app's name. Start here. |
| `src/components/ui/` | The base kit: shadcn/ui components on Radix (button, dialog, select, dropdown, sheet, tooltip, input, OTP and more). |
| `src/components/dash/` | The dashboard's own look: `DashButton`, `DashTable`/`DashTh`/`DashTr`/`DashTd`, `DashTabs`, `DashTray`, `DashCard`, `FilterPills`, `SearchWell`, `ToolbarButton`, `StatusBadge`, `TablePagination`, `GaugeDial`, `UsageMeter`, `StatGrid`, `BarChart`, `SettingsSection`, `EmptyArt` and more. |
| `src/components/icons/` | 65 filled icons: `<FilledIcon name="..." />`. `lucide-react` is there too. |
| `src/styles/` | `index.css` is the one import: fonts, design tokens (light and dark) and the styles the components use. |
| `src/pages/` | Examples: home dashboard, a table with search, filters, sort, selection and pages, a detail page with tabs, settings, activity, every component on one page, sign-in, sign-up, password reset, not found. |
| `src/hooks/` | `useAppearance` (light, dark, system), `useCommandPalette`, `usePagination`, `useMediaQuery` and the rest. |
| `src/data.ts` | Sample data. Replace it with calls to your API. |

The package ships TypeScript source. It has four entry points:

```ts
import { DashButton, DashTable, FilledIcon, toast } from '@starter/ui'; // components, hooks, helpers
import { AppShell, AppRoot, AuthLayout } from '@starter/ui/layouts';
import { HomePage, ItemsPage } from '@starter/ui/pages';
import { themeScript } from '@starter/ui/theme'; // plain string, safe in a server component
```

and one stylesheet, which brings in Tailwind:

```css
@import '@starter/ui/styles.css';
```

## Using the package

**1. Give it your router.** The package never imports a router. It asks for a link
component, the current path and a navigate function through `NavigationProvider`.
Both apps show how, in `apps/next/app/providers.tsx` and `apps/tanstack/src/router.tsx`:

```tsx
const navigation: Navigation = {
    Link: ({ href, ...props }) => <NextLink href={href} {...props} />,
    usePathname: () => usePathname() ?? '/',
    useNavigate, // returns (href) => router.push(href)
};

<NavigationProvider value={navigation}>
    <AppRoot>{children}</AppRoot>
</NavigationProvider>
```

`AppRoot` adds the toasts. Put it once, at the root.

**2. Set the theme before the page paints**, so dark mode doesn't flash: `themeScript`
in the `<head>` (Next.js: `next/script` with `strategy="beforeInteractive"`; Vite: inline
in `index.html`).

**3. Wrap signed-in pages in `AppShell`** (a layout route in either router) and sign-in
pages in nothing; they bring `AuthLayout` themselves.

**4. Next.js only:** add `transpilePackages: ['@starter/ui']` to `next.config.ts`.
Interactive files are marked `'use client'`, so pages can still be server components
that render them.

## How a page works

A page sets its breadcrumb and header buttons with `DashHeader`, then lays out its content:

```tsx
<DashHeader
    crumbs={[{ label: 'Items', href: '/items' }, { label: item.name }]}
    actions={<DashButton variant="primary" icon={Plus} label="New item" />}
/>

<DashTray icon="table-fill" title="Summary">
    ...
</DashTray>
```

Add the page to your router and, if it belongs in the sidebar, to `src/nav.ts`.

Where the Vue kit used `v-model`, the React kit takes a value and a setter:
`<DashSwitch checked={on} onCheckedChange={setOn} />`, `<SearchWell value={q} onValueChange={setQ} />`,
`<FilterPills value={v} onValueChange={setV} options={...} />`. Vue slots became props
(`actions`, `meta`, `footer`, `lead`, `trail`).

## Restyling it

Colours, edges and shadows are CSS variables in `packages/ui/src/styles/app.css`, once
for light (`:root`) and once for dark (`.dark`). Change them there and every component
follows. Tailwind gets them as classes:

- Text: `text-fg-primary`, `fg-secondary`, `fg-tertiary`, `fg-muted`, `fg-faint`
- Surfaces: `bg-surface-main`, `surface-sidebar`, `surface-raised`, `surface-hover`, `surface-tray`, `surface-well`, `surface-control`
- Edges: `border-edge`, `edge-row`, `edge-control`, `edge-field`, `edge-tabs`, `edge-strong`
- Status: `bg-status-live`, `status-pending`, `status-down`, `status-deploying`, `status-stopped`
- Brand blue: `--dash-blue` and the `--dash-blue-*` gradient stops (primary buttons, checkboxes)

Fonts are Instrument Sans (body), Geist (UI) and Geist Mono, served from
`src/assets/fonts` (all under the SIL Open Font License). Swap the logo in
`src/layouts/AppMark.tsx`.

The icons come from the SVG files in `src/components/icons/filled/`. After adding one,
run `npm run icons -w packages/ui` to rebuild `svgs.ts`.

## Copy and translations

Every string goes through `trans()` (`src/lib/i18n.ts`). Today that returns the
English text. Call `addMessages()` with a dictionary, or swap in an i18n library, when
you need other languages.

## How close it is to the Vue starter

Every example page was screenshotted in the Vue starter and in both React apps, in light
and dark, at desktop and phone size, and compared pixel by pixel. All 40 page shots
match (the only differences are the one label that names the underlying library and a
spinner caught mid-turn). Menus, dialogs, sheets, the select, toasts and the command
palette match too; the one behaviour difference is that Radix doesn't scroll the page
when it hands focus back after a menu closes, where reka-ui does.

One fix differs from the Vue code: a sortable table header with a `lead` (the
select-all checkbox) puts the lead beside the sort button, not inside it. A button
inside a button is invalid HTML, and server rendering in Next.js breaks on it.

## Licence

This code comes from the ServerOS panel, which is under the
[GNU AGPL v3](LICENSE), and so is this starter. In short: you can use and change it,
including in a commercial product, but if people use your app over a network you must
offer them its full source code under the AGPL. If you need to keep your app closed,
ask ServerOS about a commercial licence (see `.github/LICENSING.md` in the panel's
repo; it's free for companies under $500,000 a year).

The ServerOS name and logo aren't part of the licence and aren't in this starter.
Third-party pieces keep their own licences: Radix, Tailwind, Lucide, sonner,
input-otp and the shadcn/ui component code are MIT; the fonts are OFL.
