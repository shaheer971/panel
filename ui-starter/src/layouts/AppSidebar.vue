<script setup lang="ts">
import { X } from '@lucide/vue';
import { ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import SectionLabel from '@/components/dash/SectionLabel.vue';
import FilledIcon from '@/components/icons/FilledIcon.vue';
import { useCommandPalette } from '@/composables/useCommandPalette';
import AccountMenu from '@/layouts/AccountMenu.vue';
import AppMark from '@/layouts/AppMark.vue';
import SidebarItem from '@/layouts/SidebarItem.vue';
import SidebarSubItem from '@/layouts/SidebarSubItem.vue';
import { appName, mainNav, otherNav } from '@/nav';
import type { NavItem } from '@/nav';

const {
    collapsed = false,
    collapsible = false,
    closable = false,
} = defineProps<{
    collapsed?: boolean;
    collapsible?: boolean;
    closable?: boolean;
}>();

const emit = defineEmits<{ toggle: []; close: [] }>();

const route = useRoute();
const palette = useCommandPalette();

function isCurrent(href: string): boolean {
    return href === '/' ? route.path === '/' : route.path === href || route.path.startsWith(`${href}/`);
}

function exact(href: string): boolean {
    return route.path === href;
}

function groupFor(): string | null {
    return mainNav.find((item) => item.children?.length && isCurrent(item.href))?.key ?? null;
}

const openGroup = ref<string | null>(groupFor());
watch(() => route.path, () => (openGroup.value = groupFor() ?? openGroup.value));

function groupState(item: NavItem): 'open' | 'closed' | null {
    if (!item.children?.length) return null;
    return openGroup.value === item.key ? 'open' : 'closed';
}

function toggleGroup(key: string): void {
    openGroup.value = openGroup.value === key ? null : key;
}

const focusRing =
    'focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--ds-ring)';
</script>

<template>
    <div class="flex h-full flex-col overflow-hidden bg-surface-sidebar font-ui text-fg-primary">
        <div
            class="flex h-14 shrink-0 items-center border-b-[0.5px] border-edge"
            :class="collapsed ? 'justify-center' : 'gap-3 pr-3 pl-[23px]'"
        >
            <template v-if="!collapsed">
                <RouterLink to="/" class="flex min-w-0 items-center gap-3 rounded-[5px]" :class="focusRing">
                    <AppMark class="size-[18px] shrink-0 text-fg-primary" />
                    <span class="truncate text-[14px]/5 font-medium tracking-[-0.015em] text-fg-primary">{{ appName }}</span>
                </RouterLink>
                <span class="flex-1" />
                <button
                    v-if="collapsible"
                    type="button"
                    class="flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-[6px] text-fg-tertiary transition-colors hover:bg-surface-hover hover:text-fg-secondary"
                    :class="focusRing"
                    :aria-label="$t('Collapse sidebar')"
                    aria-expanded="true"
                    @click="emit('toggle')"
                >
                    <FilledIcon name="sidebar" />
                </button>
                <button
                    v-if="closable"
                    type="button"
                    class="flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-[6px] text-fg-tertiary transition-colors hover:bg-surface-hover hover:text-fg-secondary"
                    :class="focusRing"
                    :aria-label="$t('Close navigation')"
                    @click="emit('close')"
                >
                    <X class="size-4" :stroke-width="1.6" />
                </button>
            </template>
            <button
                v-else
                type="button"
                class="group flex size-8 cursor-pointer items-center justify-center rounded-[8px] text-fg-primary transition-colors hover:bg-surface-hover"
                :class="focusRing"
                :aria-label="$t('Expand sidebar')"
                aria-expanded="false"
                @click="emit('toggle')"
            >
                <AppMark class="size-[18px] group-hover:hidden group-focus-visible:hidden" />
                <span class="hidden text-fg-tertiary group-hover:flex group-focus-visible:flex">
                    <FilledIcon name="sidebar" />
                </span>
            </button>
        </div>

        <nav
            class="flex min-h-0 grow [scrollbar-width:thin] flex-col overflow-x-hidden overflow-y-auto"
            :aria-label="$t('Main')"
        >
            <div class="flex flex-col gap-1 pt-2.5 pb-3.5" :class="collapsed ? 'items-center px-3' : 'px-3'">
                <div v-if="!collapsed" class="w-full pb-1.5">
                    <button
                        type="button"
                        class="flex h-8 w-full cursor-pointer items-center gap-2 rounded-[7px] border-[0.5px] border-edge-row bg-surface-well px-[9px] text-left shadow-[inset_0_1px_2px_rgb(0_0_0/0.4)] transition-colors hover:border-edge-field"
                        :class="focusRing"
                        @click="palette.show()"
                    >
                        <FilledIcon name="search-fill" :size="14" class="text-fg-muted" />
                        <span class="min-w-0 flex-1 truncate text-[12.5px]/4 tracking-[-0.005em] text-fg-faint">{{ $t('Search') }}</span>
                        <kbd
                            class="flex h-[18px] shrink-0 items-center rounded-[4px] border-[0.5px] border-edge-control bg-surface-badge px-[5px] font-ui-mono text-[11px]/3.5 text-fg-tertiary dark:bg-[#1f1f1f] pointer-coarse:hidden"
                            aria-hidden="true"
                            >⌘K</kbd
                        >
                    </button>
                </div>
                <button
                    v-else
                    type="button"
                    class="flex size-8 cursor-pointer items-center justify-center rounded-[8px] text-fg-tertiary transition-colors hover:bg-surface-hover hover:text-fg-secondary"
                    :class="focusRing"
                    :aria-label="$t('Search')"
                    @click="palette.show()"
                >
                    <FilledIcon name="search-fill" />
                </button>
                <template v-for="item in mainNav" :key="item.key">
                    <SidebarItem
                        :label="item.label"
                        :icon="item.icon"
                        :href="item.href"
                        :current="isCurrent(item.href)"
                        :badge="item.badge"
                        :group="groupState(item)"
                        :collapsed="collapsed"
                        :class="{ 'w-8!': collapsed }"
                        @toggle="toggleGroup(item.key)"
                    />
                    <div v-if="!collapsed && groupState(item) === 'open'" class="flex w-full flex-col">
                        <SidebarSubItem
                            v-for="(child, index) in item.children"
                            :key="child.key"
                            :label="child.label"
                            :href="child.href"
                            :current="exact(child.href)"
                            :last="index === item.children!.length - 1"
                        />
                    </div>
                </template>
            </div>

            <div class="h-[0.5px] shrink-0 bg-edge" aria-hidden="true" />

            <div class="flex flex-col gap-1 pt-2.5" :class="collapsed ? 'items-center px-3 pb-3' : 'px-3'">
                <SectionLabel v-if="!collapsed">{{ $t('Other') }}</SectionLabel>
                <SidebarItem
                    v-for="item in otherNav"
                    :key="item.key"
                    :label="item.label"
                    :icon="item.icon"
                    :href="item.href"
                    :current="isCurrent(item.href)"
                    :collapsed="collapsed"
                    :class="{ 'w-8!': collapsed }"
                />
            </div>

            <div class="min-h-4 grow" />
        </nav>

        <div class="shrink-0 border-t-[0.5px] border-edge" :class="{ 'flex justify-center py-2': collapsed }">
            <AccountMenu :compact="collapsed" />
        </div>
    </div>
</template>
