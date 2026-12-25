'use client';

import type { HTMLAttributes } from 'react';
import { cx } from '../../lib/utils';
import { filledIcons } from './filledIcons';
import type { FilledIconName } from './filledIcons';

export function FilledIcon({
    name,
    size = 16,
    className,
    style,
    ...props
}: HTMLAttributes<HTMLSpanElement> & { name: FilledIconName; size?: number }) {
    return (
        <span
            className={cx('inline-flex shrink-0 [&>svg]:size-full', className)}
            style={{ width: `${size}px`, height: `${size}px`, ...style }}
            aria-hidden="true"
            dangerouslySetInnerHTML={{ __html: filledIcons[name] ?? '' }}
            {...props}
        />
    );
}
