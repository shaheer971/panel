'use client';

import { X } from 'lucide-react';
import { Fragment, useEffect, useState } from 'react';
import { AppLink } from '../components/AppLink';
import { SectionLabel } from '../components/dash/SectionLabel';
import { FilledIcon } from '../components/icons/FilledIcon';
import { useCommandPalette } from '../hooks/useCommandPalette';
import { trans } from '../lib/i18n';
import { usePathname } from '../lib/navigation';
import { cx } from '../lib/utils';
import { appName, mainNav, otherNav } from '../nav';
import type { NavItem } from '../nav';
import { AccountMenu } from './AccountMenu';
import { AppMark } from './AppMark';
import { SidebarItem } from './SidebarItem';
import { SidebarSubItem } from './SidebarSubItem';

const focusRing = 'focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-(--ds-ring)';

export function AppSidebar({
    collapsed = false,
    collapsible = false,
    closable = false,
    className,
    onToggle,
    onClose,
}: {
    collapsed?: boolean;
    collapsible?: boolean;
    closable?: boolean;
    className?: string;
    onToggle?: () => void;
    onClose?: () => void;
}) {
    const path = usePathname();
    const palette = useCommandPalette();

    const isCurrent = (href: string) => (href === '/' ? path === '/' : path === href || path.startsWith(`${href}/`));
    const exact = (href: string) => path === href;
    const groupFor = () => mainNav.find((item) => item.children?.length && isCurrent(item.href))?.key ?? null;

    const [openGroup, setOpenGroup] = useState<string | null>(groupFor);
    useEffect(() => {
        setOpenGroup((current) => groupFor() ?? current);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [path]);

    const groupState = (item: NavItem): 'open' | 'closed' | null => {
        if (!item.children?.length) return null;
        return openGroup === item.key ? 'open' : 'closed';
    };
    const toggleGroup = (key: string) => setOpenGroup((current) => (current === key ? null : key));

    return (
        <div className={cx('flex h-full flex-col overflow-hidden bg-surface-sidebar font-ui text-fg-primary', className)}>
            <div className={cx('flex h-14 shrink-0 items-center border-b-[0.5px] border-edge', collapsed ? 'justify-center' : 'gap-3 pr-3 pl-[23px]')}>
                {!collapsed ? (
                    <>
                        <AppLink href="/" className={cx('flex min-w-0 items-center gap-3 rounded-[5px]', focusRing)}>
                            <AppMark className="size-[18px] shrink-0 text-fg-primary" />
                            <span className="truncate text-[14px]/5 font-medium tracking-[-0.015em] text-fg-primary">{appName}</span>
                        </AppLink>
                        <span className="flex-1" />
                        {collapsible && (
                            <button
                                type="button"
                                className={cx(
                                    'flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-[6px] text-fg-tertiary transition-colors hover:bg-surface-hover hover:text-fg-secondary',
                                    focusRing,
                                )}
                                aria-label={trans('Collapse sidebar')}
                                aria-expanded="true"
                                onClick={onToggle}
                            >
                                <FilledIcon name="sidebar" />
                            </button>
                        )}
                        {closable && (
                            <button
                                type="button"
                                className={cx(
                                    'flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-[6px] text-fg-tertiary transition-colors hover:bg-surface-hover hover:text-fg-secondary',
                                    focusRing,
                                )}
                                aria-label={trans('Close navigation')}
                                onClick={onClose}
                            >
                                <X className="size-4" strokeWidth={1.6} />
                            </button>
                        )}
                    </>
                ) : (
                    <button
                        type="button"
                        className={cx(
                            'group flex size-8 cursor-pointer items-center justify-center rounded-[8px] text-fg-primary transition-colors hover:bg-surface-hover',
                            focusRing,
                        )}
                        aria-label={trans('Expand sidebar')}
                        aria-expanded="false"
                        onClick={onToggle}
                    >
                        <AppMark className="size-[18px] group-hover:hidden group-focus-visible:hidden" />
                        <span className="hidden text-fg-tertiary group-hover:flex group-focus-visible:flex">
                            <FilledIcon name="sidebar" />
                        </span>
                    </button>
                )}
            </div>

            <nav className="flex min-h-0 grow [scrollbar-width:thin] flex-col overflow-x-hidden overflow-y-auto" aria-label={trans('Main')}>
                <div className={cx('flex flex-col gap-1 pt-2.5 pb-3.5', collapsed ? 'items-center px-3' : 'px-3')}>
                    {!collapsed ? (
                        <div className="w-full pb-1.5">
                            <button
                                type="button"
                                className={cx(
                                    'flex h-8 w-full cursor-pointer items-center gap-2 rounded-[7px] border-[0.5px] border-edge-row bg-surface-well px-[9px] text-left shadow-[inset_0_1px_2px_rgb(0_0_0/0.4)] transition-colors hover:border-edge-field',
                                    focusRing,
                                )}
                                onClick={() => palette.show()}
                            >
                                <FilledIcon name="search-fill" size={14} className="text-fg-muted" />
                                <span className="min-w-0 flex-1 truncate text-[12.5px]/4 tracking-[-0.005em] text-fg-faint">{trans('Search')}</span>
                                <kbd
                                    className="flex h-[18px] shrink-0 items-center rounded-[4px] border-[0.5px] border-edge-control bg-surface-badge px-[5px] font-ui-mono text-[11px]/3.5 text-fg-tertiary dark:bg-[#1f1f1f] pointer-coarse:hidden"
                                    aria-hidden="true"
                                >
                                    ⌘K
                                </kbd>
                            </button>
                        </div>
                    ) : (
                        <button
                            type="button"
                            className={cx(
                                'flex size-8 cursor-pointer items-center justify-center rounded-[8px] text-fg-tertiary transition-colors hover:bg-surface-hover hover:text-fg-secondary',
                                focusRing,
                            )}
                            aria-label={trans('Search')}
                            onClick={() => palette.show()}
                        >
                            <FilledIcon name="search-fill" />
                        </button>
                    )}
                    {mainNav.map((item) => (
                        <Fragment key={item.key}>
                            <SidebarItem
                                label={item.label}
                                icon={item.icon}
                                href={item.href}
                                current={isCurrent(item.href)}
                                badge={item.badge}
                                group={groupState(item)}
                                collapsed={collapsed}
                                className={collapsed ? 'w-8!' : undefined}
                                onToggle={() => toggleGroup(item.key)}
                            />
                            {!collapsed && groupState(item) === 'open' && (
                                <div className="flex w-full flex-col">
                                    {item.children!.map((child, index) => (
                                        <SidebarSubItem
                                            key={child.key}
                                            label={child.label}
                                            href={child.href}
                                            current={exact(child.href)}
                                            last={index === item.children!.length - 1}
                                        />
                                    ))}
                                </div>
                            )}
                        </Fragment>
                    ))}
                </div>

                <div className="h-[0.5px] shrink-0 bg-edge" aria-hidden="true" />

                <div className={cx('flex flex-col gap-1 pt-2.5', collapsed ? 'items-center px-3 pb-3' : 'px-3')}>
                    {!collapsed && <SectionLabel>{trans('Other')}</SectionLabel>}
                    {otherNav.map((item) => (
                        <SidebarItem
                            key={item.key}
                            label={item.label}
                            icon={item.icon}
                            href={item.href}
                            current={isCurrent(item.href)}
                            collapsed={collapsed}
                            className={collapsed ? 'w-8!' : undefined}
                        />
                    ))}
                </div>

                <div className="min-h-4 grow" />
            </nav>

            <div className={cx('shrink-0 border-t-[0.5px] border-edge', { 'flex justify-center py-2': collapsed })}>
                <AccountMenu compact={collapsed} />
            </div>
        </div>
    );
}
