'use client';

import { cx } from '../../lib/utils';

export type FilterPill<V> = {
    value: V;
    label: string;
    count?: number | string;
};

export function FilterPills<T extends string | number>({
    value,
    onValueChange,
    options,
    label,
    className,
}: {
    value: T;
    onValueChange: (value: T) => void;
    options: FilterPill<T>[];
    label?: string;
    className?: string;
}) {
    return (
        <div
            role="radiogroup"
            aria-label={label}
            className={cx(
                'flex h-[31px] shrink-0 items-center gap-0.5 rounded-[8px] border-[0.5px] border-edge-row bg-surface-well p-0.5 shadow-[inset_0_1px_2px_rgb(0_0_0/0.4)]',
                className,
            )}
        >
            {options.map((option) => (
                <button
                    key={String(option.value)}
                    type="button"
                    role="radio"
                    aria-checked={option.value === value}
                    className={cx(
                        'flex h-[26px] cursor-pointer items-center gap-1.5 rounded-[6px] px-2.5 font-ui text-[12.5px]/4 font-medium tracking-[-0.005em] whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-(--ds-ring)',
                        option.value === value
                            ? 'bg-surface-pill text-fg-primary shadow-[0_1px_1.5px_rgb(0_0_0/0.5),inset_0_1px_0_rgb(255_255_255/0.05)]'
                            : 'text-fg-tertiary hover:text-fg-secondary',
                    )}
                    onClick={() => onValueChange(option.value)}
                >
                    {option.label}
                    {option.count !== undefined && (
                        <span
                            className={cx(
                                'font-ui-mono text-[11.5px]/4 font-normal',
                                option.value === value ? 'text-fg-secondary' : 'text-fg-faint',
                            )}
                        >
                            {option.count}
                        </span>
                    )}
                </button>
            ))}
        </div>
    );
}
