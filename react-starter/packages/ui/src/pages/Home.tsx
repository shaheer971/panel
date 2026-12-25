'use client';

import { Plus } from 'lucide-react';
import { AppLink } from '../components/AppLink';
import { BarChart } from '../components/dash/BarChart';
import { DashButton } from '../components/dash/DashButton';
import { DashHeader } from '../components/dash/DashHeader';
import { DashTray } from '../components/dash/DashTray';
import { Notice } from '../components/dash/Notice';
import { StatGrid } from '../components/dash/StatGrid';
import type { Stat } from '../components/dash/StatGrid';
import { StatusBadge } from '../components/dash/StatusBadge';
import { activity, items } from '../data';
import { trans } from '../lib/i18n';

const live = items.filter((item) => item.status === 'live').length;
const down = items.filter((item) => item.status === 'down');

const busiest = [...items]
    .sort((a, b) => b.usage - a.usage)
    .slice(0, 5)
    .map((item) => ({ key: item.id, label: item.name, value: item.usage, href: `/items/${item.id}` }));

export function HomePage() {
    const stats: Stat[] = [
        { key: 'items', label: trans('Items'), icon: 'machines-fill', value: String(items.length), suffix: trans('total'), foot: trans(':count live', { count: String(live) }), dot: 'live', href: '/items' },
        { key: 'down', label: trans('Down'), icon: 'monitors-fill', value: String(down.length), foot: trans('Needs a look'), dot: down.length ? 'down' : 'live' },
        { key: 'usage', label: trans('Average usage'), icon: 'activity-fill', value: `${Math.round(items.reduce((sum, item) => sum + item.usage, 0) / items.length)}%`, foot: trans('across every item') },
        { key: 'members', label: trans('Members'), icon: 'user-fill', value: '5', foot: trans('2 invites pending'), dot: 'pending' },
    ];

    return (
        <>
            <DashHeader
                crumbs={[{ label: trans('Home') }]}
                actions={
                    <>
                        <DashButton icon="download" label={trans('Export')} className="max-sm:hidden!" />
                        <DashButton variant="primary" icon={Plus} label={trans('New item')} />
                    </>
                }
            />

            <div className="@container flex min-w-0 flex-col gap-6 px-4 pt-7 pb-8 sm:px-8">
                <div className="flex min-w-0 flex-col gap-1">
                    <h1 className="truncate text-[20px]/7 font-medium tracking-[-0.015em] text-fg-primary">{trans('Good morning, Alex')}</h1>
                    <p className="text-[13px]/5 tracking-[-0.005em] text-fg-tertiary">{trans('Here’s how things are going. 1 thing needs a look.')}</p>
                </div>

                <div className="flex min-w-0 flex-col gap-3">
                    <Notice
                        href="/components"
                        title={trans('New: the components page')}
                        detail={trans('Every part of the UI kit on one page')}
                        action={trans('Take a look')}
                    />

                    <DashTray icon="house-fill" title={trans('Overview')} meta="live">
                        <StatGrid stats={stats} />
                    </DashTray>

                    <div className="grid min-w-0 gap-3 @4xl:grid-cols-[3fr_2fr]">
                        <DashTray
                            icon="info-fill"
                            title={trans('Needs a look')}
                            meta={String(down.length)}
                            actions={
                                <AppLink href="/items" className="flex items-center gap-1 text-[13px]/5 text-fg-tertiary hover:text-fg-primary">
                                    {trans('View all')}
                                </AppLink>
                            }
                        >
                            <ul>
                                {down.map((item) => (
                                    <li key={item.id} className="flex items-center gap-3 border-b-[0.5px] border-edge-row px-4 py-3 last:border-b-0">
                                        <span className="size-1.5 shrink-0 rounded-full bg-status-down" aria-hidden="true" />
                                        <span className="flex min-w-0 flex-1 flex-col">
                                            <span className="truncate text-[13px]/5 font-medium text-fg-primary">{trans(':name is down', { name: item.name })}</span>
                                            <span className="text-[12px]/4 text-fg-tertiary">{trans('Checks are failing.')}</span>
                                        </span>
                                        <DashButton size="sm" label={trans('Open')} href={`/items/${item.id}`} />
                                    </li>
                                ))}
                            </ul>
                        </DashTray>
                        <DashTray icon="machines-fill" title={trans('Top 5 by usage')} meta="now">
                            <BarChart bars={busiest} />
                        </DashTray>
                    </div>

                    <DashTray icon="history" title={trans('Recent activity')}>
                        <ul>
                            {activity.slice(0, 4).map((entry) => (
                                <li key={entry.id} className="flex items-center gap-3 border-b-[0.5px] border-edge-row px-4 py-3 text-[13px]/5 last:border-b-0">
                                    <StatusBadge status="live" label={entry.what} />
                                    <span className="min-w-0 flex-1 truncate text-fg-secondary">
                                        <span className="font-medium text-fg-primary">{entry.who}</span> {entry.what} {entry.target}
                                    </span>
                                    <span className="shrink-0 text-[12px]/4 text-fg-muted">{entry.when}</span>
                                </li>
                            ))}
                        </ul>
                    </DashTray>
                </div>
            </div>
        </>
    );
}
