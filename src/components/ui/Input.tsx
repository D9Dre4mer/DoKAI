import React from 'react';
import { cn } from './Button';

export const Input = React.forwardRef(({ className, ...props }: any, ref: any) => {
    return (
        <input
            ref={ref}
            className={cn(
                'flex h-10 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-50 dark:placeholder:text-slate-500',
                className
            )}
            {...props}
        />
    );
});

Input.displayName = 'Input';
