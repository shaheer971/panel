'use client';

import { LoaderCircle } from 'lucide-react';
import type { ButtonHTMLAttributes, ComponentType, ReactNode } from 'react';
import { cx } from '../../lib/utils';
import { AppLink } from '../AppLink';
import { FilledIcon } from '../icons/FilledIcon';
import type { FilledIconName } from '../icons/filledIcons';

export type DashButtonProps = Omit<ButtonHTMLAttributes<HTMLElement>, 'type'> & {
    variant?: 'primary' | 'secondary' | 'danger';
    size?: 'md' | 'sm';
    icon?: ComponentType<{ strokeWidth?: number }> | FilledIconName;
    label?: string;
    href?: string;
    external?: boolean;
    /** The link is a file to save (a ZIP, a CSV), not a page to visit. */
    download?: boolean;
    type?: 'button' | 'submit' | 'reset';
    loading?: boolean;
    block?: boolean;
    children?: ReactNode;
    ref?: React.Ref<HTMLElement>;
};

export function DashButton({
    variant = 'secondary',
    size = 'md',
    icon,
    label,
    href,
    external = false,
    download = false,
    type = 'button',
    disabled = false,
    loading = false,
    block = false,
    className,
    children,
    ref,
    ...rest
}: DashButtonProps) {
    const inactive = disabled || loading;
    // The router only visits the app's own pages: mail, phone and file links are plain anchors.
    const plain = !!href && (download || /^(mailto|tel):/i.test(href));
    const classes = cx(
        'dash-button',
        `dash-button--${variant}`,
        {
            'dash-button--sm': size === 'sm',
            'dash-button--icon': !label && children == null,
            'w-full': block,
        },
        className,
    );
    const Icon = icon && typeof icon !== 'string' ? icon : null;
    const content = (
        <>
            {typeof icon === 'string' ? <FilledIcon name={icon} /> : Icon ? <Icon strokeWidth={1.4} /> : null}
            {children ?? label}
        </>
    );

    if (href && (external || plain)) {
        return (
            <a
                ref={ref as React.Ref<HTMLAnchorElement>}
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener' : undefined}
                download={download ? '' : undefined}
                className={classes}
                aria-disabled={inactive || undefined}
                {...rest}
            >
                {content}
            </a>
        );
    }

    if (href) {
        return (
            <AppLink ref={ref as React.Ref<HTMLAnchorElement>} href={href} className={classes} aria-disabled={inactive || undefined} {...rest}>
                {content}
            </AppLink>
        );
    }

    return (
        <button
            ref={ref as React.Ref<HTMLButtonElement>}
            type={type}
            className={classes}
            disabled={inactive}
            aria-busy={loading || undefined}
            {...rest}
        >
            {loading ? (
                <LoaderCircle className="animate-spin" strokeWidth={1.4} />
            ) : typeof icon === 'string' ? (
                <FilledIcon name={icon} />
            ) : Icon ? (
                <Icon strokeWidth={1.4} />
            ) : null}
            {children ?? label}
        </button>
    );
}
