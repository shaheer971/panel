'use client';

import type { ReactNode } from 'react';
import { cx } from '../../lib/utils';

export function UsageMeter({
    percent,
    quiet = false,
    className,
    children,
}: {
    percent: number;
    quiet?: boolean;
    className?: string;
    children?: ReactNode;
}) {
    // Calm under 60%, busy under 80%, high above.
    const load = percent >= 80 ? 'high' : percent >= 60 ? 'busy' : 'calm';
    const width = percent <= 0 ? 0 : Math.max(2, Math.round((Math.min(100, percent) / 100) * 36));
    const fill = quiet
        ? 'bg-[#a3a3a3] dark:bg-[#6b6b6b]'
        : { calm: 'bg-[#a8a8a8] dark:bg-[#9e9e9e]', busy: 'bg-[#f5a833]', high: 'bg-[#f0695a]' }[load];

    return (
        <span className={cx('flex items-center gap-2.5', className)}>
            <span className="relative h-1 w-9 shrink-0 overflow-hidden rounded-[2px] bg-[#e6e6e6] dark:bg-[#2e2e2e]" aria-hidden="true">
                <span
                    className={cx('absolute inset-y-0 left-0 rounded-[2px] transition-[width] duration-500 motion-reduce:transition-none', fill)}
                    style={{ width: `${width}px` }}
                />
            </span>
            <span
                className={cx(
                    'text-[13px]/5 whitespace-nowrap tabular-nums',
                    quiet ? 'text-fg-muted' : load === 'high' ? 'text-fg-primary' : 'text-fg-secondary',
                )}
            >
                {children}
            </span>
        </span>
    );
}
