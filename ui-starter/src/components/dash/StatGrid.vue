<script setup lang="ts">
import Link from '@/components/AppLink.vue';
import FilledIcon from '@/components/icons/FilledIcon.vue';
import type { FilledIconName } from '@/components/icons/filledIcons';

export type Stat = {
    key: string;
    label: string;
    icon: FilledIconName;
    value: string;
    suffix?: string;
    foot?: string;
    dot?: 'live' | 'down' | 'pending';
    href?: string;
};

const { stats } = defineProps<{ stats: Stat[] }>();

const dots = { live: 'bg-status-live', down: 'bg-status-down', pending: 'bg-status-pending' };
</script>

<template>
    <!-- Two columns on narrow containers, four on wide ones. Put it inside a DashTray. -->
    <div class="@container">
        <dl class="grid grid-cols-2 @3xl:grid-cols-4">
            <div
                v-for="stat in stats"
                :key="stat.key"
                class="relative flex min-w-0 flex-col border-[#e3e3e3] px-4 py-3.5 transition-colors hover:bg-surface-hover @max-3xl:odd:border-r-[0.5px] @3xl:not-last:border-r-[0.5px] dark:border-[#2a2a2a] @max-3xl:[&:nth-child(-n+2)]:border-b-[0.5px]"
            >
                <dt class="flex min-w-0 items-center gap-[7px] text-[13px]/5 tracking-[-0.005em] text-fg-secondary">
                    <FilledIcon :name="stat.icon" :size="14" class="text-fg-muted" />
                    <Link
                        v-if="stat.href"
                        :href="stat.href"
                        class="truncate after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-(--ds-ring)"
                        >{{ stat.label }}</Link
                    >
                    <span v-else class="truncate">{{ stat.label }}</span>
                </dt>
                <dd class="mt-2 flex min-w-0 items-baseline gap-[5px]">
                    <span class="text-[24px]/8 tracking-[-0.02em] text-fg-primary">{{ stat.value }}</span>
                    <span v-if="stat.suffix" class="truncate text-[13px]/5 tracking-[-0.005em] text-fg-muted">{{ stat.suffix }}</span>
                </dd>
                <dd v-if="stat.foot" class="mt-[22px] flex min-w-0 items-center gap-[7px] text-[12px]/4 tracking-[-0.005em] text-fg-muted">
                    <span v-if="stat.dot" class="size-1.5 shrink-0 rounded-full" :class="dots[stat.dot]" aria-hidden="true" />
                    <span class="truncate">{{ stat.foot }}</span>
                </dd>
            </div>
        </dl>
    </div>
</template>
