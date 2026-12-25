'use client';

import { createContext, useContext } from 'react';
import type { AnchorHTMLAttributes, ComponentType, ReactNode } from 'react';

/**
 * The one place the UI meets a router. Next.js and TanStack each give the
 * starter their own link, current path and navigate function through
 * <NavigationProvider>; nothing else in the package imports a router.
 */
export type RouterLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
    href: string;
    ref?: React.Ref<HTMLAnchorElement>;
};

export type Navigation = {
    Link: ComponentType<RouterLinkProps>;
    usePathname: () => string;
    useNavigate: () => (href: string) => void;
};

const fallback: Navigation = {
    Link: (props) => <a {...props} />,
    usePathname: () => (typeof window === 'undefined' ? '/' : window.location.pathname),
    useNavigate: () => (href) => window.location.assign(href),
};

const NavigationContext = createContext<Navigation>(fallback);

export function NavigationProvider({ value, children }: { value: Navigation; children: ReactNode }) {
    return <NavigationContext.Provider value={value}>{children}</NavigationContext.Provider>;
}

export function useNavigation(): Navigation {
    return useContext(NavigationContext);
}

export function usePathname(): string {
    return useContext(NavigationContext).usePathname();
}

export function useNavigate(): (href: string) => void {
    return useContext(NavigationContext).useNavigate();
}
