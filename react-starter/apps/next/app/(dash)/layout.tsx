import type { ReactNode } from 'react';
import { AppShell } from '@starter/ui/layouts';

export default function DashLayout({ children }: { children: ReactNode }) {
    return <AppShell>{children}</AppShell>;
}
