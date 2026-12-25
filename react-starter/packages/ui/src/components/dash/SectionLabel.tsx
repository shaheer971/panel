'use client';

import type { ReactNode } from 'react';
import { cx } from '../../lib/utils';

export function SectionLabel({ className, children }: { className?: string; children?: ReactNode }) {
    return (
        <div className={cx('flex h-7 shrink-0 items-end pb-1.5 pl-2.5', className)}>
            <span className="text-[11px]/3.5 font-medium tracking-[0.08em] whitespace-nowrap text-fg-muted uppercase">{children}</span>
        </div>
    );
}
