'use client';

import { Bell, Plus } from 'lucide-react';
import { useState } from 'react';
import { DashButton } from '../components/dash/DashButton';
import { DashCard, DashCardRow } from '../components/dash/DashCard';
import { DashCheckbox } from '../components/dash/DashCheckbox';
import { DashHeader } from '../components/dash/DashHeader';
import { DashSwitch } from '../components/dash/DashSwitch';
import { DashTray } from '../components/dash/DashTray';
import { EmptyArt } from '../components/dash/EmptyArt';
import { FilterPills } from '../components/dash/FilterPills';
import { GaugeDial } from '../components/dash/GaugeDial';
import { SearchWell } from '../components/dash/SearchWell';
import { SectionLabel } from '../components/dash/SectionLabel';
import { StatusBadge } from '../components/dash/StatusBadge';
import { ToolbarButton } from '../components/dash/ToolbarButton';
import { UsageMeter } from '../components/dash/UsageMeter';
import { FilledIcon } from '../components/icons/FilledIcon';
import { filledIconNames } from '../components/icons/filledIcons';
import { Alert, AlertDescription, AlertTitle } from '../components/ui/alert';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Checkbox } from '../components/ui/checkbox';
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '../components/ui/dialog';
import { Input } from '../components/ui/input';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '../components/ui/input-otp';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '../components/ui/sheet';
import { Skeleton } from '../components/ui/skeleton';
import { toast } from '../components/ui/sonner';
import { Spinner } from '../components/ui/spinner';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../components/ui/tooltip';
import { trans } from '../lib/i18n';

const tones = ['blue', 'sky', 'green', 'teal', 'amber', 'red'] as const;

