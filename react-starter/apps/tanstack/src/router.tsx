import {
    Link,
    Outlet,
    createRootRoute,
    createRoute,
    createRouter,
    useNavigate as useRouterNavigate,
    useRouterState,
} from '@tanstack/react-router';
import { useCallback } from 'react';
import { NavigationProvider } from '@starter/ui';
import type { Navigation } from '@starter/ui';
import { AppRoot, AppShell } from '@starter/ui/layouts';
import {
    ActivityPage,
    ComponentsPage,
    ForgotPasswordPage,
    HomePage,
    ItemShowPage,
    ItemsPage,
    LoginPage,
    NotFoundPage,
    RegisterPage,
    SettingsPage,
} from '@starter/ui/pages';

function useNavigate() {
    const navigate = useRouterNavigate();
    return useCallback((href: string) => void navigate({ to: href }), [navigate]);
}

const navigation: Navigation = {
    Link: ({ href, ...props }) => <Link to={href} {...props} />,
    usePathname: () => useRouterState({ select: (state) => state.location.pathname }),
    useNavigate,
};

const rootRoute = createRootRoute({
    component: () => (
        <NavigationProvider value={navigation}>
            <AppRoot>
                <Outlet />
            </AppRoot>
        </NavigationProvider>
    ),
    notFoundComponent: () => (
        <AppShell>
            <NotFoundPage />
        </AppShell>
    ),
});

// Pages inside the app frame.
const dashRoute = createRoute({
    getParentRoute: () => rootRoute,
    id: 'dash',
    component: () => (
        <AppShell>
            <Outlet />
        </AppShell>
    ),
});

const dash = (path: string, component: () => React.ReactNode) => createRoute({ getParentRoute: () => dashRoute, path, component });

const itemRoute = createRoute({
    getParentRoute: () => dashRoute,
    path: '/items/$id',
    component: function ItemRoute() {
        const { id } = itemRoute.useParams();
        return <ItemShowPage id={id} />;
    },
});

// Sign-in pages, without the frame.
const auth = (path: string, component: () => React.ReactNode) => createRoute({ getParentRoute: () => rootRoute, path, component });

const routeTree = rootRoute.addChildren([
    dashRoute.addChildren([
        dash('/', HomePage),
        dash('/items', ItemsPage),
        itemRoute,
        dash('/activity', ActivityPage),
        dash('/settings', SettingsPage),
        dash('/components', ComponentsPage),
    ]),
    auth('/login', LoginPage),
    auth('/register', RegisterPage),
    auth('/forgot-password', ForgotPasswordPage),
]);

export const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
    interface Register {
        router: typeof router;
    }
}
