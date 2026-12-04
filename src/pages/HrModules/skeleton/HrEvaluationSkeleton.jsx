
import {
    CalendarDays,
    ClipboardCheck,
    Clock3,
    ShieldCheck,
    Award,
    Building2,
    MapPin,
    Star,
    UserRound,
    FileText,
    MessageSquareText,
    Percent,
    Users,
} from "lucide-react";

const Skeleton = ({ className = "" }) => (
    <div
        className={`animate-pulse rounded-lg bg-[#12304A] ${className}`}
    />
);

const SkeletonStat = () => (
    <div className="rounded-2xl border border-blue-400/15 bg-gradient-to-br from-[#0b2540] via-[#0a1d32] to-[#071629] p-5 shadow-lg shadow-black/10">
        <div className="flex items-start justify-between">
            <div className="space-y-3">
                <Skeleton className="h-3 w-32" />
                <Skeleton className="h-8 w-16" />
                <Skeleton className="h-3 w-40" />
            </div>
            <Skeleton className="h-11 w-11 rounded-xl" />
        </div>
    </div>
);

const FilterSkeleton = () => (
    <div className="grid grid-cols-1 gap-4 pb-5 sm:grid-cols-2">
        {[Building2, MapPin].map((Icon, index) => (
            <div key={index}>
                <div className="mb-2 flex items-center gap-2">
                    <Skeleton className="h-3 w-16" />
                </div>
                <Skeleton className="h-[50px] w-full rounded-2xl" />
            </div>
        ))}
    </div>
);

const EvaluationRowSkeleton = () => (
    <div className="flex w-full flex-col gap-3 rounded-xl border border-[#244663] bg-[#061426]/55 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-3">
            <Skeleton className="h-11 w-11 shrink-0 rounded-xl" />

            <div className="min-w-0 flex-1 space-y-2">
                <Skeleton className="h-4 w-40 max-w-full" />
                <Skeleton className="h-3 w-52 max-w-full" />
                <Skeleton className="h-3 w-64 max-w-full" />
            </div>
        </div>

        <div className="flex flex-wrap items-center gap-5 sm:justify-end">
            <div className="flex flex-col items-center gap-2">
                <Skeleton className="h-3 w-24" />
                <Skeleton className="h-4 w-14" />
            </div>

            <Skeleton className="h-9 w-24 rounded-xl" />
        </div>
    </div>
);

const DetailSkeleton = ({ width = "w-32" }) => (
    <div className="rounded-xl border border-[#244663] bg-[#061426]/60 p-4">
        <Skeleton className="mb-3 h-3 w-24" />
        <Skeleton className={`h-4 max-w-full ${width}`} />
    </div>
);

const SectionSkeleton = ({ rows = 3, titleWidth = "w-48" }) => (
    <div className="overflow-hidden rounded-2xl border border-sky-400/15 bg-gradient-to-br from-[#0b2540] via-[#0a1d32] to-[#071629] p-5 shadow-xl shadow-black/10 sm:p-6">
        <div className="mb-5 flex items-center gap-3 border-b border-blue-400/10 pb-4">
            <Skeleton className="h-10 w-10 rounded-xl" />
            <div className="space-y-2">
                <Skeleton className={`h-4 ${titleWidth}`} />
                <Skeleton className="h-3 w-64 max-w-full" />
            </div>
        </div>

        <div className="space-y-3">
            {Array.from({ length: rows }).map((_, index) => (
                <div
                    key={index}
                    className="rounded-xl border border-[#244663] bg-[#061426]/60 p-4"
                >
                    <Skeleton className="mb-3 h-3 w-32" />
                    <Skeleton className="h-4 w-full max-w-[85%]" />
                    {index % 2 === 0 && (
                        <Skeleton className="mt-2 h-3 w-2/3" />
                    )}
                </div>
            ))}
        </div>
    </div>
);

const ListSkeleton = () => (
    <div className="space-y-6">
        {/* Page Header */}
        {/* <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="space-y-3">
                <Skeleton className="h-3 w-32" />
                <Skeleton className="h-8 w-72 max-w-full" />
                <Skeleton className="h-4 w-96 max-w-full" />
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-[#244663] bg-[#0a1e33] px-3.5 py-3">
                <CalendarDays size={16} className="text-[#3B9EFF]" />
                <Skeleton className="h-3 w-40" />
            </div>
        </div> */}

        {/* Statistics */}
        {/* <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
                <SkeletonStat key={index} />
            ))}
        </div> */}

        {/* Evaluation List */}
        <div className="overflow-hidden rounded-2xl border border-sky-400/15 bg-gradient-to-br from-[#0b2540] via-[#0a1d32] to-[#071629] p-5 shadow-xl shadow-black/10 sm:p-6">
            <div className="mb-5 flex items-center gap-3 border-b border-blue-400/10 pb-4">
                <Skeleton className="h-10 w-10 rounded-xl" />
                <div className="space-y-2">
                    <Skeleton className="h-4 w-48" />
                    <Skeleton className="h-3 w-80 max-w-full" />
                </div>
            </div>

            {/* <FilterSkeleton /> */}

            <div className="space-y-3">
                {Array.from({ length: 6 }).map((_, index) => (
                    <EvaluationRowSkeleton key={index} />
                ))}
            </div>
        </div>
    </div>
);

