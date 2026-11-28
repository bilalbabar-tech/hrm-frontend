
import {
    CalendarDays,
    Users,
    ClipboardCheck,
    Clock3,
} from "lucide-react";

const Skeleton = ({ className = "" }) => (
    <div className={`animate-pulse rounded-lg bg-[#12304A] ${className}`} />
);

const SkeletonStat = () => (
    <div className="rounded-2xl border border-blue-400/15 bg-gradient-to-br from-[#0b2540] via-[#0a1d32] to-[#071629] p-5 shadow-lg shadow-black/10">
        <div className="flex items-start justify-between">
            <div className="space-y-3">
                <Skeleton className="h-3 w-28" />
                <Skeleton className="h-8 w-16" />
                <Skeleton className="h-3 w-36" />
            </div>
            <Skeleton className="h-11 w-11 rounded-xl" />
        </div>
    </div>
);

const SectionSkeleton = ({
    titleWidth = "w-48",
    subtitleWidth = "w-72",
    children,
}) => (
    <div className="overflow-hidden rounded-2xl border border-sky-400/15 bg-gradient-to-br from-[#0b2540] via-[#0a1d32] to-[#071629] p-5 shadow-xl shadow-black/10 sm:p-6">
        <div className="mb-5 flex items-start gap-3 border-b border-blue-400/10 pb-4">
            <Skeleton className="h-10 w-10 shrink-0 rounded-xl" />
            <div className="min-w-0 flex-1 space-y-2">
                <Skeleton className={`h-4 max-w-full ${titleWidth}`} />
                <Skeleton className={`h-3 max-w-full ${subtitleWidth}`} />
            </div>
        </div>
        {children}
    </div>
);

const ConfidentialitySkeleton = () => (
    <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/[0.06] p-4">
        <div className="flex items-start gap-3">
            <Skeleton className="h-10 w-10 shrink-0 rounded-xl" />
            <div className="flex-1 space-y-3">
                <Skeleton className="h-4 w-48 max-w-full" />
                <Skeleton className="h-3 w-full" />
                <Skeleton className="h-3 w-[90%] max-w-full" />
                <Skeleton className="h-3 w-[75%] max-w-full" />
                <div className="border-t border-emerald-400/15 pt-3">
                    <Skeleton className="h-3 w-[85%] max-w-full" />
                </div>
            </div>
        </div>
    </div>
);

const TeamMemberSkeleton = () => (
    <div className="flex flex-col gap-3 rounded-xl border border-[#244663] bg-[#061426]/60 p-3.5 sm:flex-row sm:items-center sm:p-4">
        <div className="flex min-w-0 flex-1 items-center gap-3">
            <Skeleton className="h-11 w-11 shrink-0 rounded-xl" />
            <div className="min-w-0 flex-1 space-y-2">
                <Skeleton className="h-4 w-40 max-w-full" />
                <Skeleton className="h-3 w-52 max-w-full" />
                <Skeleton className="h-3 w-24" />
            </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 sm:justify-end">
            <Skeleton className="h-7 w-24 rounded-full" />
            <Skeleton className="h-10 w-28 rounded-xl" />
        </div>
    </div>
);

const DashboardSkeleton = () => (
    <div className="space-y-5">
        {/* Statistics */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 3 }).map((_, index) => (
                <SkeletonStat key={index} />
            ))}
        </div>

        {/* Team Members */}
        <SectionSkeleton
            titleWidth="w-52"
            subtitleWidth="w-80"
        >
            <div className="space-y-3">
                {Array.from({ length: 6 }).map((_, index) => (
                    <TeamMemberSkeleton key={index} />
                ))}

                <ConfidentialitySkeleton />
            </div>
        </SectionSkeleton>
    </div>
);

const DetailSkeleton = () => (
    <div className="rounded-xl border border-[#244663] bg-[#061426]/60 p-4">
        <Skeleton className="mb-3 h-3 w-24" />
        <Skeleton className="h-4 w-32 max-w-full" />
    </div>
);

const RatingLegendSkeleton = () => (
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-5">
        {Array.from({ length: 5 }).map((_, index) => (
            <div
                key={index}
                className="rounded-xl border border-[#244663] bg-[#061426]/55 p-3"
            >
                <div className="mb-2 flex items-center gap-2">
                    <Skeleton className="h-6 w-6 rounded-md" />
                    <Skeleton className="h-3 w-24 max-w-full" />
                </div>
                <Skeleton className="h-3 w-full" />
                <Skeleton className="mt-2 h-3 w-4/5" />
            </div>
        ))}
    </div>
);

