/**
 * A stand-in for a translation library. Every string the UI shows goes through
 * `trans()`, so you can plug in react-i18next, next-intl or your own dictionary
 * later. For now it returns the English text with `:name` replaced.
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
