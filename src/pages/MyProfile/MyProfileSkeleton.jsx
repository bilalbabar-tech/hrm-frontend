
const MyProfileSkeleton = () => {
    const shimmer = "animate-pulse bg-[#12304A]";
    const glassCard =
        "rounded-2xl border border-[#244663] bg-gradient-to-r from-[#0b2540] via-[#0a1d32] to-[#071629]";

    return (
        <div className="space-y-8 overflow-hidden text-slate-100">

            {/* Page Header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="space-y-3">
                    <div className="flex items-center gap-2">
                        <div className={`h-1.5 w-1.5 rounded-full bg-sky-400`} />
                        <div className={`${shimmer} h-3 w-28 rounded-full`} />
                    </div>

                    <div className={`${shimmer} h-8 w-48 rounded-lg`} />
                    <div className={`${shimmer} h-4 w-80 max-w-full rounded`} />
                </div>

                {/* Date */}
                <div className="flex w-fit items-center gap-3 rounded-xl border border-[#244663] bg-[#0a1e33] px-3.5 py-3">
                    <div className={`${shimmer} h-4 w-4 rounded`} />
                    <div className={`${shimmer} h-4 w-36 rounded`} />
                </div>
            </div>

            {/* Profile Header Card */}
            <div className={`${glassCard} relative overflow-hidden p-4 sm:p-6`}>
                <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">

                    <div className="flex min-w-0 items-center gap-4">

                        {/* Avatar */}
                        <div className={`${shimmer} h-16 w-16 shrink-0 rounded-2xl sm:h-[76px] sm:w-[76px]`} />

                        <div className="min-w-0 flex-1 space-y-3">

                            {/* Name + Status */}
                            <div className="flex flex-wrap items-center gap-3">
                                <div className={`${shimmer} h-6 w-44 rounded-lg`} />
                                <div className={`${shimmer} h-6 w-20 rounded-full`} />
                            </div>

                            {/* Designation + Department */}
                            <div className="flex flex-wrap items-center gap-3">
                                <div className={`${shimmer} h-4 w-28 rounded`} />
                                <div className={`${shimmer} h-4 w-32 rounded`} />
                            </div>

                            {/* Employee Information */}
                            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-3">
                                <div className="flex items-center gap-2">
                                    <div className={`${shimmer} h-4 w-4 rounded`} />
                                    <div className={`${shimmer} h-3 w-24 rounded`} />
                                </div>

                                <div className="flex items-center gap-2">
                                    <div className={`${shimmer} h-4 w-4 rounded`} />
                                    <div className={`${shimmer} h-3 w-28 rounded`} />
                                </div>

                                <div className="flex items-center gap-2">
                                    <div className={`${shimmer} h-4 w-4 rounded`} />
                                    <div className={`${shimmer} h-3 w-24 rounded`} />
                                </div>

                                <div className="flex items-center gap-2">
                                    <div className={`${shimmer} h-4 w-4 rounded`} />
                                    <div className={`${shimmer} h-3 w-36 rounded`} />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Back Button */}
                    <div className="flex shrink-0">
                        <div className={`${shimmer} h-10 w-12 rounded-xl border border-[#244663]`} />
                    </div>
                </div>
            </div>

            {/* Tabs Skeleton */}
            <div className={`${glassCard} overflow-hidden p-1.5`}>
                <div className="flex min-w-max gap-1 overflow-hidden">
                    {[140, 170, 145, 120, 120].map((width, index) => (
                        <div
                            key={index}
                            className={`${shimmer} h-11 shrink-0 rounded-xl`}
                            style={{ width }}
                        />
                    ))}
                </div>
            </div>

            {/* Overview Content Skeleton */}
            <div className="space-y-6 p-1">

                {/* Section Heading */}
                <div className="space-y-2">
                    <div className={`${shimmer} h-6 w-44 rounded-lg`} />
                    <div className={`${shimmer} h-3 w-64 max-w-full rounded`} />
                </div>

                {/* Information Cards */}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                    {/* Personal Information */}
                    <div className={`${glassCard} space-y-5 p-5 sm:p-6`}>
                        <div className="flex items-center gap-3 border-b border-[#244663] pb-4">
                            <div className={`${shimmer} h-10 w-10 rounded-xl`} />
                            <div className={`${shimmer} h-5 w-40 rounded`} />
                        </div>

                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                            {Array.from({ length: 6 }).map((_, i) => (
                                <div key={i} className="space-y-2">
                                    <div className={`${shimmer} h-3 w-24 rounded`} />
                                    <div className={`${shimmer} h-4 w-36 max-w-full rounded`} />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Employment Information */}
                    <div className={`${glassCard} space-y-5 p-5 sm:p-6`}>
                        <div className="flex items-center gap-3 border-b border-[#244663] pb-4">
                            <div className={`${shimmer} h-10 w-10 rounded-xl`} />
                            <div className={`${shimmer} h-5 w-44 rounded`} />
                        </div>

                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                            {Array.from({ length: 6 }).map((_, i) => (
                                <div key={i} className="space-y-2">
                                    <div className={`${shimmer} h-3 w-24 rounded`} />
                                    <div className={`${shimmer} h-4 w-36 max-w-full rounded`} />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Contact Information */}
                    <div className={`${glassCard} space-y-5 p-5 sm:p-6`}>
                        <div className="flex items-center gap-3 border-b border-[#244663] pb-4">
                            <div className={`${shimmer} h-10 w-10 rounded-xl`} />
                            <div className={`${shimmer} h-5 w-40 rounded`} />
                        </div>

                        <div className="space-y-5">
                            {Array.from({ length: 3 }).map((_, i) => (
                                <div key={i} className="space-y-2">
                                    <div className={`${shimmer} h-3 w-28 rounded`} />
                                    <div className={`${shimmer} h-4 w-3/4 rounded`} />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Additional Information */}
                    <div className={`${glassCard} space-y-5 p-5 sm:p-6`}>
                        <div className="flex items-center gap-3 border-b border-[#244663] pb-4">
                            <div className={`${shimmer} h-10 w-10 rounded-xl`} />
                            <div className={`${shimmer} h-5 w-44 rounded`} />
                        </div>

                        <div className="space-y-5">
                            {Array.from({ length: 3 }).map((_, i) => (
                                <div key={i} className="space-y-2">
                                    <div className={`${shimmer} h-3 w-28 rounded`} />
                                    <div className={`${shimmer} h-4 w-2/3 rounded`} />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MyProfileSkeleton;
