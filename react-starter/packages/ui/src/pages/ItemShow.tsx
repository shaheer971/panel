'use client';

import { useState } from 'react';
import { DashButton } from '../components/dash/DashButton';
import { DashHeader } from '../components/dash/DashHeader';
import { DashSwitch } from '../components/dash/DashSwitch';
import { DashTab } from '../components/dash/DashTab';
import { DashTabs } from '../components/dash/DashTabs';
import { DashTray } from '../components/dash/DashTray';
import { GaugeDial } from '../components/dash/GaugeDial';
import { SettingsItemRow } from '../components/dash/SettingsItemRow';
import { StatusBadge } from '../components/dash/StatusBadge';
import { FilledIcon } from '../components/icons/FilledIcon';
import type { FilledIconName } from '../components/icons/filledIcons';
import { activity, items } from '../data';
import { trans } from '../lib/i18n';
import { cx } from '../lib/utils';

type Tab = 'overview' | 'activity' | 'settings';
const tabs: { value: Tab; label: string; icon: FilledIconName }[] = [
    { value: 'overview', label: 'Overview', icon: 'activity-fill' },
    { value: 'activity', label: 'Activity', icon: 'history' },
    { value: 'settings', label: 'Settings', icon: 'settings-fill' },
];

const rail: { icon: FilledIconName; label: string; value: string }[] = [
    { icon: 'layers-fill', label: 'Children', value: '4' },
    { icon: 'projects-fill', label: 'Projects', value: '2' },
    { icon: 'update-fill', label: 'Updates', value: 'Up to date' },
    { icon: 'file-fill', label: 'Logs', value: '' },
];

