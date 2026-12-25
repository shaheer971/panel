'use client';

import { Check, Minus } from 'lucide-react';
import { cx } from '../../lib/utils';

export function DashCheckbox({
    checked = false,
    onCheckedChange,
    indeterminate = false,
    label,
    className,
}: {
    checked?: boolean;
    onCheckedChange?: (checked: boolean) => void;
    indeterminate?: boolean;
    label?: string;
    className?: string;
}) {
    return (
        <button
            type="button"
            role="checkbox"
            aria-checked={indeterminate ? 'mixed' : checked}
            aria-label={label}
            className={cx(
                'group/check flex size-[15px] shrink-0 cursor-pointer items-center justify-center rounded-[4px] border-[0.5px] transition-colors duration-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--ds-ring)',
                checked || indeterminate
                    ? 'border-transparent bg-(--dash-blue-to) text-(--dash-blue-text)'
                    : 'border-edge-checkbox bg-surface-checkbox group-hover/row:border-edge-checkbox-hover hover:border-edge-checkbox-hover',
                className,
            )}
            onClick={(event) => {
                event.stopPropagation();
                onCheckedChange?.(!checked);
            }}
        >
            {indeterminate ? <Minus className="size-2.5" strokeWidth={3} /> : checked ? <Check className="size-2.5" strokeWidth={3} /> : null}
        </button>
    );
}
