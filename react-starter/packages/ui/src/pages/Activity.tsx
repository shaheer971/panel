'use client';

import { useState } from 'react';
import { DashAvatar } from '../components/dash/DashAvatar';
import { DashButton } from '../components/dash/DashButton';
import { DashHeader } from '../components/dash/DashHeader';
import { DashTable } from '../components/dash/DashTable';
import { DashTd } from '../components/dash/DashTd';
import { DashTh } from '../components/dash/DashTh';
import { DashTr } from '../components/dash/DashTr';
import { SearchWell } from '../components/dash/SearchWell';
import { activity } from '../data';
import { trans } from '../lib/i18n';

export function ActivityPage() {
    const [search, setSearch] = useState('');
    const rows = activity.filter((e) => `${e.who} ${e.what} ${e.target}`.toLowerCase().includes(search.toLowerCase()));

    return (
        <>
            <DashHeader crumbs={[{ label: trans('Activity') }]} actions={<DashButton icon="download" label={trans('Export CSV')} />} />
            <div className="flex min-h-14 items-center gap-2 px-5 py-3">
                <SearchWell value={search} onValueChange={setSearch} placeholder={trans('Search activity')} width={260} />
            </div>
            <DashTable
                className="border-t-[0.5px] border-edge-tabs"
                head={
                    <>
                        <DashTh icon="user-fill" width={200} first>
                            {trans('Who')}
                        </DashTh>
                        <DashTh icon="activity-fill" width={320}>
                            {trans('What')}
                        </DashTh>
                        <DashTh icon="history" fill className="border-r-0!">
                            {trans('When')}
                        </DashTh>
                    </>
                }
            >
                {rows.map((entry) => (
                    <DashTr key={entry.id}>
                        <DashTd first>
                            <DashAvatar name={entry.who} /> <span className="font-medium text-fg-primary">{entry.who}</span>
                        </DashTd>
                        <DashTd>
                            {entry.what} <span className="text-fg-primary">{entry.target}</span>
                        </DashTd>
                        <DashTd className="border-r-0!">
                            <span className="text-fg-muted">{entry.when}</span>
                        </DashTd>
                    </DashTr>
                ))}
            </DashTable>
        </>
    );
}
