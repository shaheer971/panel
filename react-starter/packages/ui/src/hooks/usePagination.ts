'use client';

import { useEffect, useMemo, useRef, useState } from 'react';

export const PAGE_SIZES = [25, 50, 100, 250];

function storedSize(key: string): number {
    try {
        const size = Number(window.localStorage.getItem(`page-size:${key}`));

        return PAGE_SIZES.includes(size) ? size : 50;
    } catch {
        return 50;
    }
}

/**
 * Pages over a list the page already has: the rows to show now, and where they sit in the whole.
 * The page size is remembered per list (`key`) on this browser. A change to any of `resetOn`
 * (search, filters, sort) goes back to the first page.
 */
export function usePagination<T>(items: T[], key: string, resetOn: unknown[] = []) {
    const [page, setPage] = useState(1);
    const [pageSize, setPageSizeState] = useState(50);
    const total = items.length;
    const pages = Math.max(1, Math.ceil(total / pageSize));
    const current = Math.min(page, pages);
    const paged = useMemo(
        () => items.slice((current - 1) * pageSize, current * pageSize),
        [items, current, pageSize],
    );

    // Read after mounting, so the server's HTML and the first render agree.
    useEffect(() => setPageSizeState(storedSize(key)), [key]);

    function setPageSize(size: number): void {
        setPageSizeState(size);
        setPage(1);
        try {
            window.localStorage.setItem(`page-size:${key}`, String(size));
        } catch {
            // Private windows can refuse storage; the size still holds for this visit.
        }
    }

    const reset = JSON.stringify(resetOn);
    const first = useRef(true);
    useEffect(() => {
        if (first.current) {
            first.current = false;
            return;
        }
        setPage(1);
    }, [reset]);

    // A list that shrinks (a refresh, a removal) can leave the page past its end.
    useEffect(() => {
        if (page > pages) setPage(pages);
    }, [page, pages]);

    return { page: current, setPage, pageSize, setPageSize, pages, paged, total };
}
