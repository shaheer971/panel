'use client';

import { useId } from 'react';
import { createStore } from '../lib/store';
import type { FilledIconName } from '../components/icons/filledIcons';
import { useIsomorphicLayoutEffect } from './useIsomorphicLayoutEffect';

export type DashCrumb = {
    label: string;
    href?: string;
    icon?: FilledIconName;
    image?: string | null;
};

export type DashSidebarMode = 'app' | 'none' | 'custom';

export type DashShellEntry = {
    crumbs?: DashCrumb[] | null;
    sidebar?: DashSidebarMode;
};

const registrations = createStore<{ id: string; entry: DashShellEntry }[]>(() => [], []);

/** A page tells the shell its breadcrumb (and whether to hide the sidebar). The latest page wins. */
export function useRegisterDashShell(entry: DashShellEntry): void {
    const id = useId();
    const key = JSON.stringify(entry);

    useIsomorphicLayoutEffect(() => {
        const parsed = JSON.parse(key) as DashShellEntry;
        registrations.set((list) =>
            list.some((r) => r.id === id)
                ? list.map((r) => (r.id === id ? { id, entry: parsed } : r))
                : [...list, { id, entry: parsed }],
        );
    }, [id, key]);

    useIsomorphicLayoutEffect(() => () => registrations.set((list) => list.filter((r) => r.id !== id)), [id]);
}

export function useDashShell(): { crumbs: DashCrumb[] | null; sidebar: DashSidebarMode | null } {
    const entries = registrations.use().map((r) => r.entry);

    return {
        crumbs: entries.findLast((entry) => entry.crumbs != null)?.crumbs ?? null,
        sidebar: entries.findLast((entry) => entry.sidebar != null)?.sidebar ?? null,
    };
}
