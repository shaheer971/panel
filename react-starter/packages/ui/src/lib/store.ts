'use client';

import { useSyncExternalStore } from 'react';

/**
 * A tiny shared value: the React version of a module-level `ref()`. Components
 * that read it re-render when it changes. `server` is what renders on the server
 * and during hydration, so a value read from the browser doesn't mismatch.
 */
export function createStore<T>(initial: () => T, server?: T) {
    let value: T | undefined;
    let ready = false;
    const listeners = new Set<() => void>();

    const get = (): T => {
        if (!ready) {
            value = initial();
            ready = true;
        }

        return value as T;
    };

    const set = (next: T | ((current: T) => T)): void => {
        const resolved = typeof next === 'function' ? (next as (current: T) => T)(get()) : next;
        if (Object.is(resolved, value)) return;
        value = resolved;
        listeners.forEach((listener) => listener());
    };

    const subscribe = (listener: () => void) => {
        listeners.add(listener);

        return () => listeners.delete(listener);
    };

    const use = (): T => useSyncExternalStore(subscribe, get, () => (server === undefined ? get() : server));

    return { get, set, subscribe, use };
}
