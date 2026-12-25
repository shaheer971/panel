'use client';

import { useEffect } from 'react';
import type { RefObject } from 'react';

/**
 * On a phone the dashboard draws each table row as a short card (app.css, `.dash-table`), with
 * every cell under the name of its column. Cells don't know their column, so this gives each one
 * its header's text as `data-label`, and keeps doing so as rows come and go.
 */
const PLACEHOLDERS = new Set(['–', '—', '-']);

function labelCells(el: HTMLTableElement): void {
    const names = [...el.querySelectorAll(':scope > thead > tr > th')].flatMap((th) => {
        const span = Math.max(1, (th as HTMLTableCellElement).colSpan);
        const name = (th.textContent ?? '').trim();

        return Array.from({ length: span }, () => name);
    });
    if (names.length === 0) return;

    for (const row of el.querySelectorAll(':scope > tbody > tr')) {
        let column = 0;
        for (const cell of (row as HTMLTableRowElement).cells) {
            const text = (cell.textContent ?? '').trim();
            // A cell of only buttons (a row's menu) needs no name over it, and one that only
            // says "–" is left off the card.
            const name = text === '' ? '' : (names[column] ?? '');
            const blank = PLACEHOLDERS.has(text) && !cell.querySelector('a, button, input, select, textarea');
            if (cell.dataset.label !== name) cell.dataset.label = name;
            if (blank !== 'blank' in cell.dataset) {
                if (blank) cell.dataset.blank = '';
                else delete cell.dataset.blank;
            }
            column += Math.max(1, cell.colSpan);
        }
    }
}

export function useTableLabels(table: RefObject<HTMLTableElement | null>): void {
    useEffect(() => {
        const el = table.current;
        if (!el) return;

        labelCells(el);
        const observer = new MutationObserver(() => labelCells(el));
        observer.observe(el, { childList: true, subtree: true, characterData: true });

        return () => observer.disconnect();
    }, [table]);
}
