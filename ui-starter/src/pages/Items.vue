<script setup lang="ts">
import { Check, Ellipsis, Plus, X } from '@lucide/vue';
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';
import DashButton from '@/components/dash/DashButton.vue';
import DashCheckbox from '@/components/dash/DashCheckbox.vue';
import DashHeader from '@/components/dash/DashHeader.vue';
import DashTab from '@/components/dash/DashTab.vue';
import DashTable from '@/components/dash/DashTable.vue';
import DashTabs from '@/components/dash/DashTabs.vue';
import DashTd from '@/components/dash/DashTd.vue';
import DashTh from '@/components/dash/DashTh.vue';
import DashTr from '@/components/dash/DashTr.vue';
import EmptyArt from '@/components/dash/EmptyArt.vue';
import FilterPills from '@/components/dash/FilterPills.vue';
import SearchWell from '@/components/dash/SearchWell.vue';
import StatusBadge from '@/components/dash/StatusBadge.vue';
import TablePagination from '@/components/dash/TablePagination.vue';
import ToolbarButton from '@/components/dash/ToolbarButton.vue';
import UsageMeter from '@/components/dash/UsageMeter.vue';
import FilledIcon from '@/components/icons/FilledIcon.vue';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { usePagination } from '@/composables/usePagination';
import { items } from '@/data';
import type { Item } from '@/data';
import { trans } from '@/lib/i18n';

const router = useRouter();

type Env = 'all' | Item['environment'];
const environment = ref<Env>('all');
const search = ref('');
const status = ref<'all' | 'live' | 'problems'>('all');
const sort = ref<'name' | 'usage' | 'storage'>('name');
const sortDir = ref<'asc' | 'desc'>('asc');
const selected = ref<number[]>([]);

const tabs = computed(() =>
    (['all', 'production', 'staging', 'development'] as Env[]).map((value) => ({
        value,
        label: value === 'all' ? trans('All items') : trans(value.charAt(0).toUpperCase() + value.slice(1)),
        count: value === 'all' ? items.length : items.filter((item) => item.environment === value).length,
    })),
);

const rows = computed(() => {
    const q = search.value.trim().toLowerCase();
    const list = items.filter(
        (item) =>
            (environment.value === 'all' || item.environment === environment.value) &&
            (status.value === 'all' || (status.value === 'live' ? item.status === 'live' : item.status !== 'live')) &&
            (!q || item.name.includes(q) || item.owner.toLowerCase().includes(q)),
    );
    const factor = sortDir.value === 'asc' ? 1 : -1;
    return [...list].sort((a, b) => (sort.value === 'name' ? a.name.localeCompare(b.name) : a[sort.value] - b[sort.value]) * factor);
});

const statusPills = computed(() => [
    { value: 'all' as const, label: trans('All'), count: items.length },
    { value: 'live' as const, label: trans('Live'), count: items.filter((i) => i.status === 'live').length },
    { value: 'problems' as const, label: trans('Problems'), count: items.filter((i) => i.status !== 'live').length },
]);

const { page, pageSize, pages, paged, total } = usePagination(rows, 'items', [search, status, environment, sort, sortDir]);

const allSelected = computed({
    get: () => paged.value.length > 0 && paged.value.every((item) => selected.value.includes(item.id)),
    set: (value: boolean) => (selected.value = value ? paged.value.map((item) => item.id) : []),
});
const someSelected = computed(() => selected.value.length > 0 && !allSelected.value);

function toggle(id: number, value: boolean): void {
    selected.value = value ? [...selected.value, id] : selected.value.filter((x) => x !== id);
}

function sortBy(column: 'name' | 'usage' | 'storage'): void {
    if (sort.value === column) sortDir.value = sortDir.value === 'asc' ? 'desc' : 'asc';
    else ((sort.value = column), (sortDir.value = 'asc'));
}

const sortLabels = { name: 'Name', usage: 'Usage', storage: 'Storage' } as const;
</script>

