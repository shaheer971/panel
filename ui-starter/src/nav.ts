import type { FilledIconName } from '@/components/icons/filledIcons';

export type NavItem = {
    key: string;
    label: string;
    icon: FilledIconName;
    href: string;
    badge?: number;
    children?: { key: string; label: string; href: string }[];
};

/** The sidebar. Change these to your app's pages. */
export const appName = 'Starter';

export const mainNav: NavItem[] = [
    { key: 'home', label: 'Home', icon: 'house-fill', href: '/' },
    {
        key: 'items',
        label: 'Items',
        icon: 'machines-fill',
        href: '/items',
        children: [
            { key: 'items-all', label: 'All items', href: '/items' },
            { key: 'items-detail', label: 'Item detail', href: '/items/1' },
        ],
    },
    { key: 'activity', label: 'Activity', icon: 'activity-fill', href: '/activity' },
    { key: 'components', label: 'Components', icon: 'layout-grid', href: '/components', badge: 3 },
];

export const otherNav: NavItem[] = [
    { key: 'settings', label: 'Settings', icon: 'settings-fill', href: '/settings' },
];
