import type { App } from 'vue';

/**
 * A stand-in for a translation library. Every string the UI shows goes through
 * `trans()` (or `$t()` in templates), so you can plug in vue-i18n or your own
 * dictionary later. For now it returns the English text with `:name` replaced.
 */
const messages: Record<string, string> = {};

export function trans(key: string, replace: Record<string, string> = {}): string {
    let text = messages[key] ?? key;

    // Longest names first, so `:to` doesn't eat the start of `:total`.
    const names = Object.keys(replace).sort((a, b) => b.length - a.length);

    for (const name of names) {
        text = text.replaceAll(`:${name}`, replace[name]!);
    }

    return text;
}

export function addMessages(dictionary: Record<string, string>): void {
    Object.assign(messages, dictionary);
}

export const i18n = {
    install(app: App) {
        app.config.globalProperties.$t = trans;
    },
};

declare module 'vue' {
    interface ComponentCustomProperties {
        $t: typeof trans;
    }
}
