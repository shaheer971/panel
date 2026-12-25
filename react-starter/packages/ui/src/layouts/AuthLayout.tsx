'use client';

import type { ReactNode } from 'react';
import { AppLink } from '../components/AppLink';
import { appName } from '../nav';
import { AppMark } from './AppMark';
import { PixelBand } from './PixelBand';

/** The sign-in pages: a form on the left, an animated band and a preview on the right. */
export function AuthLayout({ title, description, children }: { title?: string; description?: string; children?: ReactNode }) {
    return (
        <div className="au flex min-h-svh font-ui antialiased">
            <div className="flex min-w-0 flex-1 flex-col px-5 pt-6 pb-8 sm:px-8 sm:pt-7">
                <header className="flex items-center justify-between gap-4">
                    <AppLink
                        href="/"
                        className="inline-flex items-center gap-[9px] text-(--au-ink) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--au-muted)"
                    >
                        <AppMark className="size-[20px]" />
                        <span className="text-[19px]/[22px] font-semibold tracking-[-0.03em]">{appName}</span>
                    </AppLink>
                </header>
                <main id="main" className="flex flex-1 flex-col items-center justify-center py-14">
                    <div className="w-full max-w-[360px]">
                        {title && (
                            <>
                                <h1 className="au-title">{title}</h1>
                                {description && <p className="au-lede">{description}</p>}
                            </>
                        )}
                        <div className={title ? 'mt-8' : ''}>{children}</div>
                    </div>
                </main>
            </div>
            <PixelBand className="hidden lg:block">
                <div className="absolute top-[24%] left-[10%] w-[1200px] overflow-hidden border border-r-0 border-white/[0.16] bg-[#181818] shadow-[0_1px_2px_rgb(20_19_30/0.5),0_32px_80px_-24px_rgb(20_19_30/0.85)]">
                    <img src="/images/preview.png" alt="" width="1440" height="900" className="block h-auto w-full select-none" />
                </div>
            </PixelBand>
        </div>
    );
}
