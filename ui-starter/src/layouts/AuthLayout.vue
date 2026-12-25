<script setup lang="ts">
import AppMark from '@/layouts/AppMark.vue';
import PixelBand from '@/layouts/PixelBand.vue';
import { appName } from '@/nav';

const { title, description } = defineProps<{ title?: string; description?: string }>();
</script>

<template>
    <!-- The sign-in pages: a form on the left, an animated band and a preview on the right. -->
    <div class="au flex min-h-svh font-ui antialiased">
        <div class="flex min-w-0 flex-1 flex-col px-5 pt-6 pb-8 sm:px-8 sm:pt-7">
            <header class="flex items-center justify-between gap-4">
                <RouterLink
                    to="/"
                    class="inline-flex items-center gap-[9px] text-(--au-ink) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--au-muted)"
                >
                    <AppMark class="size-[20px]" />
                    <span class="text-[19px]/[22px] font-semibold tracking-[-0.03em]">{{ appName }}</span>
                </RouterLink>
            </header>
            <main id="main" class="flex flex-1 flex-col items-center justify-center py-14">
                <div class="w-full max-w-[360px]">
                    <template v-if="title">
                        <h1 class="au-title">{{ title }}</h1>
                        <p v-if="description" class="au-lede">{{ description }}</p>
                    </template>
                    <div :class="title ? 'mt-8' : ''"><slot /></div>
                </div>
            </main>
        </div>
        <PixelBand class="hidden lg:block">
            <div
                class="absolute top-[24%] left-[10%] w-[1200px] overflow-hidden border border-r-0 border-white/[0.16] bg-[#181818] shadow-[0_1px_2px_rgb(20_19_30/0.5),0_32px_80px_-24px_rgb(20_19_30/0.85)]"
            >
                <img src="/images/preview.png" alt="" width="1440" height="900" class="block h-auto w-full select-none" />
            </div>
        </PixelBand>
    </div>
</template>
