<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRoute } from 'vue-router';
import DashButton from '@/components/dash/DashButton.vue';
import DashHeader from '@/components/dash/DashHeader.vue';
import DashSwitch from '@/components/dash/DashSwitch.vue';
import DashTab from '@/components/dash/DashTab.vue';
import DashTabs from '@/components/dash/DashTabs.vue';
import DashTray from '@/components/dash/DashTray.vue';
import GaugeDial from '@/components/dash/GaugeDial.vue';
import SettingsItemRow from '@/components/dash/SettingsItemRow.vue';
import StatusBadge from '@/components/dash/StatusBadge.vue';
import FilledIcon from '@/components/icons/FilledIcon.vue';
import type { FilledIconName } from '@/components/icons/filledIcons';
import { activity, items } from '@/data';

const route = useRoute();
const item = computed(() => items.find((i) => i.id === Number(route.params.id)) ?? items[0]!);

type Tab = 'overview' | 'activity' | 'settings';
const tab = ref<Tab>('overview');
const tabs: { value: Tab; label: string; icon: FilledIconName }[] = [
    { value: 'overview', label: 'Overview', icon: 'activity-fill' },
    { value: 'activity', label: 'Activity', icon: 'history' },
    { value: 'settings', label: 'Settings', icon: 'settings-fill' },
];

const alerts = ref(true);
const backups = ref(false);

const summary = computed(() => [
    { label: 'Owner', value: item.value.owner },
    { label: 'Region', value: item.value.region },
    { label: 'Environment', value: item.value.environment, capital: true },
    { label: 'Updated', value: item.value.updated },
    { label: 'Storage', value: `${item.value.storage} MB` },
    { label: 'ID', value: `itm_${String(item.value.id).padStart(6, '0')}`, mono: true },
]);

const rail: { icon: FilledIconName; label: string; value: string }[] = [
    { icon: 'layers-fill', label: 'Children', value: '4' },
    { icon: 'projects-fill', label: 'Projects', value: '2' },
    { icon: 'update-fill', label: 'Updates', value: 'Up to date' },
    { icon: 'file-fill', label: 'Logs', value: '' },
];
</script>

