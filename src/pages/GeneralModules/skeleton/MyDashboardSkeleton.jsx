
function SkeletonBlock({ className = "" }) {
    return (
        <div className={`animate-pulse rounded-lg bg-[#18344f]/80 ${className}`} />
    );
}

function StatSkeleton() {
    return (
        <div className="rounded-2xl border border-[#1b3b5b] bg-gradient-to-br from-[#0b2038] to-[#071629] p-5">
            <div className="flex items-start justify-between gap-3">
                <div className="flex-1 space-y-3">
                    <SkeletonBlock className="h-4 w-36" />
                    <SkeletonBlock className="mt-3 h-9 w-24" />
                    <SkeletonBlock className="h-3 w-32" />
                </div>
                <SkeletonBlock className="h-11 w-11 rounded-xl" />
            </div>
        </div>
    );
}

function PanelSkeleton({ titleWidth = "w-36", children, className = "" }) {
    return (
        <section className={`overflow-hidden rounded-2xl border border-[#1b3b5b] bg-[#081a2e]/90 shadow-[0_10px_35px_rgba(0,0,0,0.12)] ${className}`}>
            <div className="flex items-center gap-3 border-b border-[#193653] px-5 py-4 sm:px-6">
                <SkeletonBlock className="h-9 w-9 rounded-xl" />
                <div className="flex-1 space-y-2">
                    <SkeletonBlock className={`h-4 ${titleWidth}`} />
                    <SkeletonBlock className="h-3 w-44" />
                </div>
                <SkeletonBlock className="h-6 w-20 rounded-full" />
            </div>
            {children}
        </section>
    );
}

const MyDashboardSkeleton = () => {
    return (
        <div className="min-h-full space-y-7 text-slate-100">

            {/* Header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="space-y-3">
                    <SkeletonBlock className="h-3 w-28" />
                    <SkeletonBlock className="h-8 w-48 sm:w-56" />
                    <SkeletonBlock className="h-4 w-64 max-w-full" />
                </div>

                <SkeletonBlock className="h-11 w-52 rounded-xl" />
            </div>

            {/* Employee Profile Strip */}
            <div className="rounded-2xl border border-[#244663] bg-gradient-to-r from-[#0b2540] via-[#0a1d32] to-[#071629] p-4 sm:p-6">
                <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
                    <div className="flex min-w-0 items-center gap-4">
                        <SkeletonBlock className="h-16 w-16 shrink-0 rounded-2xl sm:h-[76px] sm:w-[76px]" />

                        <div className="min-w-0 flex-1 space-y-3">
                            <div className="flex flex-wrap items-center gap-3">
                                <SkeletonBlock className="h-6 w-40 sm:w-52" />
                                <SkeletonBlock className="h-5 w-20 rounded-full" />
                            </div>

                            <SkeletonBlock className="h-4 w-56 max-w-full" />

                            <div className="flex flex-wrap gap-x-5 gap-y-3 pt-1">
                                <SkeletonBlock className="h-3 w-28" />
                                <SkeletonBlock className="h-3 w-36" />
                                <SkeletonBlock className="h-3 w-32" />
                                <SkeletonBlock className="h-3 w-44" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Personal Stats */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {Array.from({ length: 4 }).map((_, index) => (
                    <StatSkeleton key={index} />
                ))}
            </div>

            {/* Attendance + Leave Balance */}
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

                {/* Today's Attendance */}
                <PanelSkeleton
                    titleWidth="w-40"
                    className="xl:col-span-2"
                >
                    <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-3 sm:p-6">
                        {Array.from({ length: 3 }).map((_, index) => (
                            <div
                                key={index}
                                className="rounded-xl border border-[#244663] bg-[#061426]/60 p-4"
                            >
                                <SkeletonBlock className="h-3 w-20" />
                                <SkeletonBlock className="mt-4 h-7 w-28" />
                                <SkeletonBlock className="mt-2 h-3 w-24" />
                            </div>
                        ))}
                    </div>

                    <div className="flex flex-col justify-between gap-3 border-t border-[#193653] px-5 py-4 sm:flex-row sm:items-center sm:px-6">
                        <SkeletonBlock className="h-3 w-64 max-w-full" />
                        <SkeletonBlock className="h-10 w-40 rounded-xl" />
                    </div>
                </PanelSkeleton>

                {/* Leave Balance */}
                <PanelSkeleton titleWidth="w-36">
                    <div className="space-y-6 p-5 sm:p-6">
                        {Array.from({ length: 2 }).map((_, index) => (
                            <div key={index}>
                                <div className="mb-3 flex items-center justify-between gap-3">
                                    <SkeletonBlock className="h-4 w-24" />
                                    <SkeletonBlock className="h-4 w-24" />
                                </div>
                                <SkeletonBlock className="h-2 w-full rounded-full" />
                                <SkeletonBlock className="mt-2 h-3 w-32" />
                            </div>
                        ))}

                        <div className="rounded-xl border border-[#244663] bg-[#061426]/60 p-3.5">
                            <div className="flex items-center justify-between gap-3">
                                <div className="flex-1 space-y-2">
                                    <SkeletonBlock className="h-4 w-40" />
                                    <SkeletonBlock className="h-3 w-32" />
                                </div>
                                <SkeletonBlock className="h-6 w-8" />
                            </div>
                        </div>

                        <SkeletonBlock className="h-11 w-full rounded-xl" />
                    </div>
                </PanelSkeleton>
            </div>

            {/* Demo Notice */}
            <div className="flex items-center gap-3 rounded-xl border border-amber-400/20 bg-amber-400/[0.06] px-4 py-3.5">
                <SkeletonBlock className="h-4 w-4 shrink-0 rounded-full" />
                <SkeletonBlock className="h-3 w-full max-w-lg" />
            </div>

        </div>
    );
};

export default MyDashboardSkeleton;
