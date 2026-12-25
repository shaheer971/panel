'use client';

import { AppLink } from '../AppLink';

export type Bar = { key: string | number; label: string; value: number; href?: string };

const BAR_HEIGHT = 213;
const ticks = [100, 75, 50, 25, 0];

/** Values are percentages (0 to 100). Bars turn amber at `warm` and red at `hot`. */
export function BarChart({ bars, warm = 60, hot = 80 }: { bars: Bar[]; warm?: number; hot?: number }) {
    function tone(value: number): string {
        if (value >= hot) return 'bg-status-down';
        if (value >= warm) return 'bg-[#d4900f] dark:bg-[#f5a833]';
        return 'bg-[#d4d4d4] group-hover:bg-[#c4c4c4] dark:bg-[#4d4d4d] dark:group-hover:bg-[#5a5a5a]';
    }

    function height(value: number): string {
        return `${Math.max(2, Math.round((Math.min(value, 100) / 100) * BAR_HEIGHT))}px`;
    }

    return (
        <div className="flex grow gap-2.5 pt-4 pr-4 pb-3 pl-3.5">
            <div className="relative h-[235px] w-7 shrink-0 text-[11px]/[14px] text-fg-faint" aria-hidden="true">
                {ticks.map((tick) => (
                    <span key={tick} className="absolute left-0" style={{ top: `${((100 - tick) / 100) * BAR_HEIGHT - 7}px` }}>
                        {tick ? `${tick}%` : '0'}
                    </span>
                ))}
            </div>
            <ol className="flex h-[235px] min-w-0 grow items-end gap-3">
                {bars.map((bar) => {
                    const classes =
                        'group flex h-full min-w-0 grow flex-col items-center justify-end gap-2 rounded-md focus-visible:outline-2 focus-visible:outline-(--ds-ring)';
                    const content = (
                        <>
                            <span
                                className={`w-7 shrink-0 rounded-t-[5px] transition-colors ${tone(bar.value)}`}
                                style={{ height: height(bar.value) }}
                            />
                            <span className="max-w-full truncate text-[11px]/[14px] text-fg-muted transition-colors group-hover:text-fg-secondary">
                                {bar.label}
                            </span>
                        </>
                    );

                    return (
                        <li key={bar.key} className="flex h-full min-w-0 flex-1">
                            {bar.href ? (
                                <AppLink href={bar.href} className={classes} title={`${bar.label}: ${bar.value}%`}>
                                    {content}
                                </AppLink>
                            ) : (
                                <span className={classes} title={`${bar.label}: ${bar.value}%`}>
                                    {content}
                                </span>
                            )}
                        </li>
                    );
                })}
            </ol>
        </div>
    );
}
