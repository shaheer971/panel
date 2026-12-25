import { ref } from 'vue';

const open = ref(false);

/** Opens and closes the search palette (Cmd+K or Ctrl+K anywhere). */
export function useCommandPalette() {
    return {
        open,
        show: () => (open.value = true),
        hide: () => (open.value = false),
    };
}
