const primaryText = "text-[#F0F7FF]";
const mutedText = "text-[#7A9BB8]";

const DetailItem = ({ label, value, icon: Icon, check = false }) => {
    return (
        // <div className="min-w-0 rounded-xl border border-white/[0.06] bg-white/[0.025] p-3.5">
        <div className="min-w-0 rounded-xl border border-[#244663] bg-[#061426]/60 p-3.5">
            <div className="mb-2 flex items-center gap-2">
                {Icon && <Icon size={14} className="text-[#5DAEDB]" />}
                <p className={`text-[11px] font-medium uppercase tracking-[0.08em] ${mutedText}`}>{label}</p>
            </div>
            <p className={`break-words text-sm font-medium ${primaryText} ${check ? '' : 'capitalize'}`}>{value || "—"}</p>
        </div>
    );
}

export default DetailItem