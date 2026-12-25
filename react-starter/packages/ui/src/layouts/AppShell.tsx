'use client';

import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { Toaster } from '../components/ui/sonner';
import { Sheet, SheetContent, SheetDescription, SheetTitle } from '../components/ui/sheet';
import { useDashShell } from '../hooks/useDashShell';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { trans } from '../lib/i18n';
import { usePathname } from '../lib/navigation';
import { createStore } from '../lib/store';
import { cx } from '../lib/utils';
import { AppHeader } from './AppHeader';
import { AppSidebar } from './AppSidebar';
import { CommandPalette } from './CommandPalette';

const COLLAPSED_KEY = 'sidebar-collapsed';
const collapsedStore = createStore(() => typeof window !== 'undefined' && localStorage.getItem(COLLAPSED_KEY) === '1', false);

/** The app frame: sidebar, header, a scrolling page area, the phone drawer and the command palette. */
export function AppShell({ children }: { children: ReactNode }) {
    const path = usePathname();
    const shell = useDashShell();
    const [mobileOpen, setMobileOpen] = useState(false);
    const collapsed = collapsedStore.use();

    useEffect(() => setMobileOpen(false), [path]);

    // Under 768px dialogs turn into bottom sheets (app.css). On <html>, because dialogs
    // render outside this layout.
    const phone = useMediaQuery('(max-width: 767px)');
    useEffect(() => {
        document.documentElement.classList.toggle('mobile-ui', phone);
    }, [phone]);

    function toggleCollapsed(): void {
        collapsedStore.set(!collapsed);
        localStorage.setItem(COLLAPSED_KEY, !collapsed ? '1' : '0');
    }

    return (
        <div className="ds-root flex h-dvh flex-col overflow-hidden bg-surface-sidebar">
            <div className="relative flex min-h-0 flex-1 overflow-hidden bg-surface-main font-ui text-fg-primary antialiased">
                <a
                    href="#main"
                    className="sr-only z-50 rounded-[6px] bg-surface-raised px-3 py-1.5 text-xs focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:outline-2 focus:outline-(--ds-ring)"
                >
                    {trans('Skip to content')}
                </a>

                <aside
                    className={cx(
                        'relative hidden shrink-0 border-r-[0.5px] border-edge bg-surface-sidebar transition-[width] duration-200 ease-out motion-reduce:transition-none lg:block',
                        collapsed ? 'w-14' : 'w-[224px]',
                    )}
                    style={shell.sidebar === 'none' ? { display: 'none' } : undefined}
                >
                    <AppSidebar className="absolute inset-0" collapsed={collapsed} collapsible onToggle={toggleCollapsed} />
                </aside>

                <div className="relative isolate flex min-h-0 min-w-0 flex-1 flex-col bg-surface-main">
                    <AppHeader onMenu={() => setMobileOpen(true)} />
                    <main id="main" className="relative isolate flex min-h-0 min-w-0 grow flex-col overflow-hidden">
                        <div className="min-h-0 grow overflow-y-auto overscroll-contain">{children}</div>
                    </main>
                </div>

                <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                    <SheetContent
                        side="left"
                        className="w-[264px] gap-0 border-edge bg-surface-sidebar p-0 font-ui text-fg-primary [&>button]:hidden"
                    >
                        <SheetTitle className="sr-only">{trans('Navigation')}</SheetTitle>
                        <SheetDescription className="sr-only">{trans('Main navigation and account menu')}</SheetDescription>
                        <AppSidebar closable onClose={() => setMobileOpen(false)} />
                    </SheetContent>
                </Sheet>

                <CommandPalette />
            </div>
        </div>
    );
}

/** Wraps every page, signed in or not: the toasts. Put it at the root of the app. */
export function AppRoot({ children }: { children: ReactNode }) {
    return (
        <>
            {children}
            <Toaster position="bottom-right" />
        </>
    );
}
