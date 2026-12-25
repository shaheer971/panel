'use client';

import { ChevronsUpDown, LogOut, Monitor, Moon, Settings, Sun } from 'lucide-react';
import { DashAvatar } from '../components/dash/DashAvatar';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '../components/ui/dropdown-menu';
import { useAppearance } from '../hooks/useAppearance';
import type { Appearance } from '../hooks/useAppearance';
import { trans } from '../lib/i18n';
import { useNavigate } from '../lib/navigation';
import { cx } from '../lib/utils';

// Replace with your signed-in user.
const user = { name: 'Alex Morgan', email: 'alex@example.com' };

export function AccountMenu({ compact = false }: { compact?: boolean }) {
    const navigate = useNavigate();
    const { appearance, setAppearance } = useAppearance();

    return (
        <DropdownMenu>
            <DropdownMenuTrigger
                className={cx(
                    'flex cursor-pointer items-center gap-2.5 text-left transition-colors hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-(--ds-ring)',
                    compact ? 'size-9 justify-center rounded-full' : 'h-[60px] w-full px-[15px]',
                )}
            >
                <DashAvatar name={user.name} size={28} />
                {!compact && (
                    <>
                        <span className="flex min-w-0 flex-1 flex-col">
                            <span className="truncate text-[13px]/4 font-medium tracking-[-0.01em] text-fg-primary">{user.name}</span>
                            <span className="truncate text-[12px]/4 text-fg-tertiary">{user.email}</span>
                        </span>
                        <ChevronsUpDown className="size-4 shrink-0 text-fg-muted" strokeWidth={1.6} />
                    </>
                )}
            </DropdownMenuTrigger>
            <DropdownMenuContent className="ds-modal w-60 font-ui" side={compact ? 'right' : 'top'} align="start">
                <DropdownMenuLabel className="flex flex-col">
                    <span className="text-[13px] font-medium">{user.name}</span>
                    <span className="text-[12px] font-normal text-fg-tertiary">{user.email}</span>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuRadioGroup value={appearance} onValueChange={(value) => setAppearance(value as Appearance)}>
                    <DropdownMenuRadioItem value="light">
                        <Sun className="size-4" /> {trans('Light')}
                    </DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="dark">
                        <Moon className="size-4" /> {trans('Dark')}
                    </DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="system">
                        <Monitor className="size-4" /> {trans('System')}
                    </DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem onSelect={() => navigate('/settings')}>
                    <Settings className="size-4" /> {trans('Settings')}
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => navigate('/login')}>
                    <LogOut className="size-4" /> {trans('Sign out')}
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
