import { Plus, Pencil } from 'lucide-react';

const glassCard =
    // "rounded-2xl border border-blue-300/10 bg-[#0B1D32]/75 shadow-[0_12px_38px_rgba(0,0,0,0.22)] backdrop-blur-xl";
    "rounded-2xl border border-[#1b3b5b] bg-[#081a2e]/90 ";

const mutedText = "text-[#7A9BB8]";
const primaryText = "text-[#F0F7FF]";

const SectionCardHeader = ({
    title,
    subtitle,
    icon: Icon,
    section,
    employee,
    sectionData,
    onCreate,
    onEdit,
    children,
    action = true,
    hidden = false,
    className = "",
}) => {
    const hasData = Boolean(sectionData);

    return (
        <section className={`${glassCard} min-w-0 p-4 sm:p-5 lg:p-6 ${className}`}>
            <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
                <div className="flex min-w-0 items-start gap-3">
                    {Icon && (
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#3B9EFF]/20 bg-[#155575]/25 text-[#75C8F5]">
                            <Icon size={19} />
                        </div>
                    )}

                    <div className="min-w-0">
                        <h2 className={`text-base font-semibold sm:text-lg ${primaryText}`}>
                            {title}
                        </h2>

                        {subtitle && (
                            <p className={`mt-1 text-xs leading-5 sm:text-sm ${mutedText}`}>
                                {subtitle}
                            </p>
                        )}
                    </div>
                </div>

                {!hidden && action && (
                    <div className="flex shrink-0 items-center gap-2">
                        {hasData && onEdit && (
                            <button
                                type="button"
                                onClick={() => onEdit(section, employee, sectionData)}
                                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-blue-400/30 bg-gradient-to-r from-[#155575] via-[#0E3D56] to-[#082A3C] px-4 py-2.5 text-sm font-semibold text-[#B9DDF5] transition hover:bg-white/10"
                                title={`Edit ${section}`}
                            >
                                <Pencil size={15} />
                                Edit
                            </button>
                        )}

                        {onCreate && (
                            <button
                                type="button"
                                onClick={() => onCreate(section, employee)}
                                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-blue-400/30 bg-gradient-to-r from-[#155575] via-[#0E3D56] to-[#082A3C] px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-sky-950/20 transition hover:brightness-110"
                                title={`Create ${section}`}
                            >
                                <Plus size={15} />
                                Create
                            </button>
                        )}
                    </div>
                )}
            </div>

            {children}
        </section>
    );
};

export default SectionCardHeader;