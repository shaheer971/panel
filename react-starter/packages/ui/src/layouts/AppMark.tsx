/** Your logo goes here. A plain mark so the starter carries no brand. */
export function AppMark({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 18 18" fill="currentColor" aria-hidden="true" className={className}>
            <rect x="1" y="1" width="7" height="7" rx="2" />
            <rect x="10" y="1" width="7" height="7" rx="3.5" opacity=".55" />
            <rect x="1" y="10" width="7" height="7" rx="3.5" opacity=".55" />
            <rect x="10" y="10" width="7" height="7" rx="2" />
        </svg>
    );
}
