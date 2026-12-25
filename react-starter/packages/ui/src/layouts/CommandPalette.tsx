'use client';

import { useEffect, useId, useMemo, useState } from 'react';
import { FilledIcon } from '../components/icons/FilledIcon';
import type { FilledIconName } from '../components/icons/filledIcons';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '../components/ui/dialog';
import { setAppearance } from '../hooks/useAppearance';
import { useCommandPalette } from '../hooks/useCommandPalette';
import { trans } from '../lib/i18n';
import { useNavigate } from '../lib/navigation';
import { cx } from '../lib/utils';
import { mainNav, otherNav } from '../nav';

type Command = { id: string; group: string; label: string; icon: FilledIconName; hint?: string; run: () => void };

const kbd =
    'flex h-[18px] min-w-[18px] items-center justify-center rounded-[5px] border-[0.5px] border-edge-control bg-surface-badge px-[5px] font-ui-mono text-[10.5px]/3.5 text-fg-tertiary dark:border-white/12 dark:bg-white/[0.06]';

export function CommandPalette() {
    const { open, setOpen, hide } = useCommandPalette();
    const navigate = useNavigate();
    const listId = useId();
    const [query, setQuery] = useState('');
    const [activeIndex, setActiveIndex] = useState(0);

    const commands = useMemo<Command[]>(() => {
        const go = (href: string) => {
            hide();
            navigate(href);
        };

        return [
            ...[...mainNav, ...otherNav].flatMap((item) => [
                { id: item.key, group: 'Pages', label: item.label, icon: item.icon, run: () => go(item.href) },
                ...(item.children ?? [])
                    .filter((child) => child.href !== item.href)
                    .map((child) => ({ id: child.key, group: 'Pages', label: child.label, icon: item.icon, hint: item.label, run: () => go(child.href) })),
            ]),
            { id: 'light', group: 'Actions', label: trans('Switch to light mode'), icon: 'sparkle-fill', run: () => (setAppearance('light'), hide()) },
            { id: 'dark', group: 'Actions', label: trans('Switch to dark mode'), icon: 'sparkle-fill', run: () => (setAppearance('dark'), hide()) },
        ];
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [navigate]);

    const results = useMemo(() => {
        const q = query.trim().toLowerCase();
        return q ? commands.filter((c) => c.label.toLowerCase().includes(q)) : commands;
    }, [commands, query]);

    const grouped = useMemo(() => {
        const groups: { group: string; items: { command: Command; index: number }[] }[] = [];
        results.forEach((command, index) => {
            let section = groups.find((g) => g.group === command.group);
            if (!section) groups.push((section = { group: command.group, items: [] }));
            section.items.push({ command, index });
        });
        return groups;
    }, [results]);

    useEffect(() => setActiveIndex(0), [query]);
    useEffect(() => {
        if (open) {
            setQuery('');
            setActiveIndex(0);
        }
    }, [open]);

    useEffect(() => {
        const onKeyDown = (event: KeyboardEvent) => {
            if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
                event.preventDefault();
                setOpen((value) => !value);
            }
        };
        window.addEventListener('keydown', onKeyDown);

        return () => window.removeEventListener('keydown', onKeyDown);
    }, [setOpen]);

    function onInputKeyDown(event: React.KeyboardEvent<HTMLInputElement>): void {
        if (event.key === 'ArrowDown') {
            event.preventDefault();
            setActiveIndex((i) => Math.min(results.length - 1, i + 1));
        } else if (event.key === 'ArrowUp') {
            event.preventDefault();
            setActiveIndex((i) => Math.max(0, i - 1));
        } else if (event.key === 'Enter') {
            event.preventDefault();
            results[activeIndex]?.run();
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent
                className="ds-modal top-[18%] translate-y-0 gap-0 overflow-hidden p-0 font-ui text-fg-primary sm:max-w-[600px]"
                showCloseButton={false}
            >
                <DialogTitle className="sr-only">{trans('Search')}</DialogTitle>
                <DialogDescription className="sr-only">{trans('Jump to a page or run an action.')}</DialogDescription>

                <label className="flex h-[52px] items-center gap-3 border-b-[0.5px] border-edge-row px-4">
                    <FilledIcon name="search-fill" size={17} className="shrink-0 text-fg-muted" />
                    <span className="sr-only">{trans('Search')}</span>
                    <input
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        type="text"
                        role="combobox"
                        aria-expanded="true"
                        aria-controls={listId}
                        aria-activedescendant={results.length ? `command-${activeIndex}` : undefined}
                        autoComplete="off"
                        spellCheck="false"
                        placeholder={trans('Search pages and actions…')}
                        className="h-full min-w-0 grow bg-transparent text-[14.5px] tracking-[-0.01em] text-fg-primary outline-none placeholder:text-fg-faint"
                        onKeyDown={onInputKeyDown}
                    />
                </label>

                <div id={listId} role="listbox" aria-label={trans('Results')} className="max-h-[min(420px,56vh)] scroll-py-2 overflow-y-auto p-2">
                    {results.length === 0 && (
                        <p className="px-3 py-10 text-center text-[13px]/5 text-fg-muted">{trans('Nothing matches “:query”.', { query })}</p>
                    )}
                    {grouped.map((section, sectionIndex) => (
                        <div key={section.group} className={cx({ 'mt-2': sectionIndex > 0 })}>
                            <p className="px-2.5 pt-1.5 pb-1 text-[11.5px]/4 font-medium text-fg-muted" aria-hidden="true">
                                {trans(section.group)}
                            </p>
                            {section.items.map(({ command, index }) => (
                                <div
                                    id={`command-${index}`}
                                    key={command.id}
                                    role="option"
                                    aria-selected={index === activeIndex}
                                    className={cx(
                                        'flex h-9 cursor-pointer items-center gap-3 rounded-[8px] px-2.5 text-[13.5px]/5 tracking-[-0.005em]',
                                        index === activeIndex ? 'bg-black/[0.055] text-fg-primary dark:bg-white/[0.075]' : 'text-fg-secondary',
                                    )}
                                    onMouseMove={() => setActiveIndex(index)}
                                    onClick={() => command.run()}
                                >
                                    <FilledIcon name={command.icon} className={index === activeIndex ? 'text-fg-primary' : 'text-fg-muted'} />
                                    <span className="min-w-0 truncate">{command.label}</span>
                                    {command.hint && <span className="ml-auto min-w-0 shrink truncate pl-3 text-[12px]/4 text-fg-muted">{command.hint}</span>}
                                </div>
                            ))}
                        </div>
                    ))}
                </div>

                <div
                    className="flex h-10 items-center gap-4 border-t-[0.5px] border-edge-row px-4 text-[11.5px]/4 text-fg-muted pointer-coarse:hidden"
                    aria-hidden="true"
                >
                    <span className="flex items-center gap-1.5">
                        <kbd className={kbd}>↑</kbd>
                        <kbd className={kbd}>↓</kbd> {trans('Move')}
                    </span>
                    <span className="flex items-center gap-1.5">
                        <kbd className={kbd}>↵</kbd> {trans('Open')}
                    </span>
                    <span className="ml-auto flex items-center gap-1.5">
                        <kbd className={kbd}>Esc</kbd> {trans('Close')}
                    </span>
                </div>
            </DialogContent>
        </Dialog>
    );
}
