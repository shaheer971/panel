'use client';

import { DashButton } from '../components/dash/DashButton';
import { DashHeader } from '../components/dash/DashHeader';
import { EmptyArt } from '../components/dash/EmptyArt';
import { trans } from '../lib/i18n';

export function NotFoundPage() {
    return (
        <>
            <DashHeader crumbs={[{ label: trans('Not found') }]} />
            <div className="flex min-h-full flex-col items-center justify-center px-6 py-16 text-center">
                <EmptyArt kind="art" className="max-w-full" />
                <h1 className="mt-6 text-[15px]/6 font-medium tracking-[-0.01em] text-fg-primary">{trans('This page doesn’t exist')}</h1>
                <p className="mt-1 max-w-sm text-[13px]/5 text-fg-tertiary">{trans('It may have moved, or the link is wrong.')}</p>
                <DashButton className="mt-5" label={trans('Go home')} href="/" />
            </div>
        </>
    );
}
