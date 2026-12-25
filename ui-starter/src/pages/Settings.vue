<script setup lang="ts">
import { ref } from 'vue';
import DashAvatar from '@/components/dash/DashAvatar.vue';
import DashButton from '@/components/dash/DashButton.vue';
import DashHeader from '@/components/dash/DashHeader.vue';
import DashSwitch from '@/components/dash/DashSwitch.vue';
import DashUnitField from '@/components/dash/DashUnitField.vue';
import FilterPills from '@/components/dash/FilterPills.vue';
import SettingsItemRow from '@/components/dash/SettingsItemRow.vue';
import SettingsSection from '@/components/dash/SettingsSection.vue';
import StatusBadge from '@/components/dash/StatusBadge.vue';
import { useAppearance } from '@/composables/useAppearance';
import type { Appearance } from '@/composables/useAppearance';
import { trans } from '@/lib/i18n';
import { toast } from 'vue-sonner';

const { appearance, setAppearance } = useAppearance();
const name = ref('Acme');
const email = ref('alex@example.com');
const retention = ref<number | null>(30);
const weekly = ref(true);
const product = ref(false);

const themes: { value: Appearance; label: string }[] = [
    { value: 'light', label: trans('Light') },
    { value: 'dark', label: trans('Dark') },
    { value: 'system', label: trans('System') },
];

const members = [
    { name: 'Alex Morgan', email: 'alex@example.com', role: 'Owner' },
    { name: 'Sam Lee', email: 'sam@example.com', role: 'Admin' },
    { name: 'Priya Shah', email: 'priya@example.com', role: 'Member' },
];

const fieldLabel = 'text-[13px]/5 font-medium tracking-[-0.01em] text-fg-primary';

function save(): void {
    toast.success(trans('Saved'));
}
</script>

<template>
    <DashHeader :crumbs="[{ label: $t('Settings') }]" />

    <div class="mx-auto w-full max-w-3xl px-4 pb-10 sm:px-8">
        <SettingsSection icon="settings-fill" :title="$t('General')" :description="$t('How the workspace appears to everyone in it.')" :padded="false">
            <form class="dash-card-row" @submit.prevent="save">
                <label for="name" :class="fieldLabel">{{ $t('Name') }}</label>
                <div class="dash-field"><input id="name" v-model="name" required maxlength="255" /></div>
            </form>
            <div class="dash-card-row">
                <label for="email" :class="fieldLabel">{{ $t('Billing email') }}</label>
                <div class="dash-field"><input id="email" v-model="email" type="email" /></div>
                <p class="text-[12.5px]/[18px] tracking-[-0.005em] text-fg-tertiary">{{ $t('Invoices and receipts go here.') }}</p>
            </div>
            <div class="dash-card-row">
                <label for="retention" :class="fieldLabel">{{ $t('Keep logs for') }}</label>
                <DashUnitField id="retention" v-model="retention" :unit="$t('days')" :digits="3" />
            </div>
            <template #footer>
                <span class="grow" />
                <DashButton variant="primary" :label="$t('Save')" @click="save" />
            </template>
        </SettingsSection>

        <SettingsSection icon="sliders" :title="$t('Appearance')" :description="$t('Light, dark, or follow your system.')">
            <FilterPills class="self-start" :model-value="appearance" :options="themes" :label="$t('Theme')" @update:model-value="setAppearance" />
        </SettingsSection>

        <SettingsSection icon="mail-fill" :title="$t('Notifications')" :padded="false">
            <SettingsItemRow :title="$t('Weekly summary')" :description="$t('A short email every Monday.')">
                <template #actions><DashSwitch v-model="weekly" :label="$t('Weekly summary')" /></template>
            </SettingsItemRow>
            <SettingsItemRow :title="$t('Product news')" :description="$t('New features, now and then.')">
                <template #actions><DashSwitch v-model="product" :label="$t('Product news')" /></template>
            </SettingsItemRow>
        </SettingsSection>

        <SettingsSection icon="user-fill" :title="$t('Members')" :description="$t(':count people', { count: String(members.length) })" :padded="false">
            <template #actions><DashButton size="sm" icon="user-plus" :label="$t('Invite')" /></template>
            <SettingsItemRow v-for="member in members" :key="member.email" :title="member.name" :description="member.email">
                <template #lead><DashAvatar :name="member.name" :size="30" /></template>
                <template #actions><StatusBadge status="live" :label="$t(member.role)" /></template>
            </SettingsItemRow>
        </SettingsSection>

        <SettingsSection icon="lock-fill" :title="$t('Danger zone')" danger :padded="false">
            <SettingsItemRow :title="$t('Delete workspace')" :description="$t('Everything in it goes for good.')">
                <template #actions><DashButton variant="danger" :label="$t('Delete workspace')" /></template>
            </SettingsItemRow>
        </SettingsSection>
    </div>
</template>
