'use client';

import { useState } from 'react';
import { DashAvatar } from '../components/dash/DashAvatar';
import { DashButton } from '../components/dash/DashButton';
import { DashHeader } from '../components/dash/DashHeader';
import { DashSwitch } from '../components/dash/DashSwitch';
import { DashUnitField } from '../components/dash/DashUnitField';
import { FilterPills } from '../components/dash/FilterPills';
import { SettingsItemRow } from '../components/dash/SettingsItemRow';
import { SettingsSection } from '../components/dash/SettingsSection';
import { StatusBadge } from '../components/dash/StatusBadge';
import { toast } from '../components/ui/sonner';
import { useAppearance } from '../hooks/useAppearance';
import type { Appearance } from '../hooks/useAppearance';
import { trans } from '../lib/i18n';

const members = [
    { name: 'Alex Morgan', email: 'alex@example.com', role: 'Owner' },
    { name: 'Sam Lee', email: 'sam@example.com', role: 'Admin' },
    { name: 'Priya Shah', email: 'priya@example.com', role: 'Member' },
];

const fieldLabel = 'text-[13px]/5 font-medium tracking-[-0.01em] text-fg-primary';

function save(): void {
    toast.success(trans('Saved'));
}

export function SettingsPage() {
    const { appearance, setAppearance } = useAppearance();
    const [name, setName] = useState('Acme');
    const [email, setEmail] = useState('alex@example.com');
    const [retention, setRetention] = useState<string | number | null>(30);
    const [weekly, setWeekly] = useState(true);
    const [product, setProduct] = useState(false);

    const themes: { value: Appearance; label: string }[] = [
        { value: 'light', label: trans('Light') },
        { value: 'dark', label: trans('Dark') },
        { value: 'system', label: trans('System') },
    ];

    return (
        <>
            <DashHeader crumbs={[{ label: trans('Settings') }]} />

            <div className="mx-auto w-full max-w-3xl px-4 pb-10 sm:px-8">
                <SettingsSection
                    icon="settings-fill"
                    title={trans('General')}
                    description={trans('How the workspace appears to everyone in it.')}
                    padded={false}
                    footer={
                        <>
                            <span className="grow" />
                            <DashButton variant="primary" label={trans('Save')} onClick={save} />
                        </>
                    }
                >
                    <form
                        className="dash-card-row"
                        onSubmit={(event) => {
                            event.preventDefault();
                            save();
                        }}
                    >
                        <label htmlFor="name" className={fieldLabel}>
                            {trans('Name')}
                        </label>
                        <div className="dash-field">
                            <input id="name" value={name} onChange={(event) => setName(event.target.value)} required maxLength={255} />
                        </div>
                    </form>
                    <div className="dash-card-row">
                        <label htmlFor="email" className={fieldLabel}>
                            {trans('Billing email')}
                        </label>
                        <div className="dash-field">
                            <input id="email" value={email} onChange={(event) => setEmail(event.target.value)} type="email" />
                        </div>
                        <p className="text-[12.5px]/[18px] tracking-[-0.005em] text-fg-tertiary">{trans('Invoices and receipts go here.')}</p>
                    </div>
                    <div className="dash-card-row">
                        <label htmlFor="retention" className={fieldLabel}>
                            {trans('Keep logs for')}
                        </label>
                        <DashUnitField id="retention" value={retention} onValueChange={setRetention} unit={trans('days')} digits={3} />
                    </div>
                </SettingsSection>

                <SettingsSection icon="sliders" title={trans('Appearance')} description={trans('Light, dark, or follow your system.')}>
                    <FilterPills className="self-start" value={appearance} options={themes} label={trans('Theme')} onValueChange={setAppearance} />
                </SettingsSection>

                <SettingsSection icon="mail-fill" title={trans('Notifications')} padded={false}>
                    <SettingsItemRow
                        title={trans('Weekly summary')}
                        description={trans('A short email every Monday.')}
                        actions={<DashSwitch checked={weekly} onCheckedChange={setWeekly} label={trans('Weekly summary')} />}
                    />
                    <SettingsItemRow
                        title={trans('Product news')}
                        description={trans('New features, now and then.')}
                        actions={<DashSwitch checked={product} onCheckedChange={setProduct} label={trans('Product news')} />}
                    />
                </SettingsSection>

                <SettingsSection
                    icon="user-fill"
                    title={trans('Members')}
                    description={trans(':count people', { count: String(members.length) })}
                    padded={false}
                    actions={<DashButton size="sm" icon="user-plus" label={trans('Invite')} />}
                >
                    {members.map((member) => (
                        <SettingsItemRow
                            key={member.email}
                            title={member.name}
                            description={member.email}
                            lead={<DashAvatar name={member.name} size={30} />}
                            actions={<StatusBadge status="live" label={trans(member.role)} />}
                        />
                    ))}
                </SettingsSection>

                <SettingsSection icon="lock-fill" title={trans('Danger zone')} danger padded={false}>
                    <SettingsItemRow
                        title={trans('Delete workspace')}
                        description={trans('Everything in it goes for good.')}
                        actions={<DashButton variant="danger" label={trans('Delete workspace')} />}
                    />
                </SettingsSection>
            </div>
        </>
    );
}
