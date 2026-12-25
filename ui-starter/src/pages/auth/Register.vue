<script setup lang="ts">
import { useRouter } from 'vue-router';
import AuthLayout from '@/layouts/AuthLayout.vue';

const router = useRouter();
</script>

<template>
    <AuthLayout :title="$t('Create your account')" :description="$t('Free to start. No card needed.')">
        <form class="flex flex-col gap-3" @submit.prevent="router.push('/')">
            <label for="name" class="sr-only">{{ $t('Name') }}</label>
            <input id="name" class="au-field" :placeholder="$t('Your name')" autocomplete="name" />
            <label for="email" class="sr-only">{{ $t('Email address') }}</label>
            <input id="email" type="email" class="au-field" :placeholder="$t('you@company.com')" autocomplete="email" />
            <label for="password" class="sr-only">{{ $t('Password') }}</label>
            <input id="password" type="password" class="au-field" :placeholder="$t('Password')" autocomplete="new-password" />
            <button type="submit" class="au-btn au-btn-primary">{{ $t('Create account') }}</button>
        </form>
        <p class="au-foot">
            {{ $t('Already have an account?') }} <RouterLink to="/login" class="au-link">{{ $t('Sign in') }}</RouterLink>
        </p>
    </AuthLayout>
</template>
