'use client';

import { Check, Ellipsis, Plus, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { DashButton } from '../components/dash/DashButton';
import { DashCheckbox } from '../components/dash/DashCheckbox';
import { DashHeader } from '../components/dash/DashHeader';
import { DashTab } from '../components/dash/DashTab';
import { DashTable } from '../components/dash/DashTable';
import { DashTabs } from '../components/dash/DashTabs';
import { DashTd } from '../components/dash/DashTd';
import { DashTh } from '../components/dash/DashTh';
import { DashTr } from '../components/dash/DashTr';
import { EmptyArt } from '../components/dash/EmptyArt';
import { FilterPills } from '../components/dash/FilterPills';
import { SearchWell } from '../components/dash/SearchWell';
import { StatusBadge } from '../components/dash/StatusBadge';
import { TablePagination } from '../components/dash/TablePagination';
import { ToolbarButton } from '../components/dash/ToolbarButton';
import { UsageMeter } from '../components/dash/UsageMeter';
import { FilledIcon } from '../components/icons/FilledIcon';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '../components/ui/dropdown-menu';
import { items } from '../data';
import type { Item } from '../data';
import { usePagination } from '../hooks/usePagination';
import { trans } from '../lib/i18n';
import { useNavigate } from '../lib/navigation';

type Env = 'all' | Item['environment'];
type SortKey = 'name' | 'usage' | 'storage';

const sortLabels = { name: 'Name', usage: 'Usage', storage: 'Storage' } as const;

export function ItemsPage() {
    const navigate = useNavigate();
    const [environment, setEnvironment] = useState<Env>('all');
    const [search, setSearch] = useState('');
    const [status, setStatus] = useState<'all' | 'live' | 'problems'>('all');
    const [sort, setSort] = useState<SortKey>('name');
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
    const [selected, setSelected] = useState<number[]>([]);

    const tabs = (['all', 'production', 'staging', 'development'] as Env[]).map((value) => ({
        value,
        label: value === 'all' ? trans('All items') : trans(value.charAt(0).toUpperCase() + value.slice(1)),
        count: value === 'all' ? items.length : items.filter((item) => item.environment === value).length,
    }));

    const rows = useMemo(() => {
        const q = search.trim().toLowerCase();
        const list = items.filter(
            (item) =>
                (environment === 'all' || item.environment === environment) &&
                (status === 'all' || (status === 'live' ? item.status === 'live' : item.status !== 'live')) &&
                (!q || item.name.includes(q) || item.owner.toLowerCase().includes(q)),
        );
        const factor = sortDir === 'asc' ? 1 : -1;
        return [...list].sort((a, b) => (sort === 'name' ? a.name.localeCompare(b.name) : a[sort] - b[sort]) * factor);
    }, [search, environment, status, sort, sortDir]);

    const statusPills = [
        { value: 'all' as const, label: trans('All'), count: items.length },
        { value: 'live' as const, label: trans('Live'), count: items.filter((i) => i.status === 'live').length },
        { value: 'problems' as const, label: trans('Problems'), count: items.filter((i) => i.status !== 'live').length },
    ];

    const { page, setPage, pageSize, setPageSize, pages, paged, total } = usePagination(rows, 'items', [search, status, environment, sort, sortDir]);

    const allSelected = paged.length > 0 && paged.every((item) => selected.includes(item.id));
    const someSelected = selected.length > 0 && !allSelected;

    const toggle = (id: number, value: boolean) => setSelected((list) => (value ? [...list, id] : list.filter((x) => x !== id)));

    function sortBy(column: SortKey): void {
        if (sort === column) setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
        else {
            setSort(column);
            setSortDir('asc');
        }
    }

    return (
        <>
            <DashHeader
                crumbs={[{ label: trans('Items') }]}
                actions={
                    <>
                        <DashButton icon="download" label={trans('Export')} className="max-sm:hidden!" />
                        <DashButton variant="primary" icon={Plus} label={trans('New item')} />
                    </>
                }
            />

            <DashTabs>
                {tabs.map((tab) => (
                    <DashTab
                        key={tab.value}
                        label={tab.label}
                        icon={tab.value === 'all' ? 'layers-fill' : 'branch-fill'}
                        active={environment === tab.value}
                        onClick={() => setEnvironment(tab.value)}
                        suffix={<span className="ml-0.5 text-fg-faint tabular-nums">{tab.count}</span>}
                    />
                ))}
            </DashTabs>

            <div className="flex min-h-14 flex-wrap items-center gap-2 px-5 py-3">
                <SearchWell value={search} onValueChange={setSearch} placeholder={trans('Search items')} width={260} className="max-sm:w-full!" />
                <FilterPills value={status} onValueChange={setStatus} options={statusPills} label={trans('Status')} />
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <ToolbarButton icon="sort-fill" label={trans('Sort: :by', { by: trans(sortLabels[sort]) })} menu />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="ds-modal min-w-40 font-ui" align="start">
                        <DropdownMenuLabel className="text-[11.5px]/4 font-medium text-fg-muted">{trans('Sort by')}</DropdownMenuLabel>
                        {(Object.keys(sortLabels) as SortKey[]).map((key) => (
                            <DropdownMenuItem key={key} onSelect={() => setSort(key)}>
                                {trans(sortLabels[key])}
                                {sort === key && <Check className="ml-auto size-3.5" />}
                            </DropdownMenuItem>
                        ))}
                    </DropdownMenuContent>
                </DropdownMenu>
                {selected.length > 0 && (
                    <div className="flex items-center gap-2 pl-2">
                        <span className="text-[12px]/4 text-fg-muted tabular-nums">{trans(':count selected', { count: String(selected.length) })}</span>
                        <ToolbarButton icon="tag-fill" label={trans('Tag')} />
                        <ToolbarButton icon="archive" label={trans('Archive')} />
                        <button
                            type="button"
                            className="flex size-7 cursor-pointer items-center justify-center rounded-md text-fg-muted hover:bg-surface-hover hover:text-fg-primary"
                            aria-label={trans('Clear selection')}
                            onClick={() => setSelected([])}
                        >
                            <X className="size-3.5" strokeWidth={1.75} />
                        </button>
                    </div>
                )}
                <span className="grow" />
                <span className="flex items-center gap-2 text-[12px]/4 whitespace-nowrap text-fg-muted max-md:hidden">
                    <span className="size-1.5 rounded-full bg-status-live" aria-hidden="true" />
                    {trans('Live, updated just now')}
                </span>
            </div>

            {rows.length === 0 ? (
                <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
                    <EmptyArt kind="drop" />
                    <h2 className="mt-6 text-[15px]/6 font-medium tracking-[-0.01em] text-fg-primary">{trans('Nothing matches')}</h2>
                    <p className="mt-1 max-w-sm text-[13px]/5 text-pretty text-fg-tertiary">{trans('Try another search, or clear the filters.')}</p>
                    <DashButton
                        className="mt-5"
                        label={trans('Clear filters')}
                        onClick={() => {
                            setSearch('');
                            setStatus('all');
                            setEnvironment('all');
                        }}
                    />
                </div>
            ) : (
                <>
                    <DashTable
                        className="border-t-[0.5px] border-edge-tabs"
                        head={
                            <>
                                <DashTh
                                    width={200}
                                    first
                                    sortable
                                    sortDir={sort === 'name' ? sortDir : null}
                                    onSort={() => sortBy('name')}
                                    lead={
                                        <span className="-mr-1 flex items-center gap-2">
                                            <DashCheckbox
                                                checked={allSelected}
                                                onCheckedChange={(value) => setSelected(value ? paged.map((item) => item.id) : [])}
                                                indeterminate={someSelected}
                                                label={trans('Select all')}
                                            />
                                        </span>
                                    }
                                >
                                    {trans('Name')}
                                </DashTh>
                                <DashTh icon="activity-fill" width={130}>
                                    {trans('Status')}
                                </DashTh>
                                <DashTh icon="branch-fill" width={130}>
                                    {trans('Environment')}
                                </DashTh>
                                <DashTh icon="user-fill" width={150}>
                                    {trans('Owner')}
                                </DashTh>
                                <DashTh icon="globe-fill" width={130}>
                                    {trans('Region')}
                                </DashTh>
                                <DashTh icon="monitors-fill" width={120} sortable sortDir={sort === 'usage' ? sortDir : null} onSort={() => sortBy('usage')}>
                                    {trans('Usage')}
                                </DashTh>
                                <DashTh
                                    icon="database-fill"
                                    width={120}
                                    sortable
                                    sortDir={sort === 'storage' ? sortDir : null}
                                    onSort={() => sortBy('storage')}
                                >
                                    {trans('Storage')}
                                </DashTh>
                                <DashTh icon="history" width={130}>
                                    {trans('Updated')}
                                </DashTh>
                                <DashTh fill className="border-r-0!">
                                    <span className="sr-only">{trans('Actions')}</span>
                                </DashTh>
                            </>
                        }
                    >
                        {paged.map((item) => (
                            <DashTr key={item.id} clickable selected={selected.includes(item.id)} onClick={() => navigate(`/items/${item.id}`)}>
                                <DashTd
                                    first
                                    lead={
                                        <DashCheckbox
                                            checked={selected.includes(item.id)}
                                            label={trans('Select :name', { name: item.name })}
                                            onCheckedChange={(value) => toggle(item.id, value)}
                                        />
                                    }
                                >
                                    <FilledIcon name="server" className="text-fg-muted" />
                                    <span className="truncate font-medium tracking-[-0.01em] text-fg-primary">{item.name}</span>
                                </DashTd>
                                <DashTd>
                                    <StatusBadge status={item.status} />
                                </DashTd>
                                <DashTd>
                                    <span className="capitalize">{trans(item.environment)}</span>
                                </DashTd>
                                <DashTd>{item.owner}</DashTd>
                                <DashTd>{item.region}</DashTd>
                                <DashTd>
                                    <UsageMeter percent={item.usage}>{item.usage}%</UsageMeter>
                                </DashTd>
                                <DashTd>
                                    <span className="tabular-nums">{item.storage} MB</span>
                                </DashTd>
                                <DashTd>
                                    <span className="text-fg-muted">{item.updated}</span>
                                </DashTd>
                                <DashTd className="border-r-0!">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger
                                            className="ml-auto flex size-7 cursor-pointer items-center justify-center rounded-md text-fg-muted hover:bg-surface-hover hover:text-fg-primary"
                                            aria-label={trans('Actions for :name', { name: item.name })}
                                            onClick={(event) => event.stopPropagation()}
                                        >
                                            <Ellipsis className="size-4" />
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent
                                            className="ds-modal min-w-40 font-ui"
                                            align="end"
                                            onClick={(event) => event.stopPropagation()}
                                        >
                                            <DropdownMenuItem onSelect={() => navigate(`/items/${item.id}`)}>{trans('Open')}</DropdownMenuItem>
                                            <DropdownMenuItem>{trans('Rename')}</DropdownMenuItem>
                                            <DropdownMenuItem>{trans('Duplicate')}</DropdownMenuItem>
                                            <DropdownMenuSeparator />
                                            <DropdownMenuItem variant="destructive">{trans('Delete')}</DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </DashTd>
                            </DashTr>
                        ))}
                    </DashTable>
                    <TablePagination total={total} pages={pages} page={page} onPageChange={setPage} pageSize={pageSize} onPageSizeChange={setPageSize} />
                </>
            )}
        </>
    );
}
