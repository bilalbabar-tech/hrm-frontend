import { CalendarCheck, CalendarDays, Clock3, Users } from 'lucide-react'
import SectionCardHeader from '../../../components/SectionCardHeader';
import DetailItem from '../../../components/DetailItem';
import StatCard from '../../../components/StatCard';

const attendance = { workingDays: 22, present: 20, absent: 1, late: 3, halfDays: 1 };

const mutedText = "text-[#7A9BB8]";
const primaryText = "text-[#F0F7FF]";

// function DetailItem({ label, value, icon: Icon }) {
//     return (
//         <div className="min-w-0 rounded-xl border border-white/[0.06] bg-white/[0.025] p-3.5">
//             <div className="mb-2 flex items-center gap-2">
//                 {Icon && <Icon size={14} className="text-[#5DAEDB]" />}
//                 <p className={`text-[11px] font-medium uppercase tracking-[0.08em] ${mutedText}`}>{label}</p>
//             </div>
//             <p className={`break-words text-sm font-medium ${primaryText}`}>{value || "—"}</p>
//         </div>
//     );
// }

// function StatCard({ label, value, description, icon: Icon, accent = "blue" }) {
//     const accents = {
//         blue: "from-[#155575]/35 to-[#0B1D32]/20 text-[#78C9F4]",
//         teal: "from-[#0E5B5A]/35 to-[#0B1D32]/20 text-[#70D8C8]",
//         purple: "from-[#51417B]/35 to-[#0B1D32]/20 text-[#BBA7FF]",
//         orange: "from-[#80502D]/35 to-[#0B1D32]/20 text-[#FFC18A]",
//     };
//     return (
//         <div className={`rounded-2xl border border-white/[0.08] bg-gradient-to-br ${accents[accent]} p-4 backdrop-blur-xl`}>
//             <div className="flex items-start justify-between gap-3">
//                 <p className="text-xs font-medium text-[#A9C2D9]">{label}</p>
//                 {Icon && <Icon size={17} className="shrink-0 opacity-90" />}
//             </div>
//             <h3 className={`mt-3 break-words text-xl font-bold sm:text-2xl ${primaryText}`}>{value}</h3>
//             {description && <p className={`mt-1 text-[11px] ${mutedText}`}>{description}</p>}
//         </div>
//     );
// }
const attendanceRate = attendance.workingDays
    ? Math.round((Number(attendance.present || 0) / Number(attendance.workingDays)) * 100)
    : 0;

const Attendance = () => {
    return (
        <div className="space-y-5">
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
                <StatCard label="Working Days" value={attendance.workingDays ?? 0} icon={CalendarDays} />
                <StatCard label="Present" value={attendance.present ?? 0} icon={CalendarCheck} accent="teal" />
                <StatCard label="Absent" value={attendance.absent ?? 0} icon={Users} accent="orange" />
                <StatCard label="Late Arrivals" value={attendance.late ?? 0} icon={Clock3} accent="purple" />
                <StatCard label="Half Days" value={attendance.halfDays ?? 0} icon={Clock3} />
            </div>
            <SectionCardHeader
                title="Attendance Overview"
                subtitle="Attendance summary available in the supplied employee data."
                icon={CalendarCheck}
                section="attendance"
                sectionData={attendance}
                hidden={true}
            >
                <div className="grid gap-5 md:grid-cols-[1fr_1.3fr]">
                    <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-4">
                        <div className="flex items-center justify-between gap-2">
                            <p className={`text-sm font-medium ${primaryText}`}>Attendance rate</p>
                            <p className="text-lg font-bold text-[#7DD8C6]">{attendanceRate}%</p>
                        </div>
                        <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
                            <div className="h-full rounded-full bg-gradient-to-r from-[#155575] to-[#55C5B3]" style={{ width: `${Math.min(attendanceRate, 100)}%` }} />
                        </div>
                        <p className={`mt-3 text-xs leading-5 ${mutedText}`}>Calculated as present days divided by working days.</p>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        <DetailItem label="Present days" value={attendance.present ?? 0} />
                        <DetailItem label="Absent days" value={attendance.absent ?? 0} />
                        <DetailItem label="Late arrivals" value={attendance.late ?? 0} />
                        <DetailItem label="Half days" value={attendance.halfDays ?? 0} />
                    </div>
                </div>
                <div className="mt-4 rounded-xl border border-amber-200/10 bg-amber-300/[0.04] p-3.5 text-xs leading-5 text-[#B8CCDE]">
                    Detailed daily attendance, leave balances and leave applications are not present in the current sample data. They can be displayed here once those records are supplied by your attendance/leave API.
                </div>
            </SectionCardHeader>
        </div>
    )
}

export default Attendance