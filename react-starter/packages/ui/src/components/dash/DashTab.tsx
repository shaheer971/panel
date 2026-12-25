'use client';

import type { MouseEvent, ReactNode } from 'react';
import { cx } from '../../lib/utils';
import { AppLink } from '../AppLink';
import { FilledIcon } from '../icons/FilledIcon';
import type { FilledIconName } from '../icons/filledIcons';

export function DashTab({
    label,
    icon,
    active = false,
    href,
    suffix,
    className,
    onClick,
}: {
    label: string;
    icon?: FilledIconName;
    active?: boolean;
    href?: string;
    suffix?: ReactNode;
    className?: string;
    onClick?: (event: MouseEvent<HTMLElement>) => void;
}) {
    const classes = cx(
        'group relative flex h-11 shrink-0 cursor-pointer flex-col items-center justify-center focus-visible:outline-none',
        className,
    );
    const content = (
        <>
            <span
                className={cx(
                    'flex h-7.5 items-center gap-[7px] rounded-[7px] pr-[11px] pl-2.5 text-[13px]/5 font-medium tracking-[-0.01em] whitespace-nowrap transition-colors duration-150 group-focus-visible:outline-2 group-focus-visible:outline-(--ds-ring)',
                    active
                        ? 'border-[0.5px] border-edge-control bg-surface-raised text-fg-primary'
                        : 'text-fg-tertiary group-hover:text-fg-secondary',
                )}
            >
                {icon && <FilledIcon name={icon} />}
                {label}
                {suffix}
            </span>
            {active && (
                <span className="absolute right-[-1px] bottom-0 left-1.5 h-0.5 rounded-[1px] bg-(--dash-underline)" aria-hidden="true" />
            )}
        </>
    );

    return href ? (
        <AppLink href={href} className={classes} aria-current={active ? 'page' : undefined} onClick={onClick}>
            {content}
        </AppLink>
    ) : (
        <button type="button" className={classes} aria-current={active ? 'page' : undefined} onClick={onClick}>
            {content}
        </button>
    );
}
