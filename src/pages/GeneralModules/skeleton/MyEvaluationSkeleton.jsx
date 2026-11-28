
const MyEvaluationSkeleton = () => {
    const shimmer = "animate-pulse bg-[#12304A]";
    const glassCard =
        "rounded-2xl border border-[#244663] bg-gradient-to-br from-[#0b2038] to-[#071629]";

    const detailItems = Array.from({ length: 7 });
    const feedbackFields = Array.from({ length: 5 });

    const FeedbackSkeleton = ({ title }) => (
        <div className={`${glassCard} p-4 sm:p-5`}>
            {/* Section Header */}
            <div className="mb-5 flex items-center gap-3 border-b border-[#244663] pb-4">
                <div className={`${shimmer} h-10 w-10 shrink-0 rounded-xl`} />
                <div className="flex-1 space-y-2">
                    <div className={`${shimmer} h-5 w-64 max-w-full rounded`} />
                    <div className={`${shimmer} h-3 w-80 max-w-full rounded`} />
                </div>
            </div>

            {/* Feedback Textareas */}
            <div className="space-y-5">
                {feedbackFields.map((_, index) => (
                    <div key={index}>
                        <div className={`${shimmer} mb-2 h-3 w-48 rounded`} />
                        <div className={`${shimmer} h-20 w-full rounded-xl border border-[#244663]`} />
                    </div>
                ))}
            </div>
        </div>
    );

    return (
        <div className="min-h-full space-y-7 text-slate-100">

            {/* <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="space-y-3">
                    <div className="flex items-center gap-2">
                        <div className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                        <div className={`${shimmer} h-3 w-28 rounded-full`} />
                    </div>

                    <div className={`${shimmer} h-8 w-52 rounded-lg`} />
                    <div className={`${shimmer} h-4 w-80 max-w-full rounded`} />
                </div>

                <div className="flex w-fit items-center gap-3 rounded-xl border border-[#244663] bg-[#0a1e33] px-3.5 py-3">
                    <div className={`${shimmer} h-4 w-4 rounded`} />
                    <div className={`${shimmer} h-4 w-36 rounded`} />
                </div>
            </div>

            <div className={`${glassCard} p-4 sm:p-5`}>
                <div className="mb-5 space-y-2">
                    <div className={`${shimmer} h-5 w-36 rounded`} />
                    <div className={`${shimmer} h-3 w-80 max-w-full rounded`} />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                        <div className={`${shimmer} mb-2 h-3 w-28 rounded`} />
                        <div className={`${shimmer} h-11 w-full rounded-xl border border-[#244663]`} />
                    </div>

                    <div>
                        <div className={`${shimmer} mb-2 h-3 w-32 rounded`} />
                        <div className={`${shimmer} h-11 w-full rounded-xl border border-[#244663]`} />
                    </div>
                </div>
            </div> */}

            {/* Performance Evaluation Section */}
            <div className={`${glassCard} p-4 sm:p-5`}>

                {/* Section Header */}
                <div className="mb-5 flex items-center gap-3 border-b border-[#244663] pb-4">
                    <div className={`${shimmer} h-10 w-10 shrink-0 rounded-xl`} />
                    <div className="flex-1 space-y-2">
                        <div className={`${shimmer} h-5 w-60 max-w-full rounded`} />
                        <div className={`${shimmer} h-3 w-80 max-w-full rounded`} />
                    </div>
                </div>

                {/* Employee Details */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {detailItems.map((_, index) => (
                        <div
                            key={index}
                            className="flex min-w-0 items-start gap-3 rounded-xl border border-[#244663]/70 bg-[#061426]/50 p-3.5"
                        >
                            <div className={`${shimmer} h-9 w-9 shrink-0 rounded-lg`} />

                            <div className="min-w-0 flex-1 space-y-2">
                                <div className={`${shimmer} h-3 w-28 max-w-full rounded`} />
                                <div className={`${shimmer} h-4 w-36 max-w-full rounded`} />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Confidentiality Notice */}
                <div className="mt-5 rounded-xl border border-emerald-400/20 bg-emerald-400/[0.06] p-4">
                    <div className="flex items-start gap-3">
                        <div className={`${shimmer} h-10 w-10 shrink-0 rounded-xl`} />

                        <div className="min-w-0 flex-1 space-y-3">
                            <div className={`${shimmer} h-4 w-64 max-w-full rounded`} />

                            <div className="space-y-2">
                                <div className={`${shimmer} h-3 w-full rounded`} />
                                <div className={`${shimmer} h-3 w-[90%] rounded`} />
                                <div className={`${shimmer} h-3 w-[75%] rounded`} />
                            </div>

                            <div className="space-y-2">
                                <div className={`${shimmer} h-3 w-full rounded`} />
                                <div className={`${shimmer} h-3 w-[85%] rounded`} />
                            </div>

                            <div className="flex items-center gap-2 border-t border-emerald-400/15 pt-3">
                                <div className={`${shimmer} h-4 w-4 shrink-0 rounded`} />
                                <div className={`${shimmer} h-3 w-64 max-w-full rounded`} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Manager Evaluation */}
            <FeedbackSkeleton title="Employee Evaluation of Line Manager" />

            {/* Employee Self Evaluation */}
            <FeedbackSkeleton title="Employee Self-Evaluation" />

            {/* Submit Button */}
            <div className="flex justify-center">
                <div className={`${shimmer} h-11 w-44 rounded-xl`} />
            </div>
        </div>
    );
};

export default MyEvaluationSkeleton;
