import React from 'react';

interface SkeletonProps {
    variant?: 'text' | 'circular' | 'rectangular' | 'rounded';
    width?: string | number;
    height?: string | number;
    className?: string;
}

export function Skeleton({
    variant = 'text',
    width,
    height,
    className = '',
}: SkeletonProps) {
    const style: React.CSSProperties = {};

    if (width) style.width = typeof width === 'number' ? `${width}px` : width;
    if (height) style.height = typeof height === 'number' ? `${height}px` : height;

    const variantClass =
        variant === 'circular'
            ? 'rounded-full'
            : variant === 'rectangular'
            ? 'rounded-none'
            : variant === 'rounded'
            ? 'rounded-[12px]'
            : 'h-4 rounded-[4px]';

    const classes = [
        'skeleton-base animate-shimmer',
        variant === 'text' ? 'h-4 mb-2' : '',
        variantClass,
        className,
    ]
        .filter(Boolean)
        .join(' ');

    return <div className={classes} style={style} />;
}

// Pre-built skeleton variants for common use cases
export function ProductCardSkeleton() {
    return (
        <div className="bg-white rounded-[16px] overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
            <Skeleton variant="rounded" height={200} />
            <div className="p-4 flex flex-col gap-2">
                <Skeleton variant="text" width="80%" />
                <Skeleton variant="text" width="60%" />
                <Skeleton variant="text" width="40%" height={24} />
            </div>
        </div>
    );
}

export function ShopCardSkeleton() {
    return (
        <div className="bg-white rounded-[16px] overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
            <Skeleton variant="rectangular" height={120} />
            <div className="p-4 flex flex-col gap-3">
                <div className="flex gap-4 -mt-10">
                    <Skeleton variant="circular" width={60} height={60} />
                    <div className="flex-1 flex flex-col gap-2 mt-3">
                        <Skeleton variant="text" width="70%" />
                        <Skeleton variant="text" width="50%" />
                    </div>
                </div>
                <Skeleton variant="text" width="100%" />
                <Skeleton variant="text" width="80%" />
            </div>
        </div>
    );
}
