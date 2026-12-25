<script setup lang="ts">
import { ref } from 'vue';
import AuthLayout from '@/layouts/AuthLayout.vue';

const sent = ref(false);
</script>

<template>
    <AuthLayout :title="$t('Reset your password')" :description="$t('We’ll email you a link to choose a new one.')">
        <div v-if="sent" class="au-notice">{{ $t('If that address has an account, a link is on its way.') }}</div>
        <form v-else class="flex flex-col gap-3" @submit.prevent="sent = true">
            <label for="email" class="sr-only">{{ $t('Email address') }}</label>
            <input id="email" type="email" class="au-field" :placeholder="$t('you@company.com')" autocomplete="email" />
            <button type="submit" class="au-btn au-btn-primary">{{ $t('Email me a link') }}</button>
        </form>
        <p class="au-foot"><RouterLink to="/login" class="au-link">{{ $t('Back to sign in') }}</RouterLink></p>
    </AuthLayout>
</template>
