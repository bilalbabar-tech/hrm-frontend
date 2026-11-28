import { formatDate1 } from "../../../utils/helper";
import {
    CalendarDays,
    BriefcaseBusiness,
    Building2,
    CreditCard,
    Mail,
    MapPin,
    Phone,
    UserRound,
    Users,
} from "lucide-react";

const hasValue = (value) =>
    value !== undefined && value !== null && value !== "";

const getDisplayValue = (value) => {
    if (!hasValue(value)) return "";
    if (typeof value === "object") return value?.name || value?._id || "";
    return value;
};

const formatDisplayDate = (value) => {
    if (!hasValue(value)) return "";
    try {
        return formatDate1(value);
    } catch {
        return value;
    }
};

const EmptyValue = () => (
    <span className="text-sm font-normal text-[#66819B]">Not available</span>
);

const DetailItem = ({ label, value, icon: Icon, className }) => {
    const displayValue = getDisplayValue(value);

    return (
        <div className="min-w-0 rounded-xl border border-blue-300/10 bg-[#081A2D]/70 px-4 py-3 transition-colors duration-200 hover:border-blue-300/20 hover:bg-[#0A2037]">
            <div className="mb-2 flex items-center gap-2">
                {Icon && <Icon size={14} className="shrink-0 text-[#56A9E8]" />}
                <p className="text-xs font-medium uppercase tracking-wider text-[#83A4C2]">
                    {label}
                </p>
            </div>
            {hasValue(displayValue) ? (
                <p className={`break-words text-sm font-semibold leading-6 text-[#F0F7FF] ${className}`}>
                    {displayValue}
                </p>
            ) : (
                <EmptyValue />
            )}
        </div>
    );
};

const Section = ({ title, description, icon: Icon, children }) => (
    <section className="overflow-hidden rounded-2xl border border-blue-300/10 bg-gradient-to-br from-[#0B2036] to-[#071629] shadow-[0_12px_35px_rgba(0,0,0,0.16)]">
        <div className="flex items-center gap-3 border-b border-blue-300/10 px-5 py-4 sm:px-6">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#3B9EFF]/20 bg-[#123653] text-[#69B9F5]">
                <Icon size={19} />
            </div>
            <div className="min-w-0">
                <h3 className="text-sm font-semibold tracking-wide text-[#EAF4FF]">
                    {title}
                </h3>
                <p className="mt-0.5 text-xs text-[#7897B3]">{description}</p>
            </div>
        </div>
        <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2 sm:p-5 lg:grid-cols-3">
            {children}
        </div>
    </section>
);

const ViewMode = ({ currentEmployee }) => {
    const employee = currentEmployee || {};
    const employeeProfile = employee.employeeProfile || {};
    const manager = employeeProfile.managerId || employee.manager;

    return (
        <div className="space-y-5 text-[#F0F7FF]">
            <div className="relative overflow-hidden rounded-2xl border border-blue-300/15 bg-gradient-to-r from-[#103653] via-[#0B2944] to-[#071629] p-5 shadow-[0_16px_40px_rgba(0,0,0,0.2)] sm:p-6">
                <div className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-[#2389D1]/10 blur-3xl" />
                <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex min-w-0 items-center gap-4">
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-blue-200/15 bg-[#0A2138] text-[#70BFFF]">
                            <UserRound size={27} />
                        </div>
                        <div className="min-w-0">
                            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#83B7DF]">
                                Employee profile
                            </p>
                            <h2 className="mt-1 break-words text-xl font-semibold text-white sm:text-2xl capitalize">
                                {[employee.name, employee.lastName].filter(Boolean).join(" ") || "Employee details"}
                            </h2>
                            <p className="mt-1 text-sm text-[#A5C2DA]">
                                {employee.designation || "Designation not available"}
                            </p>
                        </div>
                    </div>
                    {hasValue(employee.workingStatus) && (
                        <span className="inline-flex w-fit items-center rounded-full border border-[#3B9EFF]/25 bg-[#123653] px-3 py-1.5 text-xs font-semibold capitalize text-[#9BD2FF]">
                            {employee.workingStatus}
                        </span>
                    )}
                </div>
            </div>

            <Section title="Employment information" description="Company, role and employment details" icon={BriefcaseBusiness}>
                <DetailItem label="Employee ID" value={employee.empPrefix} icon={CreditCard} />
                <DetailItem label="Email" value={employee.email} icon={Mail} />
                <DetailItem label="Company" value={employee.company} icon={Building2} />
                <DetailItem label="Station" value={employee.station} icon={MapPin} />
                <DetailItem label="Department" value={employee.department} icon={Building2} />
                <DetailItem label="Designation" value={employee.designation} icon={BriefcaseBusiness} className="capitalize" />
                <DetailItem label="Manager" value={manager} icon={Users} />
                <DetailItem label="Salary" value={employee.salary} icon={CreditCard} />
                <DetailItem label="Working status" value={employee.workingStatus} icon={BriefcaseBusiness} className="capitalize" />
                <DetailItem label="Joining date" value={formatDisplayDate(employee.joiningDate)} icon={CalendarDays} />
            </Section>

            <Section title="Personal information" description="Identity and personal details" icon={UserRound}>
                <DetailItem label="Father name" value={employee.fatherName} icon={UserRound} className="capitalize" />
                <DetailItem label="Date of birth" value={formatDisplayDate(employee.dob)} icon={CalendarDays} />
                <DetailItem label="Marital status" value={employee.maritalStatus} icon={Users} className="capitalize" />
                <DetailItem label="Phone number" value={employee.phone} icon={Phone} />
                <DetailItem label="Emergency phone" value={employee.emergencyPhone || employee.emergencyContact} icon={Phone} />
            </Section>

            <Section title="CNIC information" description="National identity card details" icon={CreditCard}>
                <DetailItem label="CNIC number" value={employee.cnic} icon={CreditCard} />
                <DetailItem label="Issue date" value={formatDisplayDate(employee.cnicIssueDate)} icon={CalendarDays} />
                <DetailItem label="Expiry date" value={formatDisplayDate(employee.cnicExpiryDate)} icon={CalendarDays} />
            </Section>

            <Section title="Address information" description="Permanent and current residential address" icon={MapPin}>
                <DetailItem label="Permanent address" value={employee.permanentAddress || employee.address} icon={MapPin} className="capitalize" />
                <DetailItem label="Temporary address" value={employee.temporaryAddress} icon={MapPin} className="capitalize" />
            </Section>
        </div>
    );
};

export default ViewMode;
