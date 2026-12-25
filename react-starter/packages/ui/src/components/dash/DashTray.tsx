'use client';

import { useId } from 'react';
import type { ElementType, HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../lib/utils';
import { FilledIcon } from '../icons/FilledIcon';
import type { FilledIconName } from '../icons/filledIcons';

export type DashTrayProps = Omit<HTMLAttributes<HTMLElement>, 'title'> & {
    icon?: FilledIconName;
    title?: ReactNode;
    meta?: ReactNode;
    as?: ElementType;
    panelClass?: string;
    /** Puts the meta on its own line under the title, for a sentence too long to sit beside it. */
    stacked?: boolean;
    /** Replaces the icon. */
    iconSlot?: ReactNode;
    actions?: ReactNode;
};

export function DashTray({
    icon,
    title = '',
    meta = null,
    as: Tag = 'section',
    panelClass = '',
    stacked = false,
    iconSlot,
    actions,
    className,
    children,
    ...rest
}: DashTrayProps) {
    const headingId = useId();
    const titled = title !== '' && title != null;
    const hasMeta = meta !== null && meta !== undefined && meta !== '';

    return (
        <Tag
            className={cx(
                'flex min-w-0 flex-col rounded-[14px] border-[0.5px] border-edge-tray bg-surface-tray px-[5px] pb-[5px] shadow-card',
                className,
            )}
            aria-labelledby={titled ? headingId : undefined}
            {...rest}
        >
            <header
                className={cx('flex min-h-[43px] min-w-0 items-center gap-[9px] pt-3 pr-[11px] pb-[11px] pl-[13px]', {
                    'max-sm:flex-wrap max-sm:gap-y-3': stacked,
                })}
            >
                {(icon || iconSlot) && (
                    <span className={cx('flex h-5 shrink-0 items-center', { 'self-start': stacked })}>
                        {iconSlot ?? (icon && <FilledIcon name={icon} size={15} className="text-fg-muted" />)}
                    </span>
                )}
                <div
                    className={cx(
                        'flex min-w-0',
                        stacked ? 'flex-1 flex-col gap-0.5 max-sm:basis-[calc(100%-24px)]' : 'items-center gap-[9px]',
                    )}
                >
                    {titled && (
                        <h2
                            id={headingId}
                            className={cx(
                                'min-w-0 shrink-0 truncate text-[13px]/5 font-medium tracking-[-0.005em] text-fg-primary',
                                { 'max-w-full': stacked },
                            )}
                        >
                            {title}
                        </h2>
                    )}
                    {hasMeta && (
                        <span
                            className={cx(
                                'min-w-0 text-[13px]/5 tracking-[-0.005em] text-fg-muted',
                                stacked ? 'text-pretty' : 'truncate',
                            )}
                        >
                            {meta}
                        </span>
                    )}
                </div>
                {!stacked && <span className="grow" />}
                {stacked && actions ? (
                    <div className="flex shrink-0 items-center gap-[9px] max-sm:w-full max-sm:pl-6">{actions}</div>
                ) : (
                    actions
                )}
            </header>
            <div
                className={cx(
                    'flex min-h-0 grow flex-col overflow-hidden rounded-[10px] border-[0.5px] border-edge-tray-panel bg-surface-tray-panel shadow-[0_-0.5px_0_var(--dash-tray-panel-lip)]',
                    panelClass,
                )}
            >
                {children}
            </div>
        </Tag>
    );
}
