'use client';

import type { AnchorHTMLAttributes, Ref } from 'react';
import { useNavigation } from '../lib/navigation';

/**
 * Stands in for a framework link. Internal paths go through the router; full
 * URLs, mail and phone links are plain anchors. Extra attributes pass through.
 */
export function AppLink({ href, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; ref?: Ref<HTMLAnchorElement> }) {
    const { Link } = useNavigation();
    const external = /^([a-z]+:)?\/\//i.test(href) || /^(mailto|tel):/i.test(href);

    return external ? <a href={href} {...props} /> : <Link href={href} {...props} />;
}
