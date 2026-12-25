'use client';

import { AppLink } from '../components/AppLink';
import { svgs } from '../components/dash/assets/svgs';
import { cx } from '../lib/utils';

export function SidebarSubItem({
    label,
    href,
    current = false,
    last = false,
}: {
    label: string;
    href: string;
    current?: boolean;
    last?: boolean;
}) {
    return (
        <AppLink
            href={href}
            className={cx(
                'group/sub relative flex h-[30px] w-full shrink-0 items-center pr-2.5 pl-[39px] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--ds-ring)',
                current ? 'rounded-[6px] bg-surface-raised' : 'rounded-[8px] hover:bg-surface-hover',
            )}
            aria-current={current ? 'page' : undefined}
        >
            <span
                className="pointer-events-none absolute top-[-10px] left-0 flex size-10 text-(--dash-tree)"
                aria-hidden="true"
                dangerouslySetInnerHTML={{ __html: last ? svgs['tree-last'] : svgs['tree-middle'] }}
            />
            <span
                className={cx(
                    'truncate text-[13px]/5 tracking-[-0.005em]',
                    current ? 'text-fg-primary' : 'text-fg-secondary transition-colors group-hover/sub:text-fg-primary',
                )}
            >
                {label}
            </span>
        </AppLink>
    );
}
