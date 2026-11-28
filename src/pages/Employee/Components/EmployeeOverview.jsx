import SectionCardHeader from '../../../components/SectionCardHeader'
import { Award, BadgeCheck, BadgeDollarSign, BriefcaseBusiness, Building2, CalendarDays, ClipboardList, HandCoins, HeartPulse, Mail, MapPin, Phone, ShieldCheck, UserRound, Users, Wallet } from 'lucide-react'
import DetailItem from '../../../components/DetailItem';
import StatusPill from '../../../components/StatusPill';
import { formatDate1 } from '../../../utils/helper';
import MiniStat from '../../../components/MiniStat';

const mutedText = "text-[#7A9BB8]";

const EmployeeOverview = ({ profileData }) => {
    console.log("this is profileData", profileData)
    const formatCurrency = (amount = 0) =>
    `PKR ${Number(amount || 0).toLocaleString("en-PK")}`;

        const activeAmount = profileData?.allowances?.reduce((sum, item) =>
        String(item.status).toLowerCase() === "active" ? sum + Number(item.amount || 0) : sum, 0);

    const activeAllowances = (profileData?.allowances || []).filter(
        (item) => String(item.status).toLowerCase() === "active"
    );
    const totalAllowances = activeAllowances.reduce(
        (total, item) => total + Number(item.amount || 0), 0
    );
    const totalPackage = Number(profileData?.salary || 0) + totalAllowances;
    return (
        <div className="space-y-5">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                <MiniStat 
                    title="Current Basic Salary" 
                    value={formatCurrency(profileData?.salary)} 
                    subtitle={`Monthly basic salary`} 
                    icon={Wallet} 
                    tone="border-emerald-400/20 bg-emerald-400/10 text-emerald-300" 
                />
                <MiniStat 
                    title="Monthly Allowances" 
                    value={formatCurrency(activeAmount)} 
                    subtitle={`${activeAllowances.length} active allowance(s)`} 
                    icon={HandCoins} 
                    tone="border-sky-400/20 bg-sky-400/10 text-sky-300"
                />
                <MiniStat 
                    title="Total Monthly Package" 
                    value={formatCurrency(totalPackage)} 
                    subtitle={`Basic salary + active allowances`} 
                    icon={BadgeDollarSign} 
                    tone="border-violet-400/20 bg-violet-400/10 text-violet-300"
                />
                {/* <MiniStat title="Promotions" value={2} subtitle={`Recorded career changes`} icon={Award} tone="border-emerald-400/20 bg-emerald-400/10 text-emerald-300" /> */}
            </div>

            <SectionCardHeader
                title="Personal Information"
                subtitle="Employee identity and contact information."
                icon={UserRound}
                section="personalInformation"
                hidden={true}
            >
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    <DetailItem label="Full Name" value={profileData?.name} icon={UserRound} />
                    <DetailItem label="Father Name" value={profileData?.fatherName} icon={UserRound} />
                    <DetailItem label="Gender" value={profileData?.gender} icon={Users} />
                    <DetailItem label="CNIC" value={profileData?.cnic} icon={ShieldCheck} />
                    <DetailItem label="Email Address" value={profileData?.email} icon={Mail} check={true}/>
                    <DetailItem label="Phone Number" value={profileData?.phone} icon={Phone} />
                    <DetailItem label="Temporary Address" value={profileData?.temporaryAddress} icon={MapPin} />
                    <DetailItem label="Permanent Address" value={profileData?.permanentAddress} icon={MapPin} />
                </div>
            </SectionCardHeader>

            <SectionCardHeader
                title="Employment Information"
                subtitle="Current employment placement, reporting line and service information."
                icon={BriefcaseBusiness}
                section="employmentInformation"
                hidden={true}
            >
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    <DetailItem label="Employee ID" value={profileData?.empPrefix} icon={BadgeCheck} />
                    <DetailItem label="Department" value={profileData?.department?.name} icon={Building2} />
                    <DetailItem label="Designation" value={profileData?.designation} icon={BriefcaseBusiness} />
                    <DetailItem label="Joining Date" value={formatDate1(profileData?.joiningDate)} icon={CalendarDays} />
                    <DetailItem label="Employment Type" value={profileData?.workingStatus} icon={ClipboardList} />
                    <DetailItem label="Reporting Manager" value={profileData?.manager?.name} icon={Users} />
                    <div className="rounded-xl border border-white/[0.06] bg-white/[0.025] p-3.5">
                        <p className={`mb-2 text-[11px] font-medium uppercase tracking-[0.08em] ${mutedText}`}>Employment Status</p>
                        <StatusPill status={profileData?.status} />
                    </div>
                </div>
            </SectionCardHeader>
        </div>
    )
}

export default EmployeeOverview