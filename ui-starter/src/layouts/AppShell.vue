<script setup lang="ts">
import { useMediaQuery } from '@vueuse/core';
import { ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { Sheet, SheetContent, SheetDescription, SheetTitle } from '@/components/ui/sheet';
import { useDashShell } from '@/composables/useDashShell';
import AppHeader from '@/layouts/AppHeader.vue';
import AppSidebar from '@/layouts/AppSidebar.vue';
import CommandPalette from '@/layouts/CommandPalette.vue';

const route = useRoute();
const shell = useDashShell();
const mobileOpen = ref(false);

watch(() => route.path, () => (mobileOpen.value = false));

// Under 768px dialogs turn into bottom sheets (app.css). On <html>, because dialogs
// render outside this layout.
const phone = useMediaQuery('(max-width: 767px)');
watch(phone, (on) => document.documentElement.classList.toggle('mobile-ui', on), { immediate: true });

const COLLAPSED_KEY = 'sidebar-collapsed';
const collapsed = ref(localStorage.getItem(COLLAPSED_KEY) === '1');

function toggleCollapsed(): void {
    collapsed.value = !collapsed.value;
    localStorage.setItem(COLLAPSED_KEY, collapsed.value ? '1' : '0');
}
</script>

<template>
    <div class="ds-root flex h-dvh flex-col overflow-hidden bg-surface-sidebar">
        <div class="relative flex min-h-0 flex-1 overflow-hidden bg-surface-main font-ui text-fg-primary antialiased">
            <a
                href="#main"
                class="sr-only z-50 rounded-[6px] bg-surface-raised px-3 py-1.5 text-xs focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:outline-2 focus:outline-(--ds-ring)"
                >{{ $t('Skip to content') }}</a
            >

            <aside
                v-show="shell.sidebar.value !== 'none'"
                class="relative hidden shrink-0 border-r-[0.5px] border-edge bg-surface-sidebar transition-[width] duration-200 ease-out motion-reduce:transition-none lg:block"
                :class="collapsed ? 'w-14' : 'w-[224px]'"
            >
                <AppSidebar class="absolute inset-0" :collapsed="collapsed" collapsible @toggle="toggleCollapsed" />
            </aside>

            <div class="relative isolate flex min-h-0 min-w-0 flex-1 flex-col bg-surface-main">
                <AppHeader @menu="mobileOpen = true" />
                <main id="main" class="relative isolate flex min-h-0 min-w-0 grow flex-col overflow-hidden">
                    <div class="min-h-0 grow overflow-y-auto overscroll-contain">
                        <RouterView />
                    </div>
                </main>
            </div>

            <Sheet v-model:open="mobileOpen">
                <SheetContent
                    side="left"
                    class="w-[264px] gap-0 border-edge bg-surface-sidebar p-0 font-ui text-fg-primary [&>button]:hidden"
                >
                    <SheetTitle class="sr-only">{{ $t('Navigation') }}</SheetTitle>
                    <SheetDescription class="sr-only">{{ $t('Main navigation and account menu') }}</SheetDescription>
                    <AppSidebar closable @close="mobileOpen = false" />
                </SheetContent>
            </Sheet>

            <CommandPalette />
        </div>
    </div>
</template>
