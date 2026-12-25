'use client';

import { useEffect, useState } from 'react';
import { getInitials } from '../../hooks/useInitials';
import { cx } from '../../lib/utils';

export function DashAvatar({
    src,
    name,
    size = 20,
    className,
}: {
    src?: string | null;
    name?: string | null;
    size?: number;
    className?: string;
}) {
    const [failed, setFailed] = useState(false);
    useEffect(() => setFailed(false), [src]);
    const image = failed ? null : (src ?? null);

    if (image) {
        return (
            <img
                src={image}
                alt={name ?? ''}
                className={cx('shrink-0 rounded-full object-cover', className)}
                style={{ width: `${size}px`, height: `${size}px` }}
                onError={() => setFailed(true)}
            />
        );
    }

    return (
        <span
            className={cx(
                'flex shrink-0 items-center justify-center overflow-clip rounded-full border-[0.5px] border-edge-strong bg-surface-avatar font-medium text-fg-primary',
                className,
            )}
            style={{
                width: `${size}px`,
                height: `${size}px`,
                fontSize: `${size >= 28 ? 11 : Math.max(8, Math.round(size * 0.42))}px`,
            }}
            aria-label={name ?? undefined}
            role={name ? 'img' : undefined}
        >
            {getInitials(name ?? '')}
        </span>
    );
}
