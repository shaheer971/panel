<script setup lang="ts">
import { Plus } from '@lucide/vue';
import { computed } from 'vue';
import BarChart from '@/components/dash/BarChart.vue';
import DashButton from '@/components/dash/DashButton.vue';
import DashHeader from '@/components/dash/DashHeader.vue';
import DashTray from '@/components/dash/DashTray.vue';
import Notice from '@/components/dash/Notice.vue';
import StatGrid from '@/components/dash/StatGrid.vue';
import type { Stat } from '@/components/dash/StatGrid.vue';
import StatusBadge from '@/components/dash/StatusBadge.vue';
import { activity, items } from '@/data';
import { trans } from '@/lib/i18n';

const live = items.filter((item) => item.status === 'live').length;
const down = items.filter((item) => item.status === 'down');

const stats = computed<Stat[]>(() => [
    { key: 'items', label: trans('Items'), icon: 'machines-fill', value: String(items.length), suffix: trans('total'), foot: trans(':count live', { count: String(live) }), dot: 'live', href: '/items' },
    { key: 'down', label: trans('Down'), icon: 'monitors-fill', value: String(down.length), foot: trans('Needs a look'), dot: down.length ? 'down' : 'live' },
    { key: 'usage', label: trans('Average usage'), icon: 'activity-fill', value: `${Math.round(items.reduce((sum, item) => sum + item.usage, 0) / items.length)}%`, foot: trans('across every item') },
    { key: 'members', label: trans('Members'), icon: 'user-fill', value: '5', foot: trans('2 invites pending'), dot: 'pending' },
]);

const busiest = [...items].sort((a, b) => b.usage - a.usage).slice(0, 5).map((item) => ({ key: item.id, label: item.name, value: item.usage, href: `/items/${item.id}` }));
</script>

<template>
    <DashHeader :crumbs="[{ label: $t('Home') }]">
        <template #actions>
            <DashButton icon="download" :label="$t('Export')" class="max-sm:hidden!" />
            <DashButton variant="primary" :icon="Plus" :label="$t('New item')" />
        </template>
    </DashHeader>

    <div class="@container flex min-w-0 flex-col gap-6 px-4 pt-7 pb-8 sm:px-8">
        <div class="flex min-w-0 flex-col gap-1">
            <h1 class="truncate text-[20px]/7 font-medium tracking-[-0.015em] text-fg-primary">{{ $t('Good morning, Alex') }}</h1>
            <p class="text-[13px]/5 tracking-[-0.005em] text-fg-tertiary">{{ $t('Here’s how things are going. 1 thing needs a look.') }}</p>
        </div>

        <div class="flex min-w-0 flex-col gap-3">
            <Notice href="/components" :title="$t('New: the components page')" :detail="$t('Every part of the UI kit on one page')" :action="$t('Take a look')" />

            <DashTray icon="house-fill" :title="$t('Overview')" meta="live">
                <StatGrid :stats="stats" />
            </DashTray>

            <div class="grid min-w-0 gap-3 @4xl:grid-cols-[3fr_2fr]">
                <DashTray icon="info-fill" :title="$t('Needs a look')" :meta="String(down.length)">
                    <template #actions>
                        <RouterLink to="/items" class="flex items-center gap-1 text-[13px]/5 text-fg-tertiary hover:text-fg-primary">{{ $t('View all') }}</RouterLink>
                    </template>
                    <ul>
                        <li v-for="item in down" :key="item.id" class="flex items-center gap-3 border-b-[0.5px] border-edge-row px-4 py-3 last:border-b-0">
                            <span class="size-1.5 shrink-0 rounded-full bg-status-down" aria-hidden="true" />
                            <span class="flex min-w-0 flex-1 flex-col">
                                <span class="truncate text-[13px]/5 font-medium text-fg-primary">{{ $t(':name is down', { name: item.name }) }}</span>
                                <span class="text-[12px]/4 text-fg-tertiary">{{ $t('Checks are failing.') }}</span>
                            </span>
                            <DashButton size="sm" :label="$t('Open')" :href="`/items/${item.id}`" />
                        </li>
                    </ul>
                </DashTray>
                <DashTray icon="machines-fill" :title="$t('Top 5 by usage')" meta="now">
                    <BarChart :bars="busiest" />
                </DashTray>
            </div>

            <DashTray icon="history" :title="$t('Recent activity')">
                <ul>
                    <li v-for="entry in activity.slice(0, 4)" :key="entry.id" class="flex items-center gap-3 border-b-[0.5px] border-edge-row px-4 py-3 text-[13px]/5 last:border-b-0">
                        <StatusBadge status="live" :label="entry.what" />
                        <span class="min-w-0 flex-1 truncate text-fg-secondary"><span class="font-medium text-fg-primary">{{ entry.who }}</span> {{ entry.what }} {{ entry.target }}</span>
                        <span class="shrink-0 text-[12px]/4 text-fg-muted">{{ entry.when }}</span>
                    </li>
                </ul>
            </DashTray>
        </div>
    </div>
</template>
