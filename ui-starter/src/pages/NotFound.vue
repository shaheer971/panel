<script setup lang="ts">
import DashButton from '@/components/dash/DashButton.vue';
import DashHeader from '@/components/dash/DashHeader.vue';
import EmptyArt from '@/components/dash/EmptyArt.vue';
</script>

<template>
    <DashHeader :crumbs="[{ label: $t('Not found') }]" />
    <div class="flex min-h-full flex-col items-center justify-center px-6 py-16 text-center">
        <EmptyArt kind="art" class="max-w-full" />
        <h1 class="mt-6 text-[15px]/6 font-medium tracking-[-0.01em] text-fg-primary">{{ $t('This page doesn’t exist') }}</h1>
        <p class="mt-1 max-w-sm text-[13px]/5 text-fg-tertiary">{{ $t('It may have moved, or the link is wrong.') }}</p>
        <DashButton class="mt-5" :label="$t('Go home')" href="/" />
    </div>
</template>