<template>
    <DashHeader :crumbs="[{ label: $t('Items'), href: '/items' }, { label: item.name, icon: 'server' }]">
        <template #actions>
            <DashButton icon="copy" :label="$t('Duplicate')" class="max-sm:hidden!" />
            <DashButton variant="primary" icon="upload-fill" :label="$t('Deploy')" />
        </template>
    </DashHeader>

    <div class="flex items-center gap-3 px-5 pt-5 pb-3">
        <h1 class="text-[20px]/7 font-medium tracking-[-0.015em] text-fg-primary">{{ item.name }}</h1>
        <StatusBadge :status="item.status" />
        <span class="grow" />
        <span class="rounded-[7px] border-[0.5px] border-edge-control px-2 py-0.5 text-[12px]/5 text-fg-secondary capitalize">{{ $t(item.environment) }}</span>
    </div>

    <DashTabs>
        <DashTab v-for="t in tabs" :key="t.value" :label="$t(t.label)" :icon="t.icon" :active="tab === t.value" @click="tab = t.value" />
    </DashTabs>

    <div v-if="tab === 'overview'" class="grid min-w-0 gap-4 p-4 sm:p-5 xl:grid-cols-[1fr_280px]">
        <div class="flex min-w-0 flex-col gap-4">
            <DashTray icon="table-fill" :title="$t('Summary')">
                <dl class="grid grid-cols-2 gap-x-6 gap-y-4 px-4 py-4 md:grid-cols-3">
                    <div v-for="field in summary" :key="field.label" class="flex min-w-0 flex-col gap-0.5">
                        <dt class="text-[12px]/4 text-fg-muted">{{ $t(field.label) }}</dt>
                        <dd class="truncate text-[13px]/5 text-fg-primary" :class="{ 'font-ui-mono': field.mono, capitalize: field.capital }">{{ field.value }}</dd>
                    </div>
                </dl>
            </DashTray>
            <DashTray icon="activity-fill" :title="$t('Live')">
                <div class="flex flex-wrap items-center gap-8 px-6 py-5">
                    <GaugeDial :value="item.usage" :readout="`${item.usage}%`" :label="$t('Usage')" :tone="item.usage >= 80 ? 'red' : item.usage >= 60 ? 'amber' : 'blue'" />
                    <GaugeDial :value="Math.min(100, item.storage / 10)" :readout="`${item.storage} MB`" :label="$t('Storage')" tone="teal" />
                    <dl class="grid min-w-48 flex-1 grid-cols-2 gap-x-6 gap-y-4 text-[13px]/5">
                        <div><dt class="text-[12px]/4 text-fg-muted">{{ $t('Requests') }}</dt><dd class="text-fg-primary tabular-nums">1,284/min</dd></div>
                        <div><dt class="text-[12px]/4 text-fg-muted">{{ $t('Errors') }}</dt><dd class="text-fg-primary tabular-nums">0.2%</dd></div>
                        <div><dt class="text-[12px]/4 text-fg-muted">{{ $t('Latency') }}</dt><dd class="text-fg-primary tabular-nums">84 ms</dd></div>
                        <div><dt class="text-[12px]/4 text-fg-muted">{{ $t('Up for') }}</dt><dd class="text-fg-primary">12 days</dd></div>
                    </dl>
                </div>
            </DashTray>
        </div>
        <aside class="flex flex-col gap-1">
            <h2 class="px-2 pb-1 text-[13px]/5 font-medium text-fg-primary">{{ $t('Related') }}</h2>
            <button
                v-for="row in rail"
                :key="row.label"
                type="button"
                class="flex h-9 cursor-pointer items-center gap-2.5 rounded-[8px] px-2 text-[13px]/5 text-fg-secondary hover:bg-surface-hover hover:text-fg-primary"
            >
                <FilledIcon :name="row.icon" class="text-fg-muted" />
                {{ $t(row.label) }}
                <FilledIcon name="chevron-right" :size="14" class="text-fg-faint" />
                <span class="ml-auto text-fg-muted">{{ row.value }}</span>
            </button>
        </aside>
    </div>

    <div v-else-if="tab === 'activity'" class="p-4 sm:p-5">
        <DashTray icon="history" :title="$t('Activity')" :meta="$t(':count events', { count: String(activity.length) })">
            <ol>
                <li v-for="entry in activity" :key="entry.id" class="flex items-center gap-3 border-b-[0.5px] border-edge-row px-4 py-3 text-[13px]/5 last:border-b-0">
                    <span class="size-1.5 shrink-0 rounded-full bg-dash-blue" aria-hidden="true" />
                    <span class="min-w-0 flex-1 truncate text-fg-secondary"><span class="font-medium text-fg-primary">{{ entry.who }}</span> {{ entry.what }} {{ entry.target }}</span>
                    <span class="shrink-0 text-[12px]/4 text-fg-muted">{{ entry.when }}</span>
                </li>
            </ol>
        </DashTray>
    </div>

    <div v-else class="max-w-3xl p-4 sm:p-5">
        <DashTray icon="settings-fill" :title="$t('Settings')">
            <SettingsItemRow :title="$t('Alerts')" :description="$t('Email the owner when this item goes down.')">
                <template #actions><DashSwitch v-model="alerts" :label="$t('Alerts')" /></template>
            </SettingsItemRow>
            <SettingsItemRow :title="$t('Nightly backups')" :description="$t('Keep a copy every night for 14 days.')">
                <template #actions><DashSwitch v-model="backups" :label="$t('Nightly backups')" /></template>
            </SettingsItemRow>
            <SettingsItemRow :title="$t('Delete this item')" :description="$t('It goes for good, with its history.')">
                <template #actions><DashButton variant="danger" :label="$t('Delete')" /></template>
            </SettingsItemRow>
        </DashTray>
    </div>
</template>
