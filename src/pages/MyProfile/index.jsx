import { useEffect, useState } from "react";
import {
    ArrowLeft, CalendarDays, FileText, Pencil,
    UserRound, Wallet, Award, Mail,
    ClipboardList, CalendarCheck, HeartPulse,
    BadgeCheck,
    BriefcaseBusiness,
    MailBadge,
    MailIcon
} from "lucide-react";
import JobDescription from "../Employee/Components/JobDescription";
import SalaryHistory from "../Employee/Components/SalaryHistory";
import Allowances from "../Employee/Components/Allowances";
import EmployeeDocuments from "../Employee/Components/EmployeeDocuments";
import EmployeeOverview from "../Employee/Components/EmployeeOverview";
import { formatDate1, getAvatarData } from "../../utils/helper";
import apis from "../../apis";
import { useMutation } from "@tanstack/react-query";
import StatusPill from "../../components/StatusPill";
import { useSelector } from "react-redux";
import MyProfileSkeleton from "./MyProfileSkeleton";

const tabs = [
    { label: "Overview", icon: UserRound },
    { label: "Job Description", icon: ClipboardList },
    { label: "Salary History", icon: Wallet },
    { label: "Allowances", icon: HeartPulse },
    { label: "Documents", icon: FileText },
];

const glassCard =
    "rounded-2xl border border-[#244663] bg-gradient-to-r from-[#0b2540] via-[#0a1d32] to-[#071629]";


