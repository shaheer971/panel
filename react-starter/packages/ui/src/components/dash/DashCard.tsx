'use client';

import type { ElementType, HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../lib/utils';

export function DashCard({
    as: Tag = 'div',
    footer,
    className,
    children,
    ...rest
}: HTMLAttributes<HTMLElement> & { as?: ElementType; footer?: ReactNode }) {
    return (
        <Tag className={cx('dash-card flex flex-col', className)} {...rest}>
            {children}
            {footer && <div className="dash-card-footer">{footer}</div>}
        </Tag>
    );
}

export function DashCardRow({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
    return <div className={cx('dash-card-row', className)} {...rest} />;
}
