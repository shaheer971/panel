<script setup lang="ts">
import type { Component } from 'vue';
import { computed } from 'vue';
import DashTray from '@/components/dash/DashTray.vue';
import type { FilledIconName } from '@/components/icons/filledIcons';

defineOptions({ inheritAttrs: false });

const {
    title,
    description,
    icon = undefined,
    danger = false,
    padded = true,
} = defineProps<{
    title?: string;
    description?: string;
    icon?: Component | FilledIconName;
    danger?: boolean;
    padded?: boolean;
}>();

defineSlots<{
    default?: () => unknown;
    actions?: () => unknown;
    footer?: () => unknown;
}>();

const filled = computed(() => (typeof icon === 'string' ? icon : undefined));
const component = computed(() => (icon && typeof icon !== 'string' ? icon : undefined));
// A long description wraps badly beside the title, so it gets a line of its own under it.
const stacked = computed(() => (description?.length ?? 0) > 80);
const panelClass = computed(() => 'pt-3' + (danger ? ' border-status-down/60!' : ''));
</script>

<template>
    <section class="settings-section flex min-w-0 flex-col border-t-[0.5px] border-edge-tabs py-7 first:border-t-0">
        <DashTray v-bind="$attrs" class="scroll-mt-6" :title="title ?? ''" :icon="filled" :panel-class="panelClass" :stacked="stacked">
            <template v-if="component" #icon>
                <component :is="component" class="size-[15px] shrink-0 text-fg-muted" :stroke-width="1.75" />
            </template>
            <template v-if="description" #meta>
                <span v-if="stacked">{{ description }}</span>
                <span v-else class="hidden whitespace-normal sm:inline">{{ description }}</span>
            </template>
            <template v-if="$slots.actions" #actions>
                <div class="flex shrink-0 flex-wrap items-center justify-end gap-2"><slot name="actions" /></div>
            </template>
            <p v-if="description && !stacked" class="px-[18px] pt-1 text-[12.5px]/[18px] tracking-[-0.005em] text-pretty text-fg-tertiary sm:hidden">
                {{ description }}
            </p>
            <div class="flex grow flex-col" :class="{ 'px-[18px] py-4': padded }"><slot /></div>
            <div v-if="$slots.footer" class="dash-card-footer flex-wrap"><slot name="footer" /></div>
        </DashTray>
    </section>
</template>