const MyProfile = ({ employee = {}, onBack = () => window.history.back() }) => {
    const { user } = useSelector((state) => state.auth);
    const id = user.employeeId._id;
    const [activeTab, setActiveTab] = useState("Overview");
    const [profileData, setProfileData] = useState();

    const { mutate: fetchEmployee, isPending: isFetchingEmployee } = useMutation({
        mutationFn: (payload) => apis.fetchSingleEmployee(id, payload),
        onError: (error) => {
            console.error("fetch single employee error", error)
        },
        onSuccess: ({ data }) => {
            setProfileData(data?.data)
        },
    });

    const today = new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
    });

    useEffect(() => {
        if (activeTab == "Overview") {
            const payload = {
                fields: [
                    "name",
                    "designation",
                    "empPrefix",
                    "joiningDate",
                    "department",
                    "fatherName",
                    "gender",
                    "cnic",
                    "email",
                    "phone",
                    "salary",
                    "temporaryAddress",
                    "permanentAddress",
                    "workingStatus",
                    "profilePhotoUrl",
                    "status"
                ],
                populate: {
                    role: ["name"],
                    company: ["name", "logo"],
                    station: ["name", "address"],
                    department: ["name"],
                    manager: ["name", "email", "designation"]
                }
            }
            fetchEmployee(payload)
        }

    }, [activeTab])

    const renderOverview = () => (
        <EmployeeOverview profileData={profileData} />
    );

    const renderJds = () => (
        <JobDescription
            employee={employee}
            section="jobDescription"
            employeeId={id}
        />
    );

    const renderSalaryHistory = () => (
        <SalaryHistory
            employee={employee}
            onSave={() => { }}
            employeeId={id}
        />
    );

    const renderAllowances = () => (
        <Allowances
            // employee={employee}
            // onSave={() => { }}
            employeeId={id}
        />
    );

    const renderDocuments = () => (
        <EmployeeDocuments
            employee={employee}
            onSave={(updatedEmployee) => { }}
            employeeId={id}
        />
    );

    const renderTabContent = () => {
        switch (activeTab) {
            case "Overview": return renderOverview();
            case "Job Description": return renderJds();
            case "Salary History": return renderSalaryHistory();
            case "Allowances": return renderAllowances();
            case "Documents": return renderDocuments();
            default: return null;
        }
    };

    if (isFetchingEmployee && !profileData) {
        return <MyProfileSkeleton />;
    }

    return (
        <>
            <div className="space-y-8 text-slate-100 overflow-hidden">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center" data-aos="fade-down" data-aos-offset="40" data-aos-delay="50" data-aos-duration="700">
                    <div>
                        <div className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-sky-400">
                            <span className="h-1.5 w-1.5 rounded-full bg-sky-400 shadow-[0_0_10px_#3b9eff]" />
                            Employee Portal
                        </div>
                        <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">My Profile</h1>
                        <p className="mt-1.5 text-sm text-slate-400">View your personal information, employment details, compensation, and work-related records.</p>
                    </div>
                    <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-[#244663] bg-[#0a1e33] px-3.5 py-2.5 text-sm text-slate-300">
                        <CalendarDays size={16} className="text-sky-400" />
                        {today}
                    </div>
                </div>

                <div className={`${glassCard} relative p-4 sm:p-6`}>
                    <div className="pointer-events-none absolute -right-12 -top-20 h-56 w-56 rounded-full bg-[#155575]/20 blur-3xl" />
                    <div className="relative flex flex-col justify-between gap-5 md:flex-row md:items-center">
                        <div className="flex min-w-0 items-center gap-4">
                            {
                                profileData?.profilePhotoUrl && profileData?.profilePhotoUrl.url != "" ?
                                    <img src={profileData?.profilePhotoUrl?.url} className="rounded-xl h-24 w-24" />
                                    : <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-xl font-bold text-white shadow-lg shadow-black/20 sm:h-[76px] sm:w-[76px]" style={{ background: getAvatarData(profileData?.name || "").color }}>
                                        {getAvatarData(profileData?.name || "").initials}
                                    </div>
                            }
                            <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-2">
                                    <h1 className="capitalize text-xl font-bold tracking-tight text-white sm:text-2xl">
                                        {profileData?.name}
                                    </h1>
                                    <StatusPill status={profileData?.status} />
                                </div>
                                <div className="mt-1 text-sm text-[#A9C2D9] capitalize flex items-center">
                                    <p className="font-bold text-white">{profileData?.designation || "Designation not assigned"}</p>
                                    <p className="px-2 text-white/30 font-extrabold">·</p>
                                    <p className="font-bold text-white">{profileData?.department?.name || "Department not assigned"}</p>
                                </div>
                                {/* <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#7A9BB8]">
                                    <span className="inline-flex items-center gap-1.5"><BadgeCheck size={13} />{profileData?.empPrefix || "No employee ID"}</span>
                                    <span className="inline-flex items-center gap-1.5"><CalendarDays size={13} />Joined {formatDate1(profileData?.joiningDate)}</span>
                                    {profileData?.email && <span className="inline-flex items-center gap-1.5"><Mail size={13} />{profileData?.email}</span>}
                                </div> */}
                                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-400">
                                    <span className="inline-flex items-center gap-1.5"><UserRound size={14} className="text-sky-400" /> ID: {profileData?.empPrefix}</span>
                                    <span className="inline-flex items-center gap-1.5 capitalize"><BriefcaseBusiness size={14} className="text-sky-400" /> Manager: {profileData?.manager?._id ? profileData?.manager?.name : "No Assigned"}</span>
                                    <span className="inline-flex items-center gap-1.5"><CalendarDays size={14} className="text-sky-400" /> Joined: {formatDate1(profileData?.joiningDate)}</span>
                                    <span className="inline-flex items-center gap-1.5"><MailIcon size={14} className="text-sky-400" /> Email: {profileData?.email}</span>
                                </div>
                            </div>
                        </div>
                        <div className="max-[450px]:hidden flex shrink-0 flex-wrap gap-2">
                            <button type="button" onClick={onBack} className="cursor-pointer inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-[#C5D9EA] transition hover:bg-white/[0.08]">
                                <ArrowLeft size={15} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Tabs */}
                <nav className={`${glassCard} overflow-x-auto p-1.5 custom-sidebar-scroll`}>
                    <div className="flex min-w-max gap-1">
                        {tabs.map(({ label, icon: Icon }) => {
                            const active = activeTab === label;
                            return (
                                <button
                                    key={label}
                                    type="button"
                                    onClick={() => setActiveTab(label)}
                                    className={`cursor-pointer inline-flex items-center gap-2 rounded-xl px-3.5 py-3 text-xs font-medium transition sm:px-4 sm:text-sm ${active
                                        ? "border border-[#3B9EFF]/25 bg-gradient-to-r from-[#155575]/80 to-[#0E3D56]/80 text-white shadow-lg shadow-black/10"
                                        : "border border-transparent text-[#8EABC4] hover:bg-white/[0.045] hover:text-[#D7E9F7]"
                                        }`}
                                >
                                    <Icon size={15} />{label}
                                </button>
                            );
                        })}
                    </div>
                </nav>

                {/* Active tab content */}
                <div className="min-w-0 overflow-hidden p-1">{renderTabContent()}</div>
            </div>
        </>

    );
}

export default MyProfile