<template>
    <DashHeader :crumbs="[{ label: $t('Items') }]">
        <template #actions>
            <DashButton icon="download" :label="$t('Export')" class="max-sm:hidden!" />
            <DashButton variant="primary" :icon="Plus" :label="$t('New item')" />
        </template>
    </DashHeader>

    <DashTabs>
        <DashTab
            v-for="tab in tabs"
            :key="tab.value"
            :label="tab.label"
            :icon="tab.value === 'all' ? 'layers-fill' : 'branch-fill'"
            :active="environment === tab.value"
            @click="environment = tab.value"
        >
            <template #suffix>
                <span class="ml-0.5 text-fg-faint tabular-nums">{{ tab.count }}</span>
            </template>
        </DashTab>
    </DashTabs>

    <div class="flex min-h-14 flex-wrap items-center gap-2 px-5 py-3">
        <SearchWell v-model="search" :placeholder="$t('Search items')" :width="260" class="max-sm:w-full!" />
        <FilterPills v-model="status" :options="statusPills" :label="$t('Status')" />
        <DropdownMenu>
            <DropdownMenuTrigger as-child>
                <ToolbarButton icon="sort-fill" :label="$t('Sort: :by', { by: $t(sortLabels[sort]) })" menu />
            </DropdownMenuTrigger>
            <DropdownMenuContent class="ds-modal min-w-40 font-ui" align="start">
                <DropdownMenuLabel class="text-[11.5px]/4 font-medium text-fg-muted">{{ $t('Sort by') }}</DropdownMenuLabel>
                <DropdownMenuItem v-for="(label, key) in sortLabels" :key="key" @select="sort = key">
                    {{ $t(label) }}
                    <Check v-if="sort === key" class="ml-auto size-3.5" />
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
        <div v-if="selected.length" class="flex items-center gap-2 pl-2">
            <span class="text-[12px]/4 text-fg-muted tabular-nums">{{ $t(':count selected', { count: String(selected.length) }) }}</span>
            <ToolbarButton icon="tag-fill" :label="$t('Tag')" />
            <ToolbarButton icon="archive" :label="$t('Archive')" />
            <button
                type="button"
                class="flex size-7 cursor-pointer items-center justify-center rounded-md text-fg-muted hover:bg-surface-hover hover:text-fg-primary"
                :aria-label="$t('Clear selection')"
                @click="selected = []"
            >
                <X class="size-3.5" :stroke-width="1.75" />
            </button>
        </div>
        <span class="grow" />
        <span class="flex items-center gap-2 text-[12px]/4 whitespace-nowrap text-fg-muted max-md:hidden">
            <span class="size-1.5 rounded-full bg-status-live" aria-hidden="true" />
            {{ $t('Live, updated just now') }}
        </span>
    </div>

    <div v-if="rows.length === 0" class="flex flex-col items-center justify-center px-6 py-16 text-center">
        <EmptyArt kind="drop" />
        <h2 class="mt-6 text-[15px]/6 font-medium tracking-[-0.01em] text-fg-primary">{{ $t('Nothing matches') }}</h2>
        <p class="mt-1 max-w-sm text-[13px]/5 text-pretty text-fg-tertiary">{{ $t('Try another search, or clear the filters.') }}</p>
        <DashButton class="mt-5" :label="$t('Clear filters')" @click="(search = ''), (status = 'all'), (environment = 'all')" />
    </div>

    <template v-else>
        <DashTable class="border-t-[0.5px] border-edge-tabs">
            <template #head>
                <DashTh :width="200" first sortable :sort-dir="sort === 'name' ? sortDir : null" @sort="sortBy('name')">
                    <template #lead>
                        <span class="-mr-1 flex items-center gap-2" @click.stop>
                            <DashCheckbox v-model="allSelected" :indeterminate="someSelected" :label="$t('Select all')" />
                        </span>
                    </template>
                    {{ $t('Name') }}
                </DashTh>
                <DashTh icon="activity-fill" :width="130">{{ $t('Status') }}</DashTh>
                <DashTh icon="branch-fill" :width="130">{{ $t('Environment') }}</DashTh>
                <DashTh icon="user-fill" :width="150">{{ $t('Owner') }}</DashTh>
                <DashTh icon="globe-fill" :width="130">{{ $t('Region') }}</DashTh>
                <DashTh icon="monitors-fill" :width="120" sortable :sort-dir="sort === 'usage' ? sortDir : null" @sort="sortBy('usage')">{{ $t('Usage') }}</DashTh>
                <DashTh icon="database-fill" :width="120" sortable :sort-dir="sort === 'storage' ? sortDir : null" @sort="sortBy('storage')">{{ $t('Storage') }}</DashTh>
                <DashTh icon="history" :width="130">{{ $t('Updated') }}</DashTh>
                <DashTh fill class="border-r-0!"><span class="sr-only">{{ $t('Actions') }}</span></DashTh>
            </template>
            <DashTr v-for="item in paged" :key="item.id" clickable :selected="selected.includes(item.id)" @click="router.push(`/items/${item.id}`)">
                <DashTd first>
                    <template #lead>
                        <DashCheckbox :model-value="selected.includes(item.id)" :label="$t('Select :name', { name: item.name })" @update:model-value="(value) => toggle(item.id, value)" />
                    </template>
                    <FilledIcon name="server" class="text-fg-muted" />
                    <span class="truncate font-medium tracking-[-0.01em] text-fg-primary">{{ item.name }}</span>
                </DashTd>
                <DashTd><StatusBadge :status="item.status" /></DashTd>
                <DashTd><span class="capitalize">{{ $t(item.environment) }}</span></DashTd>
                <DashTd>{{ item.owner }}</DashTd>
                <DashTd>{{ item.region }}</DashTd>
                <DashTd><UsageMeter :percent="item.usage">{{ item.usage }}%</UsageMeter></DashTd>
                <DashTd><span class="tabular-nums">{{ item.storage }} MB</span></DashTd>
                <DashTd><span class="text-fg-muted">{{ item.updated }}</span></DashTd>
                <DashTd class="border-r-0!">
                    <DropdownMenu>
                        <DropdownMenuTrigger
                            class="ml-auto flex size-7 cursor-pointer items-center justify-center rounded-md text-fg-muted hover:bg-surface-hover hover:text-fg-primary"
                            :aria-label="$t('Actions for :name', { name: item.name })"
                            @click.stop
                        >
                            <Ellipsis class="size-4" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent class="ds-modal min-w-40 font-ui" align="end">
                            <DropdownMenuItem @select="router.push(`/items/${item.id}`)">{{ $t('Open') }}</DropdownMenuItem>
                            <DropdownMenuItem>{{ $t('Rename') }}</DropdownMenuItem>
                            <DropdownMenuItem>{{ $t('Duplicate') }}</DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem variant="destructive">{{ $t('Delete') }}</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </DashTd>
            </DashTr>
        </DashTable>
        <TablePagination v-model:page="page" v-model:page-size="pageSize" :total="total" :pages="pages" />
    </template>
</template>
