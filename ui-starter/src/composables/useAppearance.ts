import { computed, ref } from 'vue';

export type Appearance = 'light' | 'dark' | 'system';

const KEY = 'appearance';
const appearance = ref<Appearance>((localStorage.getItem(KEY) as Appearance) ?? 'system');
const media = window.matchMedia('(prefers-color-scheme: dark)');
const systemDark = ref(media.matches);

media.addEventListener('change', (event) => {
    systemDark.value = event.matches;
    apply();
});

const resolved = computed(() =>
    appearance.value === 'system' ? (systemDark.value ? 'dark' : 'light') : appearance.value,
);

function apply(): void {
    document.documentElement.classList.toggle('dark', resolved.value === 'dark');
}

/** Light, dark or follow the system, remembered on this browser. */
export function useAppearance() {
    function setAppearance(value: Appearance): void {
        appearance.value = value;
        localStorage.setItem(KEY, value);
        apply();
    }

    return { appearance, resolved, setAppearance };
}
