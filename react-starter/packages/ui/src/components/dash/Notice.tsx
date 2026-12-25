'use client';

import { cx } from '../../lib/utils';
import { AppLink } from '../AppLink';
import { FilledIcon } from '../icons/FilledIcon';

export function Notice({
    href,
    title,
    detail,
    action,
    tone = 'blue',
    className,
}: {
    href: string;
    title: string;
    detail?: string;
    action?: string;
    tone?: 'blue' | 'amber';
    className?: string;
}) {
    return (
        <AppLink
            href={href}
            className={cx(
                'dash-card flex items-center gap-3 px-[18px] py-3 transition-colors hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-(--ds-ring)',
                className,
            )}
        >
            <span className="flex size-5 shrink-0 items-center justify-center" aria-hidden="true">
                <span className={cx('size-3.5 rounded-full border-2', tone === 'amber' ? 'border-status-pending' : 'border-dash-blue')} />
            </span>
            <span className="min-w-0 grow truncate text-[13px]/5">
                <span className="font-medium text-fg-primary">{title}</span>
                {detail && <span className="text-fg-tertiary"> · {detail}</span>}
            </span>
            {action && (
                <span className="flex shrink-0 items-center gap-1 text-[12px]/4 font-medium text-fg-tertiary">
                    {action}
                    <FilledIcon name="chevron-right" size={14} />
                </span>
            )}
        </AppLink>
    );
}