export function ComponentsPage() {
    const [pill, setPill] = useState<'day' | 'week' | 'month'>('week');
    const [search, setSearch] = useState('');
    const [on, setOn] = useState(true);
    const [checked, setChecked] = useState(true);
    const [otp, setOtp] = useState('');
    const [plan, setPlan] = useState('pro');

    return (
        <>
            <DashHeader crumbs={[{ label: trans('Components') }]} />

            <div className="flex min-w-0 flex-col gap-6 px-4 pt-7 pb-10 sm:px-8">
                <div>
                    <h1 className="text-[20px]/7 font-medium tracking-[-0.015em] text-fg-primary">{trans('Components')}</h1>
                    <p className="text-[13px]/5 text-fg-tertiary">
                        {trans('Every part of the kit, in one place. Switch to dark mode from the account menu to see both.')}
                    </p>
                </div>

                <DashTray icon="layers-fill" title={trans('Dashboard buttons and controls')} meta="components/dash">
                    <div className="flex flex-col gap-5 p-5">
                        <div className="flex flex-wrap items-center gap-2">
                            <DashButton variant="primary" icon={Plus} label={trans('Primary')} />
                            <DashButton label={trans('Secondary')} icon="copy" />
                            <DashButton variant="danger" label={trans('Danger')} />
                            <DashButton size="sm" label={trans('Small')} />
                            <DashButton label={trans('Loading')} loading />
                            <DashButton label={trans('Disabled')} disabled />
                            <DashButton icon="settings-fill" aria-label={trans('Settings')} />
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                            <SearchWell value={search} onValueChange={setSearch} placeholder={trans('Search')} width={220} shortcut="/" />
                            <FilterPills
                                value={pill}
                                onValueChange={setPill}
                                options={[
                                    { value: 'day', label: trans('Day') },
                                    { value: 'week', label: trans('Week'), count: 12 },
                                    { value: 'month', label: trans('Month') },
                                ]}
                            />
                            <ToolbarButton icon="filter-fill" label={trans('Filter')} />
                            <ToolbarButton icon="sort-fill" label={trans('Sort')} menu />
                            <DashSwitch checked={on} onCheckedChange={setOn} label={trans('Switch')} />
                            <DashCheckbox checked={checked} onCheckedChange={setChecked} label={trans('Checkbox')} />
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                            <StatusBadge status="live" />
                            <StatusBadge status="deploying" />
                            <StatusBadge status="pending" />
                            <StatusBadge status="down" />
                            <StatusBadge status="stopped" />
                        </div>
                        <div className="flex flex-wrap items-center gap-6">
                            <UsageMeter percent={24}>24%</UsageMeter>
                            <UsageMeter percent={67}>67%</UsageMeter>
                            <UsageMeter percent={91}>91%</UsageMeter>
                            <UsageMeter percent={50} quiet>
                                50% quiet
                            </UsageMeter>
                        </div>
                    </div>
                </DashTray>

                <DashTray icon="activity-fill" title={trans('Gauges')}>
                    <div className="flex flex-wrap gap-6 p-5">
                        {tones.map((tone, index) => (
                            <GaugeDial key={tone} value={15 + index * 15} readout={`${15 + index * 15}%`} label={tone} tone={tone} />
                        ))}
                    </div>
                </DashTray>

                <div className="grid gap-4 lg:grid-cols-2">
                    <DashCard
                        footer={
                            <>
                                <span className="grow" />
                                <DashButton variant="primary" label={trans('Save')} />
                            </>
                        }
                    >
                        <DashCardRow>
                            <span className="text-[13px]/5 font-medium text-fg-primary">{trans('Card with rows')}</span>
                            <span className="text-[12.5px]/[18px] text-fg-tertiary">{trans('DashCard holds DashCardRow pieces and an optional footer.')}</span>
                        </DashCardRow>
                        <DashCardRow>
                            <label className="text-[13px]/5 font-medium text-fg-primary" htmlFor="demo-field">
                                {trans('Field')}
                            </label>
                            <div className="dash-field">
                                <input id="demo-field" placeholder={trans('Type here')} />
                            </div>
                        </DashCardRow>
                    </DashCard>
                    <DashTray icon="folder-fill" title={trans('Empty state')}>
                        <div className="flex flex-col items-center px-6 py-8 text-center">
                            <EmptyArt kind="project-graph" className="max-w-full" />
                            <p className="mt-4 text-[13px]/5 text-fg-tertiary">{trans('Nothing here yet.')}</p>
                        </div>
                    </DashTray>
                </div>

                <DashTray icon="box" title={trans('Base kit')} meta="components/ui (shadcn/ui on Radix)">
                    <div className="flex flex-col gap-6 p-5">
                        <div className="flex flex-wrap items-center gap-2">
                            <Button>{trans('Default')}</Button>
                            <Button variant="secondary">{trans('Secondary')}</Button>
                            <Button variant="outline">{trans('Outline')}</Button>
                            <Button variant="ghost">{trans('Ghost')}</Button>
                            <Button variant="destructive">{trans('Destructive')}</Button>
                            <Button variant="link">{trans('Link')}</Button>
                            <Badge>{trans('Badge')}</Badge>
                            <Badge variant="secondary">{trans('Secondary')}</Badge>
                            <Badge variant="outline">{trans('Outline')}</Badge>
                            <Spinner />
                        </div>
                        <div className="grid gap-4 md:grid-cols-3">
                            <div className="flex flex-col gap-2">
                                <Label htmlFor="demo-input">{trans('Input')}</Label>
                                <Input id="demo-input" placeholder={trans('you@example.com')} />
                            </div>
                            <div className="flex flex-col gap-2">
                                <Label>{trans('Select')}</Label>
                                <Select value={plan} onValueChange={setPlan}>
                                    <SelectTrigger className="w-full">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="free">{trans('Free')}</SelectItem>
                                        <SelectItem value="pro">{trans('Pro')}</SelectItem>
                                        <SelectItem value="team">{trans('Team')}</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="flex flex-col gap-2">
                                <Label>{trans('One-time code')}</Label>
                                <InputOTP value={otp} onChange={setOtp} maxLength={6}>
                                    <InputOTPGroup>
                                        {Array.from({ length: 6 }, (_, index) => (
                                            <InputOTPSlot key={index} index={index} />
                                        ))}
                                    </InputOTPGroup>
                                </InputOTP>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <Checkbox id="terms" />
                            <Label htmlFor="terms">{trans('Accept the terms')}</Label>
                        </div>
                        <Alert>
                            <Bell className="size-4" />
                            <AlertTitle>{trans('Heads up')}</AlertTitle>
                            <AlertDescription>{trans('An alert for a short message on a page.')}</AlertDescription>
                        </Alert>
                        <div className="flex items-center gap-3">
                            <Skeleton className="size-10 rounded-full" />
                            <div className="flex flex-col gap-2">
                                <Skeleton className="h-3 w-48" />
                                <Skeleton className="h-3 w-32" />
                            </div>
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                            <Dialog>
                                <DialogTrigger asChild>
                                    <DashButton label={trans('Open dialog')} />
                                </DialogTrigger>
                                <DialogContent className="ds-modal font-ui sm:max-w-md">
                                    <DialogHeader>
                                        <DialogTitle>{trans('Rename item')}</DialogTitle>
                                        <DialogDescription>{trans('Pick a name people will recognise.')}</DialogDescription>
                                    </DialogHeader>
                                    <div className="dash-field">
                                        <input placeholder={trans('New name')} />
                                    </div>
                                    <DialogFooter>
                                        <DialogClose asChild>
                                            <DashButton label={trans('Cancel')} />
                                        </DialogClose>
                                        <DialogClose asChild>
                                            <DashButton variant="primary" label={trans('Rename')} />
                                        </DialogClose>
                                    </DialogFooter>
                                </DialogContent>
                            </Dialog>
                            <Sheet>
                                <SheetTrigger asChild>
                                    <DashButton label={trans('Open sheet')} />
                                </SheetTrigger>
                                <SheetContent className="font-ui">
                                    <SheetHeader>
                                        <SheetTitle>{trans('Details')}</SheetTitle>
                                        <SheetDescription>{trans('A side panel for more detail.')}</SheetDescription>
                                    </SheetHeader>
                                </SheetContent>
                            </Sheet>
                            <TooltipProvider>
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <DashButton label={trans('Hover for a tooltip')} />
                                    </TooltipTrigger>
                                    <TooltipContent>{trans('A tooltip')}</TooltipContent>
                                </Tooltip>
                            </TooltipProvider>
                            <DashButton
                                label={trans('Show a toast')}
                                onClick={() => toast.success(trans('Saved'), { description: trans('Your changes are live.') })}
                            />
                        </div>
                    </div>
                </DashTray>

                <DashTray icon="sparkle-fill" title={trans('Icons')} meta={trans(':count filled icons', { count: String(filledIconNames.length) })}>
                    <SectionLabel>{trans('FilledIcon name="…"')}</SectionLabel>
                    <div className="grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-1 p-3">
                        {filledIconNames.map((name) => (
                            <div key={name} className="flex items-center gap-2 rounded-[6px] px-2 py-1.5 text-[12px]/4 text-fg-tertiary hover:bg-surface-hover">
                                <FilledIcon name={name} className="text-fg-secondary" />
                                <span className="truncate">{name}</span>
                            </div>
                        ))}
                    </div>
                </DashTray>
            </div>
        </>
    );
}