const RatingProgressSkeleton = () => (
    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-sky-400/15 bg-sky-400/[0.06] p-3.5">
        <div className="space-y-2">
            <Skeleton className="h-4 w-40" />
            <Skeleton className="h-3 w-48" />
        </div>
        <Skeleton className="h-2 min-w-32 flex-1 rounded-full sm:max-w-56" />
        <div className="space-y-2 text-right">
            <Skeleton className="ml-auto h-3 w-24" />
            <Skeleton className="ml-auto h-6 w-16" />
        </div>
    </div>
);

const PerformanceFactorSkeleton = () => (
    <div className="rounded-xl border border-[#244663] bg-[#061426]/55 p-3.5 sm:p-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex min-w-0 items-start gap-3">
                <Skeleton className="h-7 w-7 shrink-0 rounded-lg" />
                <div className="min-w-0 flex-1 space-y-2">
                    <Skeleton className="h-4 w-52 max-w-full" />
                    <Skeleton className="h-3 w-32" />
                </div>
            </div>

            <div className="flex gap-1.5">
                {Array.from({ length: 5 }).map((_, index) => (
                    <Skeleton key={index} className="h-9 w-9 rounded-lg" />
                ))}
            </div>
        </div>

        <div className="mt-4">
            <Skeleton className="mb-2 h-3 w-36" />
            <Skeleton className="h-20 w-full rounded-xl" />
        </div>
    </div>
);

const EvaluationFormsSkeleton = () => (
    <div className="space-y-5">
        {/* Back Button */}
        <Skeleton className="h-10 w-36 rounded-xl" />

        {/* Employee Information */}
        <SectionSkeleton titleWidth="w-64" subtitleWidth="w-64">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5">
                <DetailSkeleton />
                <DetailSkeleton />
                <DetailSkeleton />

                {[1, 2].map((item) => (
                    <div key={item}>
                        <Skeleton className="mb-2 h-3 w-28" />
                        <Skeleton className="h-12 w-full rounded-xl" />
                    </div>
                ))}
            </div>
        </SectionSkeleton>

        {/* Confidentiality */}
        <SectionSkeleton titleWidth="w-64" subtitleWidth="w-80">
            <ConfidentialitySkeleton />
        </SectionSkeleton>

        {/* Rating Guidelines */}
        <SectionSkeleton titleWidth="w-40" subtitleWidth="w-72">
            <RatingLegendSkeleton />
            <RatingProgressSkeleton />
        </SectionSkeleton>

        {/* Performance Evaluation */}
        <SectionSkeleton titleWidth="w-52" subtitleWidth="w-80">
            <div className="space-y-3">
                {Array.from({ length: 10 }).map((_, index) => (
                    <PerformanceFactorSkeleton key={index} />
                ))}
            </div>
        </SectionSkeleton>

        {/* Evaluator Comments */}
        <SectionSkeleton titleWidth="w-48" subtitleWidth="w-80">
            <Skeleton className="h-28 w-full rounded-xl" />
        </SectionSkeleton>

        {/* Overall Assessment */}
        <SectionSkeleton titleWidth="w-64" subtitleWidth="w-72">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {Array.from({ length: 4 }).map((_, index) => (
                    <Skeleton key={index} className="h-16 rounded-xl" />
                ))}
            </div>

            <div className="mt-4 flex items-center justify-between rounded-xl border border-[#244663] bg-[#061426]/60 p-4">
                <div className="space-y-2">
                    <Skeleton className="h-3 w-36" />
                    <Skeleton className="h-7 w-24" />
                </div>
                <Skeleton className="h-5 w-28" />
            </div>
        </SectionSkeleton>

        {/* Salary Increment */}
        <SectionSkeleton titleWidth="w-56" subtitleWidth="w-96">
            <Skeleton className="mb-3 h-3 w-52" />

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Skeleton className="h-20 rounded-xl" />
                <Skeleton className="h-20 rounded-xl" />
            </div>
        </SectionSkeleton>

        {/* Final Notes */}
        <SectionSkeleton titleWidth="w-32" subtitleWidth="w-80">
            <Skeleton className="h-24 w-full rounded-xl" />
        </SectionSkeleton>

        {/* Sticky Actions */}
        <div className="sticky bottom-3 z-20 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#244663] bg-[#071629]/95 p-3 shadow-2xl backdrop-blur-xl">
            <Skeleton className="hidden h-3 w-64 sm:block" />

            <div className="ml-auto flex gap-2">
                <Skeleton className="h-10 w-24 rounded-xl" />
                <Skeleton className="h-10 w-40 rounded-xl" />
            </div>
        </div>
    </div>
);

export default function EvaluationFormSkeleton({ view = "dashboard" }) {
    return (
        <div className="min-h-full space-y-5 text-slate-100">
            {view === "form" ? <EvaluationFormsSkeleton /> : <DashboardSkeleton />}
        </div>
    );
}