export function ItemShowPage({ id }: { id: string | number }) {
    const item = items.find((i) => i.id === Number(id)) ?? items[0]!;
    const [tab, setTab] = useState<Tab>('overview');
    const [alerts, setAlerts] = useState(true);
    const [backups, setBackups] = useState(false);

    const summary = [
        { label: 'Owner', value: item.owner },
        { label: 'Region', value: item.region },
        { label: 'Environment', value: item.environment, capital: true },
        { label: 'Updated', value: item.updated },
        { label: 'Storage', value: `${item.storage} MB` },
        { label: 'ID', value: `itm_${String(item.id).padStart(6, '0')}`, mono: true },
    ];

    return (
        <>
            <DashHeader
                crumbs={[{ label: trans('Items'), href: '/items' }, { label: item.name, icon: 'server' }]}
                actions={
                    <>
                        <DashButton icon="copy" label={trans('Duplicate')} className="max-sm:hidden!" />
                        <DashButton variant="primary" icon="upload-fill" label={trans('Deploy')} />
                    </>
                }
            />

            <div className="flex items-center gap-3 px-5 pt-5 pb-3">
                <h1 className="text-[20px]/7 font-medium tracking-[-0.015em] text-fg-primary">{item.name}</h1>
                <StatusBadge status={item.status} />
                <span className="grow" />
                <span className="rounded-[7px] border-[0.5px] border-edge-control px-2 py-0.5 text-[12px]/5 text-fg-secondary capitalize">
                    {trans(item.environment)}
                </span>
            </div>

            <DashTabs>
                {tabs.map((t) => (
                    <DashTab key={t.value} label={trans(t.label)} icon={t.icon} active={tab === t.value} onClick={() => setTab(t.value)} />
                ))}
            </DashTabs>

            {tab === 'overview' ? (
                <div className="grid min-w-0 gap-4 p-4 sm:p-5 xl:grid-cols-[1fr_280px]">
                    <div className="flex min-w-0 flex-col gap-4">
                        <DashTray icon="table-fill" title={trans('Summary')}>
                            <dl className="grid grid-cols-2 gap-x-6 gap-y-4 px-4 py-4 md:grid-cols-3">
                                {summary.map((field) => (
                                    <div key={field.label} className="flex min-w-0 flex-col gap-0.5">
                                        <dt className="text-[12px]/4 text-fg-muted">{trans(field.label)}</dt>
                                        <dd className={cx('truncate text-[13px]/5 text-fg-primary', { 'font-ui-mono': field.mono, capitalize: field.capital })}>
                                            {field.value}
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                        </DashTray>
                        <DashTray icon="activity-fill" title={trans('Live')}>
                            <div className="flex flex-wrap items-center gap-8 px-6 py-5">
                                <GaugeDial
                                    value={item.usage}
                                    readout={`${item.usage}%`}
                                    label={trans('Usage')}
                                    tone={item.usage >= 80 ? 'red' : item.usage >= 60 ? 'amber' : 'blue'}
                                />
                                <GaugeDial value={Math.min(100, item.storage / 10)} readout={`${item.storage} MB`} label={trans('Storage')} tone="teal" />
                                <dl className="grid min-w-48 flex-1 grid-cols-2 gap-x-6 gap-y-4 text-[13px]/5">
                                    <div>
                                        <dt className="text-[12px]/4 text-fg-muted">{trans('Requests')}</dt>
                                        <dd className="text-fg-primary tabular-nums">1,284/min</dd>
                                    </div>
                                    <div>
                                        <dt className="text-[12px]/4 text-fg-muted">{trans('Errors')}</dt>
                                        <dd className="text-fg-primary tabular-nums">0.2%</dd>
                                    </div>
                                    <div>
                                        <dt className="text-[12px]/4 text-fg-muted">{trans('Latency')}</dt>
                                        <dd className="text-fg-primary tabular-nums">84 ms</dd>
                                    </div>
                                    <div>
                                        <dt className="text-[12px]/4 text-fg-muted">{trans('Up for')}</dt>
                                        <dd className="text-fg-primary">12 days</dd>
                                    </div>
                                </dl>
                            </div>
                        </DashTray>
                    </div>
                    <aside className="flex flex-col gap-1">
                        <h2 className="px-2 pb-1 text-[13px]/5 font-medium text-fg-primary">{trans('Related')}</h2>
                        {rail.map((row) => (
                            <button
                                key={row.label}
                                type="button"
                                className="flex h-9 cursor-pointer items-center gap-2.5 rounded-[8px] px-2 text-[13px]/5 text-fg-secondary hover:bg-surface-hover hover:text-fg-primary"
                            >
                                <FilledIcon name={row.icon} className="text-fg-muted" />
                                {trans(row.label)}
                                <FilledIcon name="chevron-right" size={14} className="text-fg-faint" />
                                <span className="ml-auto text-fg-muted">{row.value}</span>
                            </button>
                        ))}
                    </aside>
                </div>
            ) : tab === 'activity' ? (
                <div className="p-4 sm:p-5">
                    <DashTray icon="history" title={trans('Activity')} meta={trans(':count events', { count: String(activity.length) })}>
                        <ol>
                            {activity.map((entry) => (
                                <li key={entry.id} className="flex items-center gap-3 border-b-[0.5px] border-edge-row px-4 py-3 text-[13px]/5 last:border-b-0">
                                    <span className="size-1.5 shrink-0 rounded-full bg-dash-blue" aria-hidden="true" />
                                    <span className="min-w-0 flex-1 truncate text-fg-secondary">
                                        <span className="font-medium text-fg-primary">{entry.who}</span> {entry.what} {entry.target}
                                    </span>
                                    <span className="shrink-0 text-[12px]/4 text-fg-muted">{entry.when}</span>
                                </li>
                            ))}
                        </ol>
                    </DashTray>
                </div>
            ) : (
                <div className="max-w-3xl p-4 sm:p-5">
                    <DashTray icon="settings-fill" title={trans('Settings')}>
                        <SettingsItemRow
                            title={trans('Alerts')}
                            description={trans('Email the owner when this item goes down.')}
                            actions={<DashSwitch checked={alerts} onCheckedChange={setAlerts} label={trans('Alerts')} />}
                        />
                        <SettingsItemRow
                            title={trans('Nightly backups')}
                            description={trans('Keep a copy every night for 14 days.')}
                            actions={<DashSwitch checked={backups} onCheckedChange={setBackups} label={trans('Nightly backups')} />}
                        />
                        <SettingsItemRow
                            title={trans('Delete this item')}
                            description={trans('It goes for good, with its history.')}
                            actions={<DashButton variant="danger" label={trans('Delete')} />}
                        />
                    </DashTray>
                </div>
            )}
        </>
    );
}
