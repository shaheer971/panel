'use client';

import { useEffect } from 'react';
import { createStore } from '../lib/store';

export type Appearance = 'light' | 'dark' | 'system';

const KEY = 'appearance';

const appearance = createStore<Appearance>(
    () => (typeof window === 'undefined' ? 'system' : ((localStorage.getItem(KEY) as Appearance | null) ?? 'system')),
    'system',
);
const systemDark = createStore<boolean>(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches,
    false,
);

function resolve(value: Appearance, dark: boolean): 'light' | 'dark' {
    return value === 'system' ? (dark ? 'dark' : 'light') : value;
}

function apply(): void {
    document.documentElement.classList.toggle('dark', resolve(appearance.get(), systemDark.get()) === 'dark');
}

export function setAppearance(value: Appearance): void {
    appearance.set(value);
    localStorage.setItem(KEY, value);
    apply();
}

let watching = false;

/** Light, dark or follow the system, remembered on this browser. */
export function useAppearance() {
    const value = appearance.use();
    const dark = systemDark.use();

    useEffect(() => {
        if (watching) return;
        watching = true;
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (event) => {
            systemDark.set(event.matches);
            apply();
        });
    }, []);

    return { appearance: value, resolved: resolve(value, dark), setAppearance };
}

export { themeScript } from '../lib/themeScript';
