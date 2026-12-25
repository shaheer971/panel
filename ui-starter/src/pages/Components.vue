<script setup lang="ts">
import { Bell, Plus } from '@lucide/vue';
import { ref } from 'vue';
import { toast } from 'vue-sonner';
import DashButton from '@/components/dash/DashButton.vue';
import DashCard from '@/components/dash/DashCard.vue';
import DashCardRow from '@/components/dash/DashCardRow.vue';
import DashCheckbox from '@/components/dash/DashCheckbox.vue';
import DashHeader from '@/components/dash/DashHeader.vue';
import DashSwitch from '@/components/dash/DashSwitch.vue';
import DashTray from '@/components/dash/DashTray.vue';
import EmptyArt from '@/components/dash/EmptyArt.vue';
import FilterPills from '@/components/dash/FilterPills.vue';
import GaugeDial from '@/components/dash/GaugeDial.vue';
import SearchWell from '@/components/dash/SearchWell.vue';
import SectionLabel from '@/components/dash/SectionLabel.vue';
import StatusBadge from '@/components/dash/StatusBadge.vue';
import ToolbarButton from '@/components/dash/ToolbarButton.vue';
import UsageMeter from '@/components/dash/UsageMeter.vue';
import FilledIcon from '@/components/icons/FilledIcon.vue';
import { filledIconNames } from '@/components/icons/filledIcons';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Skeleton } from '@/components/ui/skeleton';
import { Spinner } from '@/components/ui/spinner';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

const pill = ref<'day' | 'week' | 'month'>('week');
const search = ref('');
const on = ref(true);
const checked = ref(true);
const otp = ref('');
const plan = ref('pro');
const tones = ['blue', 'sky', 'green', 'teal', 'amber', 'red'] as const;
</script>

