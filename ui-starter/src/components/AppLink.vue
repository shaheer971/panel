<script setup lang="ts">
import { computed } from 'vue';
import { RouterLink } from 'vue-router';

// Stands in for a framework link. Internal paths go through the router; full URLs,
// mail and phone links are plain anchors. Extra attributes pass through.
defineOptions({ inheritAttrs: false });

const { href } = defineProps<{ href: string }>();
const external = computed(() => /^([a-z]+:)?\/\//i.test(href) || /^(mailto|tel):/i.test(href));
</script>

<template>
    <a v-if="external" :href="href" v-bind="$attrs"><slot /></a>
    <RouterLink v-else :to="href" v-bind="$attrs"><slot /></RouterLink>
</template>
