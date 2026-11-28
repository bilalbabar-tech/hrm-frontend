const mutedText = "text-[#7A9BB8]";
const primaryText = "text-[#F0F7FF]";

const StatCard = ({ label, value, description, icon: Icon, accent = "blue" }) => {
    const accents = {
        blue: "from-[#155575]/35 to-[#0B1D32]/20 text-[#78C9F4]",
        teal: "from-[#0E5B5A]/35 to-[#0B1D32]/20 text-[#70D8C8]",
        purple: "from-[#51417B]/35 to-[#0B1D32]/20 text-[#BBA7FF]",
        orange: "from-[#80502D]/35 to-[#0B1D32]/20 text-[#FFC18A]",
    };
    return (
        <div className={`rounded-2xl border border-white/[0.08] bg-gradient-to-br ${accents[accent]} p-4 backdrop-blur-xl`}>
            <div className="flex items-start justify-between gap-3">
                <p className="text-xs font-medium text-[#A9C2D9]">{label}</p>
                {Icon && <Icon size={17} className="shrink-0 opacity-90" />}
            </div>
            <h3 className={`mt-3 break-words text-xl font-bold sm:text-2xl ${primaryText}`}>{value}</h3>
            {description && <p className={`mt-1 text-[11px] ${mutedText}`}>{description}</p>}
        </div>
    );
}

export default StatCard