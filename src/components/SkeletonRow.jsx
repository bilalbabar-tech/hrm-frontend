
const SkeletonRow = ({ rows = 5 }) => {
    return (
        <>
            {Array.from({ length: rows }).map((_, index) => (
                <tr
                    key={index}
                    className="animate-pulse border-b border-blue-400/[0.08]"
                    aria-hidden="true"
                >
                    {/* Employee details */}
                    <td className="py-5 px-8">
                        <div className="flex items-center gap-4">
                            {/* Avatar */}
                            <div className="w-11 h-11 shrink-0 rounded-xl border border-white/10 bg-[#12304A]" />

                            <div className="space-y-2">
                                {/* Employee ID */}
                                <div className="h-5 w-16 rounded-full border border-[#3B9EFF]/15 bg-[#155575]/40" />

                                {/* Employee name */}
                                <div className="h-4 w-36 rounded bg-[#12304A]" />

                                {/* Email */}
                                <div className="h-3 w-48 rounded bg-[#0D2942]" />
                            </div>
                        </div>
                    </td>

                    {/* Department */}
                    <td className="py-5 px-6">
                        <div className="flex justify-center">
                            <div className="h-9 w-28 rounded-full border border-blue-400/15 bg-[#0D2942]" />
                        </div>
                    </td>

                    {/* Joining date */}
                    <td className="py-5 px-6">
                        <div className="flex justify-center">
                            <div className="h-4 w-24 rounded bg-[#12304A]" />
                        </div>
                    </td>

                    {/* Additional column */}
                    <td className="py-5 px-6">
                        <div className="flex justify-center">
                            <div className="h-4 w-24 rounded bg-[#12304A]" />
                        </div>
                    </td>

                    {/* Additional column */}
                    <td className="py-5 px-6">
                        <div className="flex justify-center">
                            <div className="h-4 w-24 rounded bg-[#12304A]" />
                        </div>
                    </td>

                    {/* Actions */}
                    <td className="py-5 px-4">
                        <div className="flex items-center justify-center gap-2">
                            <div className="w-9 h-9 rounded-xl border border-blue-400/10 bg-[#0D2942]" />
                            <div className="w-9 h-9 rounded-xl border border-blue-400/10 bg-[#0D2942]" />
                        </div>
                    </td>
                </tr>
            ))}
        </>
    );
};

export default SkeletonRow;
