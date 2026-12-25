'use client';

import { X } from 'lucide-react';
import { Dialog as DialogPrimitive } from 'radix-ui';
import { useRef } from 'react';
import type { ComponentProps, TouchEvent } from 'react';
import { cn } from '../../lib/utils';
import { Button } from './button';

export function Dialog(props: ComponentProps<typeof DialogPrimitive.Root>) {
    return <DialogPrimitive.Root data-slot="dialog" {...props} />;
}

export function DialogTrigger(props: ComponentProps<typeof DialogPrimitive.Trigger>) {
    return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />;
}

export function DialogPortal(props: ComponentProps<typeof DialogPrimitive.Portal>) {
    return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />;
}

export function DialogClose(props: ComponentProps<typeof DialogPrimitive.Close>) {
    return <DialogPrimitive.Close data-slot="dialog-close" {...props} />;
}

export function DialogOverlay({ className, ...props }: ComponentProps<typeof DialogPrimitive.Overlay>) {
    return (
        <DialogPrimitive.Overlay
            data-slot="dialog-overlay"
            className={cn(
                'data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/80',
                className,
            )}
            {...props}
        />
    );
}

/**
 * In the phone layout (html.mobile-ui, under 768px) every dialog is a bottom sheet (app.css), with
 * a handle at the top to drag it closed the way a phone's own sheets close. Elsewhere the handle
 * isn't drawn and none of this runs.
 */
function useGrab() {
    const state = useRef({ sheet: null as HTMLElement | null, startY: 0, startedAt: 0, dragged: 0 });
    const closeRef = useRef<HTMLButtonElement>(null);

    function grab(event: TouchEvent<HTMLDivElement>): void {
        const s = state.current;
        s.sheet = event.currentTarget.closest<HTMLElement>("[data-slot='dialog-content']");
        if (!s.sheet) return;
        s.startY = event.touches[0].clientY;
        s.startedAt = performance.now();
        s.dragged = 0;
        s.sheet.style.transition = 'none';
    }

    function drag(event: TouchEvent<HTMLDivElement>): void {
        const s = state.current;
        if (!s.sheet) return;
        s.dragged = Math.max(0, event.touches[0].clientY - s.startY);
        s.sheet.style.transform = `translateY(${s.dragged}px)`;
    }

    function release(): void {
        const s = state.current;
        const el = s.sheet;
        s.sheet = null;
        if (!el) return;

        // Far enough, or a quick flick down: it goes. Otherwise it springs back.
        const speed = s.dragged / Math.max(1, performance.now() - s.startedAt);
        if (s.dragged > 120 || (s.dragged > 40 && speed > 0.5)) {
            el.style.transition = 'transform 200ms cubic-bezier(0.4, 0, 1, 1)';
            el.style.transform = 'translateY(100%)';
            window.setTimeout(() => {
                // It's already off screen, so the usual closing animation would only jump it back.
                el.style.animation = 'none';
                closeRef.current?.click();
                window.setTimeout(() => {
                    el.style.removeProperty('animation');
                    el.style.removeProperty('transform');
                    el.style.removeProperty('transition');
                }, 400);
            }, 190);

            return;
        }

        el.style.transition = 'transform 280ms cubic-bezier(0.32, 0.72, 0, 1)';
        el.style.transform = '';
    }

    return { grab, drag, release, closeRef };
}

export function DialogContent({
    className,
    children,
    showCloseButton = true,
    ...props
}: ComponentProps<typeof DialogPrimitive.Content> & { showCloseButton?: boolean }) {
    const { grab, drag, release, closeRef } = useGrab();

    return (
        <DialogPortal>
            <DialogOverlay />
            <DialogPrimitive.Content
                data-slot="dialog-content"
                className={cn(
                    'bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid grid-cols-1 w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 sm:max-w-lg',
                    className,
                )}
                {...props}
            >
                <div
                    data-slot="dialog-grab"
                    aria-hidden="true"
                    onTouchStart={grab}
                    onTouchMove={drag}
                    onTouchEnd={release}
                    onTouchCancel={release}
                >
                    <span />
                </div>

                {children}

                {/* The drag handle closes the dialog through this, even when the close button is hidden. */}
                <DialogPrimitive.Close ref={closeRef} hidden tabIndex={-1} aria-hidden="true" />
                {showCloseButton && (
                    <DialogPrimitive.Close
                        data-slot="dialog-close"
                        className="absolute top-4 right-4 cursor-pointer rounded-md opacity-70 transition-opacity outline-none hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--ds-ring) disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
                    >
                        <X className="mi-close" />
                        <span className="sr-only">Close</span>
                    </DialogPrimitive.Close>
                )}
            </DialogPrimitive.Content>
        </DialogPortal>
    );
}

export function DialogScrollContent({ className, children, ...props }: ComponentProps<typeof DialogPrimitive.Content>) {
    return (
        <DialogPortal>
            <DialogPrimitive.Overlay className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0">
                <DialogPrimitive.Content
                    className={cn(
                        'relative z-50 grid w-full max-w-lg my-8 gap-4 border border-border bg-background p-6 shadow-lg duration-200 sm:rounded-lg md:w-full',
                        className,
                    )}
                    onPointerDownOutside={(event) => {
                        const original = event.detail.originalEvent;
                        const target = original.target as HTMLElement;
                        if (original.offsetX > target.clientWidth || original.offsetY > target.clientHeight) {
                            event.preventDefault();
                        }
                    }}
                    {...props}
                >
                    {children}
                    <DialogPrimitive.Close className="absolute top-4 right-4 p-0.5 transition-colors rounded-md hover:bg-secondary">
                        <X className="w-4 h-4" />
                        <span className="sr-only">Close</span>
                    </DialogPrimitive.Close>
                </DialogPrimitive.Content>
            </DialogPrimitive.Overlay>
        </DialogPortal>
    );
}

export function DialogHeader({ className, ...props }: ComponentProps<'div'>) {
    return <div data-slot="dialog-header" className={cn('flex flex-col gap-2 text-center sm:text-left', className)} {...props} />;
}

export function DialogFooter({
    className,
    showCloseButton = false,
    children,
    ...props
}: ComponentProps<'div'> & { showCloseButton?: boolean }) {
    return (
        <div
            data-slot="dialog-footer"
            className={cn('flex flex-col-reverse gap-2 sm:flex-row sm:justify-end', className)}
            {...props}
        >
            {children}
            {showCloseButton && (
                <DialogPrimitive.Close asChild>
                    <Button variant="outline">Close</Button>
                </DialogPrimitive.Close>
            )}
        </div>
    );
}

export function DialogTitle({ className, ...props }: ComponentProps<typeof DialogPrimitive.Title>) {
    return <DialogPrimitive.Title data-slot="dialog-title" className={cn('text-lg leading-none font-semibold', className)} {...props} />;
}

export function DialogDescription({ className, ...props }: ComponentProps<typeof DialogPrimitive.Description>) {
    return (
        <DialogPrimitive.Description
            data-slot="dialog-description"
            className={cn('text-muted-foreground text-sm', className)}
            {...props}
        />
    );
}
