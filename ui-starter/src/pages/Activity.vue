<script setup lang="ts">
import { computed, ref } from 'vue';
import DashButton from '@/components/dash/DashButton.vue';
import DashHeader from '@/components/dash/DashHeader.vue';
import DashTable from '@/components/dash/DashTable.vue';
import DashTd from '@/components/dash/DashTd.vue';
import DashTh from '@/components/dash/DashTh.vue';
import DashTr from '@/components/dash/DashTr.vue';
import DashAvatar from '@/components/dash/DashAvatar.vue';
import SearchWell from '@/components/dash/SearchWell.vue';
import { activity } from '@/data';

const search = ref('');
const rows = computed(() => activity.filter((e) => `${e.who} ${e.what} ${e.target}`.toLowerCase().includes(search.value.toLowerCase())));
</script>

<template>
    <DashHeader :crumbs="[{ label: $t('Activity') }]">
        <template #actions><DashButton icon="download" :label="$t('Export CSV')" /></template>
    </DashHeader>
    <div class="flex min-h-14 items-center gap-2 px-5 py-3">
        <SearchWell v-model="search" :placeholder="$t('Search activity')" :width="260" />
    </div>
    <DashTable class="border-t-[0.5px] border-edge-tabs">
        <template #head>
            <DashTh icon="user-fill" :width="200" first>{{ $t('Who') }}</DashTh>
            <DashTh icon="activity-fill" :width="320">{{ $t('What') }}</DashTh>
            <DashTh icon="history" fill class="border-r-0!">{{ $t('When') }}</DashTh>
        </template>
        <DashTr v-for="entry in rows" :key="entry.id">
            <DashTd first><DashAvatar :name="entry.who" /> <span class="font-medium text-fg-primary">{{ entry.who }}</span></DashTd>
            <DashTd>{{ entry.what }} <span class="text-fg-primary">{{ entry.target }}</span></DashTd>
            <DashTd class="border-r-0!"><span class="text-fg-muted">{{ entry.when }}</span></DashTd>
        </DashTr>
    </DashTable>
</template>
