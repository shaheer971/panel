import { clsx } from 'clsx';
import type { ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

/** Joins classes without merging, the way a Vue component adds a parent's class to its root. */
export { clsx as cx } from 'clsx';
