'use client';

import type { DashCrumb } from '../../hooks/useDashShell';
import { cx } from '../../lib/utils';
import { AppLink } from '../AppLink';
import { FilledIcon } from '../icons/FilledIcon';
import { svgs } from './assets/svgs';

export function DashBreadcrumb({ crumbs, leading = true }: { crumbs: DashCrumb[]; leading?: boolean }) {
    return (
        <ol className="flex min-w-0 items-center gap-2.5">
            {crumbs.map((crumb, index) => {
                const last = index === crumbs.length - 1;
                const linked = crumb.href && !last;
                const classes = cx(
                    'flex min-w-0 items-center gap-1.5 rounded-[5px] text-[13px]/5 font-medium tracking-[-0.01em] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--ds-ring)',
                    last ? 'text-fg-primary' : 'text-fg-secondary transition-colors hover:text-fg-primary',
                );
                const content = (
                    <>
                        {crumb.image ? (
                            <img src={crumb.image} alt="" className="size-4 shrink-0 rounded-[4px] object-cover" />
                        ) : crumb.icon ? (
                            <FilledIcon name={crumb.icon} className="text-fg-muted" />
                        ) : null}
                        <span className="truncate">{crumb.label}</span>
                    </>
                );

                return (
                    <li key={`${index}-${crumb.label}`} className={cx('flex min-w-0 items-center gap-2.5', last ? 'shrink' : 'shrink-0')}>
                        {(leading || index > 0) && (
                            <span
                                className="flex h-[9px] w-1 shrink-0 overflow-visible text-fg-faint"
                                aria-hidden="true"
                                dangerouslySetInnerHTML={{ __html: svgs['crumb-separator'] }}
                            />
                        )}
                        {linked ? (
                            <AppLink href={crumb.href!} className={classes}>
                                {content}
                            </AppLink>
                        ) : (
                            <span className={classes} aria-current={last ? 'page' : undefined}>
                                {content}
                            </span>
                        )}
                    </li>
                );
            })}
        </ol>
    );
}