<template>
    <DashHeader :crumbs="[{ label: $t('Components') }]" />

    <div class="flex min-w-0 flex-col gap-6 px-4 pt-7 pb-10 sm:px-8">
        <div>
            <h1 class="text-[20px]/7 font-medium tracking-[-0.015em] text-fg-primary">{{ $t('Components') }}</h1>
            <p class="text-[13px]/5 text-fg-tertiary">{{ $t('Every part of the kit, in one place. Switch to dark mode from the account menu to see both.') }}</p>
        </div>

        <DashTray icon="layers-fill" :title="$t('Dashboard buttons and controls')" meta="components/dash">
            <div class="flex flex-col gap-5 p-5">
                <div class="flex flex-wrap items-center gap-2">
                    <DashButton variant="primary" :icon="Plus" :label="$t('Primary')" />
                    <DashButton :label="$t('Secondary')" icon="copy" />
                    <DashButton variant="danger" :label="$t('Danger')" />
                    <DashButton size="sm" :label="$t('Small')" />
                    <DashButton :label="$t('Loading')" loading />
                    <DashButton :label="$t('Disabled')" disabled />
                    <DashButton icon="settings-fill" :aria-label="$t('Settings')" />
                </div>
                <div class="flex flex-wrap items-center gap-2">
                    <SearchWell v-model="search" :placeholder="$t('Search')" :width="220" shortcut="/" />
                    <FilterPills v-model="pill" :options="[{ value: 'day', label: $t('Day') }, { value: 'week', label: $t('Week'), count: 12 }, { value: 'month', label: $t('Month') }]" />
                    <ToolbarButton icon="filter-fill" :label="$t('Filter')" />
                    <ToolbarButton icon="sort-fill" :label="$t('Sort')" menu />
                    <DashSwitch v-model="on" :label="$t('Switch')" />
                    <DashCheckbox v-model="checked" :label="$t('Checkbox')" />
                </div>
                <div class="flex flex-wrap items-center gap-2">
                    <StatusBadge status="live" />
                    <StatusBadge status="deploying" />
                    <StatusBadge status="pending" />
                    <StatusBadge status="down" />
                    <StatusBadge status="stopped" />
                </div>
                <div class="flex flex-wrap items-center gap-6">
                    <UsageMeter :percent="24">24%</UsageMeter>
                    <UsageMeter :percent="67">67%</UsageMeter>
                    <UsageMeter :percent="91">91%</UsageMeter>
                    <UsageMeter :percent="50" quiet>50% quiet</UsageMeter>
                </div>
            </div>
        </DashTray>

        <DashTray icon="activity-fill" :title="$t('Gauges')">
            <div class="flex flex-wrap gap-6 p-5">
                <GaugeDial v-for="(tone, index) in tones" :key="tone" :value="15 + index * 15" :readout="`${15 + index * 15}%`" :label="tone" :tone="tone" />
            </div>
        </DashTray>

        <div class="grid gap-4 lg:grid-cols-2">
            <DashCard>
                <DashCardRow>
                    <span class="text-[13px]/5 font-medium text-fg-primary">{{ $t('Card with rows') }}</span>
                    <span class="text-[12.5px]/[18px] text-fg-tertiary">{{ $t('DashCard holds DashCardRow pieces and an optional footer.') }}</span>
                </DashCardRow>
                <DashCardRow>
                    <label class="text-[13px]/5 font-medium text-fg-primary" for="demo-field">{{ $t('Field') }}</label>
                    <div class="dash-field"><input id="demo-field" :placeholder="$t('Type here')" /></div>
                </DashCardRow>
                <template #footer>
                    <span class="grow" />
                    <DashButton variant="primary" :label="$t('Save')" />
                </template>
            </DashCard>
            <DashTray icon="folder-fill" :title="$t('Empty state')">
                <div class="flex flex-col items-center px-6 py-8 text-center">
                    <EmptyArt kind="project-graph" class="max-w-full" />
                    <p class="mt-4 text-[13px]/5 text-fg-tertiary">{{ $t('Nothing here yet.') }}</p>
                </div>
            </DashTray>
        </div>

        <DashTray icon="box" :title="$t('Base kit')" meta="components/ui (shadcn-vue on reka-ui)">
            <div class="flex flex-col gap-6 p-5">
                <div class="flex flex-wrap items-center gap-2">
                    <Button>{{ $t('Default') }}</Button>
                    <Button variant="secondary">{{ $t('Secondary') }}</Button>
                    <Button variant="outline">{{ $t('Outline') }}</Button>
                    <Button variant="ghost">{{ $t('Ghost') }}</Button>
                    <Button variant="destructive">{{ $t('Destructive') }}</Button>
                    <Button variant="link">{{ $t('Link') }}</Button>
                    <Badge>{{ $t('Badge') }}</Badge>
                    <Badge variant="secondary">{{ $t('Secondary') }}</Badge>
                    <Badge variant="outline">{{ $t('Outline') }}</Badge>
                    <Spinner />
                </div>
                <div class="grid gap-4 md:grid-cols-3">
                    <div class="flex flex-col gap-2">
                        <Label for="demo-input">{{ $t('Input') }}</Label>
                        <Input id="demo-input" :placeholder="$t('you@example.com')" />
                    </div>
                    <div class="flex flex-col gap-2">
                        <Label>{{ $t('Select') }}</Label>
                        <Select v-model="plan">
                            <SelectTrigger class="w-full"><SelectValue /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="free">{{ $t('Free') }}</SelectItem>
                                <SelectItem value="pro">{{ $t('Pro') }}</SelectItem>
                                <SelectItem value="team">{{ $t('Team') }}</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div class="flex flex-col gap-2">
                        <Label>{{ $t('One-time code') }}</Label>
                        <InputOTP v-model="otp" :maxlength="6">
                            <InputOTPGroup>
                                <InputOTPSlot v-for="index in 6" :key="index" :index="index - 1" />
                            </InputOTPGroup>
                        </InputOTP>
                    </div>
                </div>
                <div class="flex items-center gap-2"><Checkbox id="terms" /><Label for="terms">{{ $t('Accept the terms') }}</Label></div>
                <Alert>
                    <Bell class="size-4" />
                    <AlertTitle>{{ $t('Heads up') }}</AlertTitle>
                    <AlertDescription>{{ $t('An alert for a short message on a page.') }}</AlertDescription>
                </Alert>
                <div class="flex items-center gap-3">
                    <Skeleton class="size-10 rounded-full" />
                    <div class="flex flex-col gap-2"><Skeleton class="h-3 w-48" /><Skeleton class="h-3 w-32" /></div>
                </div>
                <div class="flex flex-wrap items-center gap-2">
                    <Dialog>
                        <DialogTrigger as-child><DashButton :label="$t('Open dialog')" /></DialogTrigger>
                        <DialogContent class="ds-modal font-ui sm:max-w-md">
                            <DialogHeader>
                                <DialogTitle>{{ $t('Rename item') }}</DialogTitle>
                                <DialogDescription>{{ $t('Pick a name people will recognise.') }}</DialogDescription>
                            </DialogHeader>
                            <div class="dash-field"><input :placeholder="$t('New name')" /></div>
                            <DialogFooter>
                                <DialogClose as-child><DashButton :label="$t('Cancel')" /></DialogClose>
                                <DialogClose as-child><DashButton variant="primary" :label="$t('Rename')" /></DialogClose>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                    <Sheet>
                        <SheetTrigger as-child><DashButton :label="$t('Open sheet')" /></SheetTrigger>
                        <SheetContent class="font-ui">
                            <SheetHeader>
                                <SheetTitle>{{ $t('Details') }}</SheetTitle>
                                <SheetDescription>{{ $t('A side panel for more detail.') }}</SheetDescription>
                            </SheetHeader>
                        </SheetContent>
                    </Sheet>
                    <TooltipProvider>
                        <Tooltip>
                            <TooltipTrigger as-child><DashButton :label="$t('Hover for a tooltip')" /></TooltipTrigger>
                            <TooltipContent>{{ $t('A tooltip') }}</TooltipContent>
                        </Tooltip>
                    </TooltipProvider>
                    <DashButton :label="$t('Show a toast')" @click="toast.success($t('Saved'), { description: $t('Your changes are live.') })" />
                </div>
            </div>
        </DashTray>

        <DashTray icon="sparkle-fill" :title="$t('Icons')" :meta="$t(':count filled icons', { count: String(filledIconNames.length) })">
            <SectionLabel>{{ $t('FilledIcon name="…"') }}</SectionLabel>
            <div class="grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-1 p-3">
                <div v-for="name in filledIconNames" :key="name" class="flex items-center gap-2 rounded-[6px] px-2 py-1.5 text-[12px]/4 text-fg-tertiary hover:bg-surface-hover">
                    <FilledIcon :name="name" class="text-fg-secondary" />
                    <span class="truncate">{{ name }}</span>
                </div>
            </div>
        </DashTray>
    </div>
</template>
