<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, computed, watch, useId } from 'vue';
import { useRouter } from 'vue-router';
import FilledIcon from '@/components/icons/FilledIcon.vue';
import type { FilledIconName } from '@/components/icons/filledIcons';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { useAppearance } from '@/composables/useAppearance';
import { useCommandPalette } from '@/composables/useCommandPalette';
import { trans } from '@/lib/i18n';
import { mainNav, otherNav } from '@/nav';

type Command = { id: string; group: string; label: string; icon: FilledIconName; hint?: string; run: () => void };

const { open, hide } = useCommandPalette();
const router = useRouter();
const { setAppearance } = useAppearance();
const listId = useId();
const query = ref('');
const activeIndex = ref(0);

function go(href: string): void {
    hide();
    void router.push(href);
}

const commands = computed<Command[]>(() => [
    ...[...mainNav, ...otherNav].flatMap((item) => [
        { id: item.key, group: 'Pages', label: item.label, icon: item.icon, run: () => go(item.href) },
        ...(item.children ?? [])
            .filter((child) => child.href !== item.href)
            .map((child) => ({ id: child.key, group: 'Pages', label: child.label, icon: item.icon, hint: item.label, run: () => go(child.href) })),
    ]),
    { id: 'light', group: 'Actions', label: trans('Switch to light mode'), icon: 'sparkle-fill', run: () => (setAppearance('light'), hide()) },
    { id: 'dark', group: 'Actions', label: trans('Switch to dark mode'), icon: 'sparkle-fill', run: () => (setAppearance('dark'), hide()) },
]);

const results = computed(() => {
    const q = query.value.trim().toLowerCase();
    return q ? commands.value.filter((c) => c.label.toLowerCase().includes(q)) : commands.value;
});

const grouped = computed(() => {
    const groups: { group: string; items: { command: Command; index: number }[] }[] = [];
    results.value.forEach((command, index) => {
        let section = groups.find((g) => g.group === command.group);
        if (!section) groups.push((section = { group: command.group, items: [] }));
        section.items.push({ command, index });
    });
    return groups;
});

watch(query, () => (activeIndex.value = 0));
watch(open, (isOpen) => isOpen && ((query.value = ''), (activeIndex.value = 0)));

function onInputKeydown(event: KeyboardEvent): void {
    if (event.key === 'ArrowDown') {
        event.preventDefault();
        activeIndex.value = Math.min(results.value.length - 1, activeIndex.value + 1);
    } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        activeIndex.value = Math.max(0, activeIndex.value - 1);
    } else if (event.key === 'Enter') {
        event.preventDefault();
        results.value[activeIndex.value]?.run();
    }
}

function onGlobalKeydown(event: KeyboardEvent): void {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        open.value = !open.value;
    }
}

onMounted(() => window.addEventListener('keydown', onGlobalKeydown));
onBeforeUnmount(() => window.removeEventListener('keydown', onGlobalKeydown));

const kbd =
    'flex h-[18px] min-w-[18px] items-center justify-center rounded-[5px] border-[0.5px] border-edge-control bg-surface-badge px-[5px] font-ui-mono text-[10.5px]/3.5 text-fg-tertiary dark:border-white/12 dark:bg-white/[0.06]';
</script>

<template>
    <Dialog v-model:open="open">
        <DialogContent
            class="ds-modal top-[18%] translate-y-0 gap-0 overflow-hidden p-0 font-ui text-fg-primary sm:max-w-[600px]"
            :show-close-button="false"
        >
            <DialogTitle class="sr-only">{{ $t('Search') }}</DialogTitle>
            <DialogDescription class="sr-only">{{ $t('Jump to a page or run an action.') }}</DialogDescription>

            <label class="flex h-[52px] items-center gap-3 border-b-[0.5px] border-edge-row px-4">
                <FilledIcon name="search-fill" :size="17" class="shrink-0 text-fg-muted" />
                <span class="sr-only">{{ $t('Search') }}</span>
                <input
                    v-model="query"
                    type="text"
                    role="combobox"
                    aria-expanded="true"
                    :aria-controls="listId"
                    :aria-activedescendant="results.length ? `command-${activeIndex}` : undefined"
                    autocomplete="off"
                    spellcheck="false"
                    :placeholder="$t('Search pages and actions…')"
                    class="h-full min-w-0 grow bg-transparent text-[14.5px] tracking-[-0.01em] text-fg-primary outline-none placeholder:text-fg-faint"
                    @keydown="onInputKeydown"
                />
            </label>

            <div :id="listId" role="listbox" :aria-label="$t('Results')" class="max-h-[min(420px,56vh)] scroll-py-2 overflow-y-auto p-2">
                <p v-if="results.length === 0" class="px-3 py-10 text-center text-[13px]/5 text-fg-muted">
                    {{ $t('Nothing matches “:query”.', { query }) }}
                </p>
                <div v-for="(section, sectionIndex) in grouped" :key="section.group" :class="{ 'mt-2': sectionIndex > 0 }">
                    <p class="px-2.5 pt-1.5 pb-1 text-[11.5px]/4 font-medium text-fg-muted" aria-hidden="true">{{ $t(section.group) }}</p>
                    <div
                        v-for="{ command, index } in section.items"
                        :id="`command-${index}`"
                        :key="command.id"
                        role="option"
                        :aria-selected="index === activeIndex"
                        class="flex h-9 cursor-pointer items-center gap-3 rounded-[8px] px-2.5 text-[13.5px]/5 tracking-[-0.005em]"
                        :class="index === activeIndex ? 'bg-black/[0.055] text-fg-primary dark:bg-white/[0.075]' : 'text-fg-secondary'"
                        @mousemove="activeIndex = index"
                        @click="command.run()"
                    >
                        <FilledIcon :name="command.icon" :class="index === activeIndex ? 'text-fg-primary' : 'text-fg-muted'" />
                        <span class="min-w-0 truncate">{{ command.label }}</span>
                        <span v-if="command.hint" class="ml-auto min-w-0 shrink truncate pl-3 text-[12px]/4 text-fg-muted">{{ command.hint }}</span>
                    </div>
                </div>
            </div>

            <div class="flex h-10 items-center gap-4 border-t-[0.5px] border-edge-row px-4 text-[11.5px]/4 text-fg-muted pointer-coarse:hidden" aria-hidden="true">
                <span class="flex items-center gap-1.5"><kbd :class="kbd">↑</kbd><kbd :class="kbd">↓</kbd> {{ $t('Move') }}</span>
                <span class="flex items-center gap-1.5"><kbd :class="kbd">↵</kbd> {{ $t('Open') }}</span>
                <span class="ml-auto flex items-center gap-1.5"><kbd :class="kbd">Esc</kbd> {{ $t('Close') }}</span>
            </div>
        </DialogContent>
    </Dialog>
</template>
