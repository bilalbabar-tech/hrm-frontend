const StatusPill = ({ status }) => {
    const active = String(status || "").toLowerCase() === "active";
    return (
        <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium capitalize ${active
            ? "border-emerald-300/20 bg-emerald-400/10 text-emerald-300"
            : "border-slate-300/15 bg-slate-300/[0.07] text-slate-300"
            }`}>
            <span className={`h-1.5 w-1.5 rounded-full ${active ? "bg-emerald-300" : "bg-slate-400"}`} />
            {status || "Not specified"}
        </span>
    );
}

export default StatusPill