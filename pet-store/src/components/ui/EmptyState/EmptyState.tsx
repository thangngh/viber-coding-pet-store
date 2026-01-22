import { ReactNode } from 'react';
import { Button } from '../Button';

interface EmptyStateProps {
    icon?: ReactNode;
    title: string;
    description?: string;
    actionLabel?: string;
    onAction?: () => void;
}

export function EmptyState({
    icon,
    title,
    description,
    actionLabel,
    onAction,
}: EmptyStateProps) {
    return (
        <div className="flex flex-col items-center justify-center p-12 text-center min-h-[300px]">
            {icon && <div className="text-4xl mb-6 opacity-60">{icon}</div>}
            <h3 className="text-lg font-semibold text-slate-800 mb-2">{title}</h3>
            {description && <p className="text-sm text-slate-500 mb-6 max-w-[320px]">{description}</p>}
            {actionLabel && onAction && (
                <Button onClick={onAction} variant="primary">
                    {actionLabel}
                </Button>
            )}
        </div>
    );
}
