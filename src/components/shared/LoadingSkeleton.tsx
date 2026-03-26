/**
 * LoadingSkeleton — shimmer/pulse skeleton cards matching the glass-panel design.
 * Variants: card, stat, table-row, full-page.
 */

interface LoadingSkeletonProps {
    variant?: 'card' | 'stat' | 'table-row' | 'full-page';
    count?: number;
}

function Shimmer({ className = '' }: { className?: string }) {
    return (
        <div className={`animate-pulse rounded-lg bg-white/[0.06] ${className}`} />
    );
}

function StatSkeleton() {
    return (
        <div className="glass-panel rounded-xl p-4 flex items-center justify-between relative overflow-hidden">
            <div className="flex-1 space-y-3">
                <Shimmer className="h-3 w-24" />
                <Shimmer className="h-7 w-16" />
                <Shimmer className="h-2.5 w-32" />
            </div>
            <Shimmer className="size-12 rounded-lg shrink-0" />
        </div>
    );
}

function CardSkeleton() {
    return (
        <div className="glass-panel rounded-xl p-5 space-y-4">
            <div className="flex justify-between items-start">
                <Shimmer className="h-4 w-28" />
                <Shimmer className="h-4 w-16" />
            </div>
            <Shimmer className="h-5 w-3/4" />
            <div className="space-y-2">
                <Shimmer className="h-3 w-full" />
                <Shimmer className="h-3 w-5/6" />
            </div>
            <Shimmer className="h-10 w-full rounded-lg" />
        </div>
    );
}

function TableRowSkeleton() {
    return (
        <div className="flex items-center gap-4 px-4 py-3 border-b border-glass-border">
            <Shimmer className="size-8 rounded-full shrink-0" />
            <div className="flex-1 space-y-2">
                <Shimmer className="h-3.5 w-32" />
                <Shimmer className="h-2.5 w-20" />
            </div>
            <Shimmer className="h-6 w-16 rounded-full" />
        </div>
    );
}

function FullPageSkeleton() {
    return (
        <div className="w-full h-full p-6 space-y-6 animate-in fade-in">
            {/* Top stat row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <StatSkeleton />
                <StatSkeleton />
                <StatSkeleton />
            </div>
            {/* Main content area */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <CardSkeleton />
                <div className="space-y-3">
                    <TableRowSkeleton />
                    <TableRowSkeleton />
                    <TableRowSkeleton />
                    <TableRowSkeleton />
                </div>
            </div>
        </div>
    );
}

export default function LoadingSkeleton({ variant = 'full-page', count = 1 }: LoadingSkeletonProps) {
    if (variant === 'full-page') return <FullPageSkeleton />;

    const Component = variant === 'stat' ? StatSkeleton
        : variant === 'table-row' ? TableRowSkeleton
            : CardSkeleton;

    return (
        <>
            {Array.from({ length: count }, (_, i) => (
                <Component key={i} />
            ))}
        </>
    );
}
