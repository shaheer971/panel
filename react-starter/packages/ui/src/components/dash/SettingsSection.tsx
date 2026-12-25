'use client';

import type { ComponentType, ReactNode } from 'react';
import { cx } from '../../lib/utils';
import type { FilledIconName } from '../icons/filledIcons';
import { DashTray } from './DashTray';

export function SettingsSection({
    title,
    description,
    icon,
    danger = false,
    padded = true,
    actions,
    footer,
    className,
    children,
}: {
    title?: string;
    description?: string;
    icon?: ComponentType<{ className?: string; strokeWidth?: number }> | FilledIconName;
    danger?: boolean;
    padded?: boolean;
    actions?: ReactNode;
    footer?: ReactNode;
    className?: string;
    children?: ReactNode;
}) {
    const filled = typeof icon === 'string' ? icon : undefined;
    const Component = icon && typeof icon !== 'string' ? icon : undefined;
    // A long description wraps badly beside the title, so it gets a line of its own under it.
    const stacked = (description?.length ?? 0) > 80;
    const panelClass = 'pt-3' + (danger ? ' border-status-down/60!' : '');

    return (
        <section className="settings-section flex min-w-0 flex-col border-t-[0.5px] border-edge-tabs py-7 first:border-t-0">
            <DashTray
                className={cx('scroll-mt-6', className)}
                title={title ?? ''}
                icon={filled}
                panelClass={panelClass}
                stacked={stacked}
                iconSlot={Component && <Component className="size-[15px] shrink-0 text-fg-muted" strokeWidth={1.75} />}
                meta={
                    description ? (
                        stacked ? (
                            <span>{description}</span>
                        ) : (
                            <span className="hidden whitespace-normal sm:inline">{description}</span>
                        )
                    ) : null
                }
                actions={actions && <div className="flex shrink-0 flex-wrap items-center justify-end gap-2">{actions}</div>}
            >
                {description && !stacked && (
                    <p className="px-[18px] pt-1 text-[12.5px]/[18px] tracking-[-0.005em] text-pretty text-fg-tertiary sm:hidden">
                        {description}
                    </p>
                )}
                <div className={cx('flex grow flex-col', { 'px-[18px] py-4': padded })}>{children}</div>
                {footer && <div className="dash-card-footer flex-wrap">{footer}</div>}
            </DashTray>
        </section>
    );
}
