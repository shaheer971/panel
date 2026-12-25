'use client';

import { useId } from 'react';
import type { CSSProperties, InputHTMLAttributes } from 'react';
import { cx } from '../../lib/utils';

/**
 * A short number with its unit attached: "300 | seconds". The input is
 * sized to its value (in `ch`, so digits line up) instead of stretching, so
 * the unit always sits next to the number. className, style and title go on the
 * field (a title still shows while the input is disabled); every other
 * attribute (id, type, min, max, inputMode, disabled, aria-label) goes on
 * the input.
 */
export function DashUnitField({
    value,
    onValueChange,
    unit,
    digits = 4,
    inputClass,
    className,
    style,
    title,
    ...inputAttrs
}: Omit<InputHTMLAttributes<HTMLInputElement>, 'value'> & {
    value: string | number | null | undefined;
    onValueChange?: (value: string) => void;
    unit: string;
    /** Room for at least this many characters before the field grows. */
    digits?: number;
    inputClass?: string;
    style?: CSSProperties;
}) {
    const unitId = useId();
    const length = String(value ?? '').length;
    const width = `calc(${Math.min(Math.max(length, digits), 12)}ch + 2px)`;

    return (
        <div className={cx('dash-field w-fit max-w-full gap-0 overflow-hidden pr-0', className)} style={style} title={title}>
            <input
                {...inputAttrs}
                value={value ?? ''}
                onChange={(event) => {
                    inputAttrs.onChange?.(event);
                    onValueChange?.(event.target.value);
                }}
                className={cx('flex-none! tabular-nums', inputClass)}
                style={{ width }}
                aria-describedby={unitId}
            />
            <span
                id={unitId}
                className="ml-2.5 flex shrink-0 items-center self-stretch border-l-[0.5px] border-edge-field bg-surface-field-readonly px-2.5 text-[12px] text-fg-muted select-none"
            >
                {unit}
            </span>
        </div>
    );
}
