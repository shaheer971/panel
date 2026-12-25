<script setup lang="ts">
import { Eye, EyeOff, LoaderCircle } from '@lucide/vue';
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import AuthLayout from '@/layouts/AuthLayout.vue';
import { trans } from '@/lib/i18n';
import { appName } from '@/nav';

const router = useRouter();
const email = ref('');
const password = ref('');
const passwordOpen = ref(false);
const showPassword = ref(false);
const processing = ref(false);
const error = ref<string | null>(null);

// Wire this to your API. It signs in after a short wait so the flow can be tried.
function submit(): void {
    error.value = null;
    if (!passwordOpen.value) {
        passwordOpen.value = true;
        return;
    }
    if (password.value.length < 4) {
        error.value = trans('That password is too short.');
        return;
    }
    processing.value = true;
    setTimeout(() => router.push('/'), 600);
}
</script>

<template>
    <AuthLayout :title="$t('Sign in to :app', { app: appName })">
        <form novalidate @submit.prevent="submit">
            <label for="email" class="sr-only">{{ $t('Email address') }}</label>
            <input id="email" v-model="email" type="email" class="au-field" :placeholder="$t('you@company.com')" autocomplete="email" required />

            <div
                class="grid transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none"
                :class="passwordOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'"
                :inert="!passwordOpen"
            >
                <div class="-m-1 min-h-0 overflow-hidden p-1">
                    <div class="pt-3">
                        <label for="password" class="sr-only">{{ $t('Password') }}</label>
                        <div class="relative">
                            <input
                                id="password"
                                v-model="password"
                                :type="showPassword ? 'text' : 'password'"
                                class="au-field pr-11"
                                :placeholder="$t('Password')"
                                autocomplete="current-password"
                                :aria-invalid="!!error"
                            />
                            <button type="button" class="au-icon-btn" :aria-label="showPassword ? $t('Hide password') : $t('Show password')" @click="showPassword = !showPassword">
                                <EyeOff v-if="showPassword" class="size-4" />
                                <Eye v-else class="size-4" />
                            </button>
                        </div>
                        <div class="mt-1.5 flex items-baseline gap-3">
                            <p class="flex-1 text-[12px]/5 text-(--au-danger)">{{ error }}</p>
                            <RouterLink to="/forgot-password" class="au-quiet ml-auto shrink-0">{{ $t('Forgot your password?') }}</RouterLink>
                        </div>
                    </div>
                </div>
            </div>

            <button type="submit" class="au-btn au-btn-primary mt-3" :disabled="processing">
                <LoaderCircle v-if="processing" class="size-4 animate-spin" />
                {{ passwordOpen ? $t('Sign in') : $t('Continue with email') }}
            </button>
        </form>
        <p class="au-foot">
            {{ $t('New here?') }} <RouterLink to="/register" class="au-link">{{ $t('Create an account') }}</RouterLink>
        </p>
    </AuthLayout>
</template>
