'use client';

import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { cx } from '../lib/utils';

// An animated band of 16px squares, each picking between two neighbouring colours on a 4x4
// ordered dither, purple through to royal blue and back, drifting slowly at about twelve
// frames a second while it's on screen. Below 1024px it's hidden and never drawn.

const CELL = 16;
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const LOOP = ['#c4a8ff', '#a879ff', '#8f72fb', '#7668f6', '#5d62ea', '#4455d9', '#3a49c9', '#4455d9', '#5d62ea', '#7668f6', '#8f72fb', '#a879ff'];

export function PixelBand({ className, children }: { className?: string; children?: ReactNode }) {
    const band = useRef<HTMLDivElement>(null);
    const canvas = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        let drift = 0;
        let on = false;
        let last = 0;
        let frame = 0;

        function paint(): void {
            const el = canvas.current;
            const context = el?.getContext('2d');
            if (!el || !context) return;

            const w = el.clientWidth;
            const h = el.clientHeight;
            if (!w || !h) return;

            const dpr = Math.min(2, window.devicePixelRatio || 1);
            if (el.width !== Math.round(w * dpr) || el.height !== Math.round(h * dpr)) {
                el.width = Math.round(w * dpr);
                el.height = Math.round(h * dpr);
            }
            context.setTransform(dpr, 0, 0, dpr, 0, 0);

            const cols = Math.ceil(w / CELL);
            const rows = Math.ceil(h / CELL);
            const n = LOOP.length;
            for (let r = 0; r < rows; r++) {
                for (let c = 0; c < cols; c++) {
                    const t = (0.72 * (c / cols) + 0.28 * (r / rows)) * 0.5 + drift;
                    const at = (((t % 1) + 1) % 1) * n;
                    const i = Math.floor(at);
                    const pick = at - i > (B4[(r & 3) * 4 + (c & 3)] + 0.5) / 16 ? (i + 1) % n : i;
                    context.fillStyle = LOOP[pick];
                    context.fillRect(c * CELL, r * CELL, CELL, CELL);
                }
            }
        }

        function tick(now: number): void {
            if (!on) return;
            if (now - last > 80) {
                drift = (drift + (now - (last || now)) / 1000 / 60) % 1;
                last = now;
                paint();
            }
            frame = requestAnimationFrame(tick);
        }

        paint();
        const resize = new ResizeObserver(paint);
        if (canvas.current) resize.observe(canvas.current);
        let seen: IntersectionObserver | undefined;
        if (band.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            seen = new IntersectionObserver(([entry]) => {
                const was = on;
                on = !!entry?.isIntersecting;
                if (on && !was) {
                    last = 0;
                    frame = requestAnimationFrame(tick);
                }
            });
            seen.observe(band.current);
        }

        return () => {
            on = false;
            cancelAnimationFrame(frame);
            resize.disconnect();
            seen?.disconnect();
        };
    }, []);

    return (
        <div
            ref={band}
            className={cx('sticky top-0 h-svh w-1/2 max-w-[880px] shrink-0 overflow-hidden border-l border-white/[0.09]', className)}
            aria-hidden="true"
        >
            <canvas ref={canvas} className="absolute inset-0 size-full" />
            {children}
        </div>
    );
}
