import React from 'react';
import { cn } from './Button';

export function Card({ className, children, ...props }: any) {
    return (
        <div className={cn('bg-white rounded-xl border border-slate-200 shadow-sm dark:bg-slate-900 dark:border-slate-800', className)} {...props}>
            {children}
        </div>
    );
}

export function CardHeader({ className, children, ...props }: any) {
    return (
        <div className={cn('p-6 border-b border-slate-100 dark:border-slate-800', className)} {...props}>
            {children}
        </div>
    );
}

export function CardTitle({ className, children, ...props }: any) {
    return (
        <h3 className={cn('text-lg font-semibold text-slate-900 dark:text-slate-50', className)} {...props}>
            {children}
        </h3>
    );
}

export function CardContent({ className, children, ...props }: any) {
    return (
        <div className={cn('p-6', className)} {...props}>
            {children}
        </div>
    );
}
