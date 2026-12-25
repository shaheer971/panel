'use client';

import type { HTMLAttributes } from 'react';
import { cx } from '../../lib/utils';

export function DashTr({
    selected = false,
    clickable = false,
    className,
    ...rest
}: HTMLAttributes<HTMLTableRowElement> & { selected?: boolean; clickable?: boolean }) {
    return (
        <tr
            className={cx(
                'group/row transition-colors duration-100 hover:bg-surface-hover',
                { 'bg-surface-hover': selected, 'cursor-pointer': clickable },
                className,
            )}
            aria-selected={selected || undefined}
            {...rest}
        />
    );
}
