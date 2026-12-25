'use client';

import { createStore } from '../lib/store';

const open = createStore(() => false);

/** Opens and closes the search palette (Cmd+K or Ctrl+K anywhere). */
export function useCommandPalette() {
    return {
        open: open.use(),
        setOpen: open.set,
        show: () => open.set(true),
        hide: () => open.set(false),
    };
}
