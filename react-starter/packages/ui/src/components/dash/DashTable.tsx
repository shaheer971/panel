'use client';

import { useRef } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import { useTableLabels } from '../../lib/tableLabels';
import { cx } from '../../lib/utils';

export function DashTable({ head, className, children, ...rest }: HTMLAttributes<HTMLDivElement> & { head?: ReactNode }) {
    const table = useRef<HTMLTableElement>(null);
    useTableLabels(table);

    return (
        <div className={cx('dash-table min-w-0 overflow-x-auto', className)} {...rest}>
            <table ref={table} className="w-full min-w-max border-separate border-spacing-0 text-left font-ui">
                {head && (
                    <thead>
                        <tr>{head}</tr>
                    </thead>
                )}
                <tbody>{children}</tbody>
            </table>
        </div>
    );
}
