'use client';

import { Menu, Search } from 'lucide-react';
import { DashBreadcrumb } from '../components/dash/DashBreadcrumb';
import { useCommandPalette } from '../hooks/useCommandPalette';
import { useDashShell } from '../hooks/useDashShell';
import { trans } from '../lib/i18n';
import { cx } from '../lib/utils';

const iconButton =
    'flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-[8px] text-fg-tertiary transition-colors hover:bg-surface-hover hover:text-fg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--ds-ring)';

/** Pages fill the breadcrumb and the two slots on the right with <DashHeader>. */
export function AppHeader({ menu = true, onMenu }: { menu?: boolean; onMenu?: () => void }) {
    const shell = useDashShell();
    const palette = useCommandPalette();

    return (
        <header className="flex h-14 shrink-0 items-center gap-2.5 border-b-[0.5px] border-edge bg-surface-main pr-4 pl-5 font-ui max-lg:pl-3">
            {menu && (
                <button type="button" className={cx('-ml-1 lg:hidden', iconButton)} aria-label={trans('Open navigation')} onClick={onMenu}>
                    <Menu className="size-[18px]" strokeWidth={1.6} />
                </button>
            )}
            <nav aria-label={trans('Breadcrumb')} className="flex min-w-0 items-center gap-2.5 overflow-hidden">
                <DashBreadcrumb crumbs={shell.crumbs ?? []} leading={false} />
            </nav>
            <div id="dash-header-meta" className="flex min-w-0 items-center gap-2 empty:hidden max-md:hidden" />
            <span className="min-w-0 flex-1" />
            <div id="dash-header-actions" className="flex shrink-0 items-center gap-2 empty:hidden" />
            <button
                type="button"
                className={cx('md:hidden', iconButton)}
                aria-label={trans('Search')}
                aria-haspopup="dialog"
                onClick={() => palette.show()}
            >
                <Search className="size-4" strokeWidth={1.6} />
            </button>
        </header>
    );
}
