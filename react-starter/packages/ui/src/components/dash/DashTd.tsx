'use client';

import type { ReactNode, TdHTMLAttributes } from 'react';
import { cx } from '../../lib/utils';

export function DashTd({
    first = false,
    height = 44,
    lead,
    className,
    children,
    ...rest
}: TdHTMLAttributes<HTMLTableCellElement> & { first?: boolean; height?: number; lead?: ReactNode }) {
    return (
        <td className={cx('border-r-[0.5px] border-b-[0.5px] border-r-edge-cell border-b-edge p-0 align-middle', className)} {...rest}>
            <div
                className={cx(
                    'flex min-w-0 items-center pr-3 text-[13px]/5 whitespace-nowrap text-fg-secondary',
                    first ? 'gap-3 pl-5' : 'gap-2 pl-3.5',
                )}
                style={{ height: `${height}px` }}
            >
                {lead}
                {children}
            </div>
        </td>
    );
}
