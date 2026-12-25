'use client';

import { AppLink } from '../AppLink';
import { FilledIcon } from '../icons/FilledIcon';
import type { FilledIconName } from '../icons/filledIcons';

export type Stat = {
    key: string;
    label: string;
    icon: FilledIconName;
    value: string;
    suffix?: string;
    foot?: string;
    dot?: 'live' | 'down' | 'pending';
    href?: string;
};

const dots = { live: 'bg-status-live', down: 'bg-status-down', pending: 'bg-status-pending' };

/** Two columns on narrow containers, four on wide ones. Put it inside a DashTray. */
export function StatGrid({ stats }: { stats: Stat[] }) {
    return (
        <div className="@container">
            <dl className="grid grid-cols-2 @3xl:grid-cols-4">
                {stats.map((stat) => (
                    <div
                        key={stat.key}
                        className="relative flex min-w-0 flex-col border-[#e3e3e3] px-4 py-3.5 transition-colors hover:bg-surface-hover @max-3xl:odd:border-r-[0.5px] @3xl:not-last:border-r-[0.5px] dark:border-[#2a2a2a] @max-3xl:[&:nth-child(-n+2)]:border-b-[0.5px]"
                    >
                        <dt className="flex min-w-0 items-center gap-[7px] text-[13px]/5 tracking-[-0.005em] text-fg-secondary">
                            <FilledIcon name={stat.icon} size={14} className="text-fg-muted" />
                            {stat.href ? (
                                <AppLink
                                    href={stat.href}
                                    className="truncate after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-(--ds-ring)"
                                >
                                    {stat.label}
                                </AppLink>
                            ) : (
                                <span className="truncate">{stat.label}</span>
                            )}
                        </dt>
                        <dd className="mt-2 flex min-w-0 items-baseline gap-[5px]">
                            <span className="text-[24px]/8 tracking-[-0.02em] text-fg-primary">{stat.value}</span>
                            {stat.suffix && <span className="truncate text-[13px]/5 tracking-[-0.005em] text-fg-muted">{stat.suffix}</span>}
                        </dd>
                        {stat.foot && (
                            <dd className="mt-[22px] flex min-w-0 items-center gap-[7px] text-[12px]/4 tracking-[-0.005em] text-fg-muted">
                                {stat.dot && <span className={`size-1.5 shrink-0 rounded-full ${dots[stat.dot]}`} aria-hidden="true" />}
                                <span className="truncate">{stat.foot}</span>
                            </dd>
                        )}
                    </div>
                ))}
            </dl>
        </div>
    );
}
