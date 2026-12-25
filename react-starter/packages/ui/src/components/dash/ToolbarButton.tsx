'use client';

import type { ButtonHTMLAttributes, Ref } from 'react';
import { cx } from '../../lib/utils';
import { FilledIcon } from '../icons/FilledIcon';
import type { FilledIconName } from '../icons/filledIcons';
import { svgs } from './assets/svgs';

export function ToolbarButton({
    icon,
    label,
    menu = false,
    active = false,
    className,
    children,
    ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & {
    icon?: FilledIconName;
    label?: string;
    menu?: boolean;
    active?: boolean;
    ref?: Ref<HTMLButtonElement>;
}) {
    return (
        <button
            type="button"
            className={cx(
                'flex h-8 shrink-0 cursor-pointer items-center gap-[7px] rounded-[8px] border-[0.5px] border-edge-control bg-surface-control pr-3 pl-2.5 font-ui text-[13px]/5 font-medium tracking-[-0.01em] whitespace-nowrap transition-colors duration-150 hover:text-fg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--ds-ring) data-[state=open]:text-fg-primary',
                active ? 'text-fg-primary' : 'text-fg-secondary',
                className,
            )}
            {...rest}
        >
            {icon && <FilledIcon name={icon} className="text-fg-muted" />}
            {children ?? label}
            {menu && (
                <span
                    className="flex size-[13px] shrink-0 text-fg-muted"
                    aria-hidden="true"
                    dangerouslySetInnerHTML={{ __html: svgs['chevron-small'] }}
                />
            )}
        </button>
    );
}
