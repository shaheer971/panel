'use client';

import NextLink from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useCallback } from 'react';
import type { ReactNode } from 'react';
import { AppRoot } from '@starter/ui/layouts';
import { NavigationProvider } from '@starter/ui';
import type { Navigation } from '@starter/ui';

function useNavigate() {
    const router = useRouter();
    return useCallback((href: string) => router.push(href), [router]);
}

const navigation: Navigation = {
    Link: ({ href, ...props }) => <NextLink href={href} {...props} />,
    usePathname: () => usePathname() ?? '/',
    useNavigate,
};

export function Providers({ children }: { children: ReactNode }) {
    return (
        <NavigationProvider value={navigation}>
            <AppRoot>{children}</AppRoot>
        </NavigationProvider>
    );
}
