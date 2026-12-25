<script setup lang="ts">
import { ChevronsUpDown, LogOut, Monitor, Moon, Settings, Sun } from '@lucide/vue';
import { useRouter } from 'vue-router';
import DashAvatar from '@/components/dash/DashAvatar.vue';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useAppearance } from '@/composables/useAppearance';
import type { Appearance } from '@/composables/useAppearance';

const { compact = false } = defineProps<{ compact?: boolean }>();

// Replace with your signed-in user.
const user = { name: 'Alex Morgan', email: 'alex@example.com' };

const router = useRouter();
const { appearance, setAppearance } = useAppearance();
</script>

<template>
    <DropdownMenu>
        <DropdownMenuTrigger
            class="flex cursor-pointer items-center gap-2.5 text-left transition-colors hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-(--ds-ring)"
            :class="compact ? 'size-9 justify-center rounded-full' : 'h-[60px] w-full px-[15px]'"
        >
            <DashAvatar :name="user.name" :size="28" />
            <template v-if="!compact">
                <span class="flex min-w-0 flex-1 flex-col">
                    <span class="truncate text-[13px]/4 font-medium tracking-[-0.01em] text-fg-primary">{{ user.name }}</span>
                    <span class="truncate text-[12px]/4 text-fg-tertiary">{{ user.email }}</span>
                </span>
                <ChevronsUpDown class="size-4 shrink-0 text-fg-muted" :stroke-width="1.6" />
            </template>
        </DropdownMenuTrigger>
        <DropdownMenuContent class="ds-modal w-60 font-ui" :side="compact ? 'right' : 'top'" align="start">
            <DropdownMenuLabel class="flex flex-col">
                <span class="text-[13px] font-medium">{{ user.name }}</span>
                <span class="text-[12px] font-normal text-fg-tertiary">{{ user.email }}</span>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuRadioGroup :model-value="appearance" @update:model-value="(value) => setAppearance(value as Appearance)">
                <DropdownMenuRadioItem value="light"><Sun class="size-4" /> {{ $t('Light') }}</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="dark"><Moon class="size-4" /> {{ $t('Dark') }}</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="system"><Monitor class="size-4" /> {{ $t('System') }}</DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem @select="router.push('/settings')"><Settings class="size-4" /> {{ $t('Settings') }}</DropdownMenuItem>
            <DropdownMenuItem @select="router.push('/login')"><LogOut class="size-4" /> {{ $t('Sign out') }}</DropdownMenuItem>
        </DropdownMenuContent>
    </DropdownMenu>
</template>