const ReviewSkeleton = () => (
    <div className="space-y-5">
        {/* Back Button and Status */}
        <div className="flex flex-wrap items-center justify-between gap-3">
            <Skeleton className="h-10 w-44 rounded-xl" />
            <Skeleton className="h-9 w-24 rounded-xl" />
        </div>

        {/* Evaluation Overview */}
        <div className="overflow-hidden rounded-2xl border border-sky-400/15 bg-gradient-to-br from-[#0b2540] via-[#0a1d32] to-[#071629] p-5 shadow-xl shadow-black/10 sm:p-6">
            <div className="mb-5 flex items-center gap-3 border-b border-blue-400/10 pb-4">
                <Skeleton className="h-10 w-10 rounded-xl" />
                <div className="space-y-2">
                    <Skeleton className="h-4 w-44" />
                    <Skeleton className="h-3 w-72 max-w-full" />
                </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 6 }).map((_, index) => (
                    <DetailSkeleton key={index} />
                ))}
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {Array.from({ length: 3 }).map((_, index) => (
                    <DetailSkeleton key={index} />
                ))}
            </div>
        </div>

        {/* Performance Ratings */}
        <div className="overflow-hidden rounded-2xl border border-sky-400/15 bg-gradient-to-br from-[#0b2540] via-[#0a1d32] to-[#071629] p-5 shadow-xl shadow-black/10 sm:p-6">
            <div className="mb-5 flex items-center gap-3 border-b border-blue-400/10 pb-4">
                <Skeleton className="h-10 w-10 rounded-xl" />
                <div className="space-y-2">
                    <Skeleton className="h-4 w-44" />
                    <Skeleton className="h-3 w-72 max-w-full" />
                </div>
            </div>

            <div className="space-y-3">
                {Array.from({ length: 6 }).map((_, index) => (
                    <div
                        key={index}
                        className="rounded-xl border border-[#244663] bg-[#061426]/60 p-4"
                    >
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                            <div className="flex-1 space-y-3">
                                <Skeleton className="h-4 w-52 max-w-full" />
                                <Skeleton className="h-3 w-full max-w-[85%]" />
                            </div>

                            <div className="flex shrink-0 items-center gap-2">
                                <Skeleton className="h-4 w-24" />
                                <Skeleton className="h-4 w-10" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-4 rounded-xl border border-[#244663] bg-[#061426]/60 p-4">
                <Skeleton className="h-3 w-36" />
                <Skeleton className="mt-3 h-8 w-28" />
            </div>
        </div>

        {/* Manager Evaluation */}
        <SectionSkeleton rows={3} titleWidth="w-48" />

        {/* Employee Self Evaluation */}
        <div className="overflow-hidden rounded-2xl border border-sky-400/15 bg-gradient-to-br from-[#0b2540] via-[#0a1d32] to-[#071629] p-5 shadow-xl shadow-black/10 sm:p-6">
            <div className="mb-5 flex items-center gap-3 border-b border-blue-400/10 pb-4">
                <Skeleton className="h-10 w-10 rounded-xl" />
                <div className="space-y-2">
                    <Skeleton className="h-4 w-48" />
                    <Skeleton className="h-3 w-72 max-w-full" />
                </div>
            </div>

            <Skeleton className="mb-4 h-12 w-full rounded-xl" />

            <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                {Array.from({ length: 10 }).map((_, index) => (
                    <div
                        key={index}
                        className="rounded-xl border border-[#244663] bg-[#061426]/60 p-4"
                    >
                        <Skeleton className="h-3 w-40 max-w-full" />
                        <Skeleton className="mt-4 h-4 w-full" />
                        <Skeleton className="mt-2 h-3 w-3/4" />
                    </div>
                ))}
            </div>
        </div>

        {/* Salary Increment */}
        <SectionSkeleton rows={2} titleWidth="w-56" />

        {/* Approval Decision */}
        <div className="overflow-hidden rounded-2xl border border-sky-400/15 bg-gradient-to-br from-[#0b2540] via-[#0a1d32] to-[#071629] p-5 shadow-xl shadow-black/10 sm:p-6">
            <div className="mb-5 flex items-center gap-3 border-b border-blue-400/10 pb-4">
                <Skeleton className="h-10 w-10 rounded-xl" />
                <div className="space-y-2">
                    <Skeleton className="h-4 w-40" />
                    <Skeleton className="h-3 w-80 max-w-full" />
                </div>
            </div>

            <div className="rounded-xl border border-[#244663] bg-[#061426]/60 p-4">
                <Skeleton className="mb-3 h-3 w-52" />
                <Skeleton className="h-11 w-full rounded-xl" />
                <Skeleton className="mt-3 h-3 w-4/5" />
            </div>

            <Skeleton className="mb-3 mt-5 h-3 w-48" />
            <Skeleton className="h-28 w-full rounded-xl" />

            <div className="mt-4 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <Skeleton className="h-11 w-full rounded-xl sm:w-36" />
                <Skeleton className="h-11 w-full rounded-xl sm:w-40" />
            </div>
        </div>
    </div>
);

export default function HrEvaluationSkeleton({ view = "list" }) {
    return (
        <div className="min-h-full space-y-6 text-slate-100">
            {view === "review" ? <ReviewSkeleton /> : <ListSkeleton />}
        </div>
    );
}
