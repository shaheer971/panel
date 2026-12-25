'use client';

import type { ReactNode, ThHTMLAttributes } from 'react';
import { cx } from '../../lib/utils';
import { FilledIcon } from '../icons/FilledIcon';
import type { FilledIconName } from '../icons/filledIcons';

export type DashThProps = ThHTMLAttributes<HTMLTableCellElement> & {
    icon?: FilledIconName;
    width?: number;
    first?: boolean;
    fill?: boolean;
    /** The column can be sorted by clicking its header. */
    sortable?: boolean;
    /** Set when this is the sorted column; the header shows the arrow and aria-sort. */
    sortDir?: 'asc' | 'desc' | null;
    onSort?: () => void;
    lead?: ReactNode;
    trail?: ReactNode;
};

export function DashTh({
    icon,
    width,
    first = false,
    fill = false,
    sortable = false,
    sortDir = null,
    onSort,
    lead,
    trail,
    className,
    style,
    children,
    ...rest
}: DashThProps) {
    return (
        <th
            scope="col"
            className={cx(
                'h-10 border-r-[0.5px] border-b-[0.5px] border-r-edge-cell border-b-edge p-0 align-middle font-normal',
                className,
            )}
            aria-sort={sortable ? (sortDir === 'asc' ? 'ascending' : sortDir === 'desc' ? 'descending' : 'none') : undefined}
            style={width && !fill ? { width: `${width}px`, minWidth: `${width}px`, ...style } : style}
            {...rest}
        >
            <div className={cx('flex h-10 items-center pr-3', first ? 'gap-3 pl-5' : 'gap-2 pl-3.5')}>
                {/* The lead (a select-all checkbox) sits beside the sort button, not in it: a button can't hold a button. */}
                {sortable && lead}
                {sortable ? (
                    <button
                        type="button"
                        className={cx(
                            'flex h-full min-w-0 cursor-pointer items-center rounded-[5px] text-left hover:text-fg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--ds-ring)',
                            first ? 'gap-3' : 'gap-2',
                        )}
                        onClick={onSort}
                    >
                        {icon && <FilledIcon name={icon} className="text-fg-muted" />}
                        <span
                            className={cx(
                                'truncate text-[13px]/5 font-medium tracking-[-0.01em] whitespace-nowrap',
                                sortDir !== null ? 'text-fg-primary' : 'text-fg-secondary',
                            )}
                        >
                            {children}
                        </span>
                        <FilledIcon
                            name={sortDir === 'asc' ? 'chevron-up' : sortDir === 'desc' ? 'chevron-down' : 'chevrons-up-down'}
                            size={13}
                            className={cx('shrink-0', sortDir !== null ? 'text-fg-primary' : 'text-fg-muted/60')}
                        />
                    </button>
                ) : (
                    <>
                        {lead}
                        {icon && <FilledIcon name={icon} className="text-fg-muted" />}
                        <span className="truncate text-[13px]/5 font-medium tracking-[-0.01em] whitespace-nowrap text-fg-secondary">
                            {children}
                        </span>
                    </>
                )}
                {trail && <span className="ml-auto flex items-center">{trail}</span>}
            </div>
        </th>
    );
}
