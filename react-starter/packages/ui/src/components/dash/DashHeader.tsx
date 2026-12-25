'use client';

import { useState } from 'react';
import type { ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { useRegisterDashShell } from '../../hooks/useDashShell';
import type { DashCrumb } from '../../hooks/useDashShell';
import { useIsomorphicLayoutEffect } from '../../hooks/useIsomorphicLayoutEffect';

function useTarget(id: string): HTMLElement | null {
    const [target, setTarget] = useState<HTMLElement | null>(null);
    useIsomorphicLayoutEffect(() => setTarget(document.getElementById(id)), [id]);

    return target;
}

/**
 * A page's part of the app header: its breadcrumb, and buttons and notes that
 * render into the header's two slots on the right (#dash-header-actions and
 * #dash-header-meta, in layouts/AppHeader).
 */
export function DashHeader({
    crumbs,
    noSidebar = false,
    actions,
    meta,
}: {
    crumbs?: DashCrumb[];
    noSidebar?: boolean;
    actions?: ReactNode;
    meta?: ReactNode;
}) {
    useRegisterDashShell({ crumbs: crumbs ?? null, sidebar: noSidebar ? 'none' : undefined });
    const metaTarget = useTarget('dash-header-meta');
    const actionsTarget = useTarget('dash-header-actions');

    return (
        <>
            {meta && metaTarget && createPortal(meta, metaTarget)}
            {actions && actionsTarget && createPortal(actions, actionsTarget)}
        </>
    );
}
