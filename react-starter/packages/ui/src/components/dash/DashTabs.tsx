'use client';

import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../lib/utils';

export function DashTabs({ after, className, children, ...rest }: HTMLAttributes<HTMLElement> & { after?: ReactNode }) {
    return (
        <nav
            className={cx(
                'flex h-11 shrink-0 [scrollbar-width:none] items-center gap-0.5 overflow-x-auto border-b-[0.5px] border-edge-tabs pl-3.5 [&::-webkit-scrollbar]:hidden',
                className,
            )}
            {...rest}
        >
            {children}
            {after && <div className="flex shrink-0 items-center pl-2">{after}</div>}
        </nav>
    );
}
