import { useEffect, useMemo, useState, useRef } from "react";
import { Award, BriefcaseBusiness, CalendarDays, CheckCircle2, ChevronLeft, ClipboardCheck, Clock3, FileText, MessageSquareText, Percent, Search, ShieldCheck, Star, UserRound, Users, XCircle } from "lucide-react";
import SectionCardHeader from "../../components/SectionCardHeader";
import MiniStat from "../../components/MiniStat";
import DetailItem from "../../components/DetailItem";
import { useMutation } from "@tanstack/react-query";
import apis from "../../apis";
import { formatDate1, getAvatarData } from "../../utils/helper";
import { Formik, Form, ErrorMessage } from "formik";
import HrEvaluationSkeleton from "./skeleton/HrEvaluationSkeleton";
import { toast } from "react-toastify";

const cx = (...classes) => classes.filter(Boolean).join(" ");
const getId = (value) => value && typeof value === "object" ? value._id || value.id || "" : value || "";
const getYear = (item) => Number(item?.year || 0);
const averageRating = (ratings = []) => {
    const values = ratings.map((item) => Number(item.rating)).filter((value) => value >= 1 && value <= 5);
    return values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : 0;
};
const formatAverage = (value) => value ? Number(value).toFixed(2) : "—";
const formatDate = (value) => {
    if (!value) return "—";
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? "—" : date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
};
const quarterMonths = { 1: "January – March", 2: "April – June", 3: "July – September", 4: "October – December" };
const responseFields = [
    ["leadershipGuidance", "Leadership & Guidance"],
    ["communicationTransparency", "Communication & Transparency"],
    ["fairnessProfessionalism", "Fairness & Professionalism"],
    ["supportProblemSolving", "Support & Problem-Solving"],
    ["performanceDevelopment", "Performance Feedback & Development"],
    ["jobPerformance", "Job Performance"],
    ["kpiAchievement", "KPI Achievement"],
    ["accountabilityOwnership", "Accountability & Ownership"],
    ["teamworkProfessionalism", "Teamwork & Professionalism"],
    ["personalDevelopment", "Personal Development"],
];

const StatusBadge = ({ status }) => {
    const styles = {
        pending: "border-amber-400/20 bg-amber-400/10 text-amber-300",
        approved: "border-emerald-400/20 bg-emerald-400/10 text-emerald-300",
        rejected: "border-rose-400/20 bg-rose-400/10 text-rose-300",
    };
    return <span className={cx("inline-flex rounded-xl border px-5 py-2 text-[13px] font-semibold capitalize", styles[status] || "border-slate-400/20 bg-slate-400/10 text-slate-300")}>{status || "pending"}</span>;
};
const Button = ({ children, variant = "primary", className = "", ...props }) => {
    const styles = {
        primary: "bg-gradient-to-r from-[#155575] to-[#0E3D56] text-white shadow-lg shadow-sky-950/20 hover:brightness-110",
        ghost: "border border-[#244663] text-[#A9C8DF] hover:bg-white/[0.05]",
        danger: "border border-rose-400/20 bg-rose-400/10 text-rose-200 hover:bg-rose-400/15",
    };
    return <button {...props} className={cx("inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-40", styles[variant], className)}>{children}</button>;
};
const FieldLabel = ({ children, required = false }) => (
    <label className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#7A9BB8]">{children}{required && <span className="ml-1 text-rose-300">*</span>}</label>
);
const TextArea = (props) => (
    <textarea {...props} className={cx("w-full resize-y rounded-xl border border-[#244663] bg-[#061426]/80 px-3.5 py-3 text-sm text-[#F0F7FF] outline-none transition placeholder:text-slate-600 focus:border-[#3989B8] focus:ring-2 focus:ring-sky-500/10", props.className)} />
);

const FormFieldError = ({ name }) => (
    <ErrorMessage
        name={name}
        component="p"
        className="mt-1.5 text-sm text-red-400"
    />
);

const getResponseData = (response) => {
    const data = response?.data?.data ?? response?.data ?? [];
    return Array.isArray(data) ? data : [];
};

const CustomSelect = ({
    value,
    onChange,
    options,
    placeholder = "Select an option",
    disabled = false,
    loading = false,
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);
    const selectedOption = options.find((option) => String(option.value) === String(value));

    useEffect(() => {
        const handleOutsideClick = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        const handleEscape = (event) => {
            if (event.key === "Escape") setIsOpen(false);
        };
        document.addEventListener("mousedown", handleOutsideClick);
        document.addEventListener("keydown", handleEscape);
        return () => {
            document.removeEventListener("mousedown", handleOutsideClick);
            document.removeEventListener("keydown", handleEscape);
        };
    }, []);

    return (
        <div ref={dropdownRef} className="relative w-full">
            <button
                type="button"
                disabled={disabled || loading}
                aria-haspopup="listbox"
                aria-expanded={isOpen}
                onClick={() => setIsOpen((open) => !open)}
                className="cursor-pointer flex w-full items-center justify-between rounded-2xl border border-blue-400/20 bg-[#061426] px-4 py-3 text-left text-[#F0F7FF] shadow-inner shadow-black/20 transition-colors duration-150 hover:border-blue-400/40 focus:border-[#3B9EFF]/70 focus:outline-none focus:ring-2 focus:ring-[#3B9EFF]/15 disabled:cursor-not-allowed disabled:opacity-50"
            >
                <span className={selectedOption ? "truncate" : "truncate text-[#7A9BB8]"}>
                    {loading ? "Loading..." : selectedOption?.label || placeholder}
                </span>
                <svg className={`ml-3 h-4 w-4 shrink-0 text-[#7A9BB8] transition-transform ${isOpen ? "rotate-180" : ""}`} viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <path d="m5 7.5 5 5 5-5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </button>
            {isOpen && !disabled && (
                <div
                    role="listbox"
                    className="absolute left-0 top-[calc(100%+6px)] z-[100] max-h-60 w-full overflow-y-auto rounded-xl border border-blue-400/20 bg-[#081C34] p-1.5 shadow-[0_12px_35px_rgba(0,0,0,0.45)]"
                >
                    <button
                        type="button"
                        role="option"
                        aria-selected={!value}
                        onClick={() => { onChange(""); setIsOpen(false); }}
                        className={`w-full rounded-lg px-3 py-2.5 text-left text-sm transition-colors hover:bg-[#155575]/50 ${!value ? "bg-[#155575]/30 text-white" : "text-[#9BB5CC]"}`}
                    >
                        {placeholder}
                    </button>
                    {options.map((option) => (
                        <button
                            key={option.value}
                            type="button"
                            role="option"
                            aria-selected={String(option.value) === String(value)}
                            onClick={() => { onChange(option.value); setIsOpen(false); }}
                            className={`cursor-pointer w-full rounded-lg px-3 py-2.5 text-left text-sm transition-colors hover:bg-[#155575]/50 ${String(option.value) === String(value) ? "bg-[#155575]/40 text-white" : "text-[#D5E5F3]"}`}
                        >
                            {option.label}
                        </button>
                    ))}
                    {!options.length && (
                        <p className="px-3 py-2.5 text-sm text-[#7A9BB8]">No options available</p>
                    )}
                </div>
            )}
        </div>
    );
};

export const defaultEmployee = {
    name: "",
    company: "",
    station: "",
};

function EvaluationList({ evaluations = [], onSelect, search, setSearch }) {
    const [companies, setCompanies] = useState([]);
    const [stations, setStations] = useState([]);

    const { mutate: fetchAllCompanies, isPending: isLoadingCompanies } = useMutation({
        mutationFn: () => apis.getCompanies(),
        onError: (error) => {
            console.error("error-fetch-companies", error);
        },
        onSuccess: (response) => {
            setCompanies(getResponseData(response));
        },
    });

    const { mutate: fetchAllStationByCompany, isPending: isLoadingStations } = useMutation({
        mutationFn: (value) => apis.getStationsByCompanyId(value),
        onError: (error) => {
            console.error("error-fetch-stations", error);
        },
        onSuccess: (response) => {
            setStations(getResponseData(response));
        },
    });

    useEffect(() => {
        fetchAllCompanies();
        // fetchAllRoles();
    }, [fetchAllCompanies]);

    const handleSubmit = (
        values
    ) => {
        const employeeId = values._id
        submitEmployeeHandler(
            values,
            isEditMode,
            employeeId
        );
    };

    return (
        <SectionCardHeader icon={ClipboardCheck} title="Submitted Evaluations" subtitle="Review quarterly performance evaluations submitted by managers." section="hrEvaluationList">
            {/* <div className="mb-4 grid grid-cols-1 gap-3 md:grid-cols-3"> */}
            {/* Start */}
                {/* <Formik
                    initialValues={defaultEmployee}
                    validationSchema={{}}
                    enableReinitialize
                    onSubmit={handleSubmit}
                >
                    {({
                        values,
                        setFieldValue,
                    }) => {
                        return (
                            <Form
                                className="space-y-6"
                                encType="multipart/form-data"
                            >
                                <div className="grid grid-cols-3 gap-4 pb-5">
                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-[#B8D4F0]">
                                            Company
                                        </label>
                                        <CustomSelect
                                            value={values.company}
                                            disabled={isLoadingCompanies}
                                            loading={isLoadingCompanies}
                                            placeholder="Select Company"
                                            onChange={(companyId) => {
                                                setFieldValue("company", companyId);
                                                setFieldValue("station", "");
                                                setFieldValue("department", "");
                                                setFieldValue("managerId", "");
                                                setStations([]);
                                                // setDepartments([]);
                                                // setManagers([]);
                                                if (companyId) fetchAllStationByCompany(companyId);
                                            }}
                                            options={companies.map((company) => ({
                                                value: company._id,
                                                label: `${company.name} - ${company.code}`,
                                            }))}
                                        />
                                        <FormFieldError name="company" />
                                    </div>
                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-[#B8D4F0]">
                                            Station
                                        </label>
                                        <CustomSelect
                                            value={values.station}
                                            disabled={!values.company || isLoadingStations}
                                            loading={isLoadingStations}
                                            placeholder="Select Station"
                                            onChange={(stationId) => {
                                                setFieldValue("station", stationId);
                                                setFieldValue("department", "");
                                                setFieldValue("managerId", "");
                                                setDepartments([]);
                                                setManagers([]);
                                                if (stationId) fetchAllDepartByStation(stationId);
                                            }}
                                            options={stations.map((station) => ({ value: station._id, label: station.name }))}
                                        />
                                        <FormFieldError name="station" />
                                    </div>
                                </div>
                            </Form>
                        )
                    }
                    }
                </Formik> */}
            {/* End */}

            {/* <div className="relative">
                    <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6689A5]" />
                    <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search employee or manager..." className="w-full rounded-xl border border-[#244663] bg-[#061426]/80 py-2.5 pl-9 pr-3 text-sm text-[#F0F7FF] outline-none placeholder:text-slate-600 focus:border-[#3989B8]" />
                </div>
                <select value={''} onChange={(e) => console.log(1)} className="w-full rounded-xl border border-[#244663] bg-[#061426] px-3 py-2.5 text-sm text-[#F0F7FF] outline-none">
                    <option value="All">Companies</option>{[].map((item) => <option key={item}>{item}</option>)}
                </select>
                <select value={''} onChange={(e) => console.log(1)} className="w-full rounded-xl border border-[#244663] bg-[#061426] px-3 py-2.5 text-sm text-[#F0F7FF] outline-none">
                    <option value="All">Stations</option>{[].map((item) => <option key={item}>{item}</option>)}
                </select> */}
            {/* </div> */}
            <div className="space-y-3">
                {evaluations.map((item) => {
                    const average = item.overallRating || averageRating(item.ratings);
                    return (
                        <button type="button" key={getId(item._id)} onClick={() => onSelect(item)} className="flex w-full flex-col cursor-pointer gap-3 rounded-xl border border-[#244663] bg-[#061426]/55 p-4 text-left transition hover:border-sky-400/30 hover:bg-white/[0.025] sm:flex-row sm:items-center sm:justify-between">
                            <div className="flex min-w-0 items-center gap-3">
                                {
                                    item?.employeeId?.profilePhotoUrl && item?.employeeId?.profilePhotoUrl?.url != "" ?
                                        <img src={item?.employeeId?.profilePhotoUrl?.url} className="rounded-xl h-11 w-12 shadow-lg shadow-black/20 transition-transform duration-200 group-hover:scale-105 border border-white/10" />
                                        : <div
                                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-bold"
                                            style={{
                                                backgroundColor: getAvatarData(item?.employeeId?.name || "").color
                                            }}
                                        >
                                            {getAvatarData(item?.employeeId?.name || "").initials}
                                        </div>
                                }
                                <div className="min-w-0">
                                    <p className="truncate text-sm font-semibold text-[#F0F7FF]">{item.employeeId.name}</p>
                                    <p className="mt-0.5 truncate text-xs text-[#7A9BB8] capitalize font-bold">{item.department.name} · {item.employeeId?.designation}</p>
                                    <p className="mt-1 text-[12px] text-[#587B96] font-bold">Evaluator: {item.evaluator.name} · {getYear(item)} / Q{item.quarter}</p>
                                </div>
                            </div>
                            <div className="flex flex-wrap items-center gap-5 sm:justify-end">
                                <div className="flex flex-col items-center">
                                    <p className="text-[11px] uppercase tracking-wider text-[#6689A5]">Overall Rating</p>
                                    <p className="text-sm font-semibold text-white">{formatAverage(average)} / 5</p>
                                </div>
                                <StatusBadge status={item.approval?.status || "pending"} />
                            </div>
                            {/* <div>{formatDate1('2026-09-30T19:00:00.000Z')}</div> */}
                        </button>
                    );
                })}
                {!evaluations.length && <div className="rounded-xl border border-dashed border-[#244663] py-12 text-center"><ClipboardCheck size={24} className="mx-auto text-[#587B96]" /><p className="mt-3 text-sm font-semibold text-white">No evaluations found</p><p className="mt-1 text-xs text-[#7A9BB8]">Try changing your search or filters.</p></div>}
            </div>
        </SectionCardHeader>
    );
}

function EvaluationReview({ evaluation, onBack, onApproval, isUpdating }) {
    const [remarks, setRemarks] = useState(evaluation.approval?.remarks || "");
    const [approvedPercentage, setApprovedPercentage] = useState(
        evaluation.approval?.percentage != null ? String(evaluation.approval.percentage) : ""
    );
    const [error, setError] = useState("");
    const employee = evaluation.employeeId || {};
    const response = evaluation.employeeResponse || {};
    const increment = evaluation.salaryIncrement || {};
    const approval = evaluation.approval || {};
    const status = approval.status || "pending";
    const average = evaluation.overallRating || averageRating(evaluation.ratings);

    const decide = (decision) => {
        if (!getId(evaluation._id)) return setError("Evaluation ID is missing.");
        if (!remarks.trim()) return setError("Please add remarks before submitting your decision.");
        setError("");
        onApproval(getId(evaluation._id), { status: decision, remarks: remarks.trim(), approvePercentage: decision === "rejected" ? 0 : approvedPercentage });
    };

    return (
        <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3"><Button variant="ghost" onClick={onBack}><ChevronLeft size={16} /> Back to Evaluations</Button><StatusBadge status={status} /></div>
            {/* <Card className="p-4 sm:p-6"> */}
            <SectionCardHeader icon={FileText} title="Evaluation Overview" subtitle="Employee information and quarterly evaluation details." section="hrEvaluationOverview">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    <DetailItem label="Employee" value={employee.name} icon={UserRound} />
                    <DetailItem label="Department" value={evaluation.department.name} icon={BriefcaseBusiness} />
                    <DetailItem label="Evaluator / Manager" value={evaluation.evaluator.name} icon={Users} />
                    <DetailItem label="Evaluation Period" value={`${getYear(evaluation)} · Q${evaluation.quarter} (${quarterMonths[evaluation.quarter] || "—"})`} icon={CalendarDays} />
                    <DetailItem label="Current Salary" value={employee.salary ?? "—"} icon={BriefcaseBusiness} />
                    <DetailItem label="Submitted On" value={formatDate(evaluation.submittedAt)} icon={Clock3} />
                </div>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <DetailItem label="Overall Rating" value={`${formatAverage(average)} / 5`} icon={Star} />
                    <DetailItem label="Overall Assessment" value={evaluation.overallAssessment || "—"} icon={Award} />
                    <DetailItem label="Employee Response" value={response.remarks ? "Submitted" : "Awaiting response"} icon={MessageSquareText} />
                </div>
            </SectionCardHeader>
            {/* </Card> */}

            {/* <Card className="p-4 sm:p-6"> */}
            <SectionCardHeader icon={ClipboardCheck} title="Performance Ratings" subtitle="Review each performance factor and the manager's comments." section="hrPerformanceRatings">
                <div className="space-y-3">
                    {(evaluation.ratings || []).map((item, index) => (
                        <div key={`${item.factor}-${index}`} className="rounded-xl border border-[#244663] bg-[#061426]/60 p-3.5">
                            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                                <div className="min-w-0"><p className="text-sm font-semibold text-[#E5F3FC]">{index + 1}. {item.factor}</p><p className="mt-1 whitespace-pre-wrap text-xs leading-5 text-[#7A9BB8]">{item.comments || "No comments provided."}</p></div>
                                <div className="flex shrink-0 items-center gap-2"><div className="flex gap-0.5 text-amber-300">{[1, 2, 3, 4, 5].map((n) => <Star key={n} size={13} fill={Number(item.rating) >= n ? "currentColor" : "none"} className={Number(item.rating) >= n ? "" : "text-[#34516A]"} />)}</div><span className="text-sm font-bold text-white">{item.rating}/5</span></div>
                            </div>
                        </div>
                    ))}
                    {!evaluation.ratings?.length && <p className="rounded-xl border border-dashed border-[#244663] p-5 text-center text-sm text-[#7A9BB8]">No performance ratings were found.</p>}
                </div>
                <div className="mt-4 rounded-xl border border-[#244663] bg-[#061426]/60 p-4"><p className="text-xs text-white">Calculated average rating</p><p className="mt-1 text-2xl font-bold text-white">{formatAverage(average)} <span className="text-md font-bold text-[#7A9BB8]">/ 5.00</span></p></div>
            </SectionCardHeader>
            {/* </Card> */}

            {/* <Card className="p-4 sm:p-6"> */}
            <SectionCardHeader icon={MessageSquareText} title="Manager's Evaluation" subtitle="Overall evaluator comments and final notes." section="hrManagerFeedback">
                <FieldLabel>Evaluator Comments</FieldLabel>
                <div className="rounded-xl border border-[#244663] bg-[#061426]/60 p-4 text-sm leading-6 text-[#C6D9E8] whitespace-pre-wrap">{evaluation.evaluatorComments || "No evaluator comments provided."}</div>
                <div className="mt-4"><FieldLabel>Final Notes</FieldLabel><div className="rounded-xl border border-[#244663] bg-[#061426]/60 p-4 text-sm leading-6 text-[#C6D9E8] whitespace-pre-wrap">{evaluation.finalNotes || "No final notes provided."}</div></div>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2"><DetailItem label="Overall Assessment" value={evaluation.overallAssessment || "—"} icon={Award} /><DetailItem label="Submitted At" value={formatDate(evaluation.submittedAt)} icon={Clock3} /></div>
            </SectionCardHeader>
            {/* </Card> */}

            {/* <Card className="p-4 sm:p-6"> */}
            <SectionCardHeader icon={Users} title="Employee Self-Evaluation" subtitle="Review the employee's submitted feedback and responses." section="hrEmployeeResponse">
                {response.remarks ? <div className="mb-4 flex flex-wrap items-center gap-2 rounded-xl border border-emerald-400/20 bg-emerald-400/[0.07] p-3 text-sm text-emerald-200"><CheckCircle2 size={17} /> Employee self-evaluation has been submitted.<span className="ml-auto text-sm text-[#7A9BB8]">{formatDate(response.respondedAt)}</span></div> : <div className="mb-4 rounded-xl border border-amber-400/20 bg-amber-400/[0.06] p-3 text-sm text-amber-200">Employee self-evaluation has not been submitted yet.</div>}
                <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                    {responseFields.map(([field, label]) => <div key={field} className="rounded-xl border border-[#244663] bg-[#061426]/60 p-4"><p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#7A9BB8]">{label}</p><p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-[#D5E5F1]">{response[field] || "No response provided."}</p></div>)}
                </div>
            </SectionCardHeader>
            {/* </Card> */}

            {/* <Card className="p-4 sm:p-6"> */}
            <SectionCardHeader icon={Percent} title="Salary Increment Recommendation" subtitle="Manager's recommendation for HR/management review. This does not update salary automatically." section="hrSalaryIncrement">
                <div className="rounded-xl border border-[#244663] bg-[#061426]/60 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-xs text-[#7A9BB8]">Manager's Recommendation</p><p className="mt-1 text-base font-semibold text-white">{increment.recommended ? "Salary increment recommended" : "No salary increment recommended"}</p></div>
                        {increment.recommended && increment.percentage != null && <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/[0.08] px-4 py-2 text-center"><p className="text-2xl font-bold text-emerald-300">{increment.percentage}%</p><p className="text-[10px] uppercase tracking-wider text-[#7A9BB8]">Recommended</p></div>}
                    </div>
                    {increment.remarks && <p className="mt-3 whitespace-pre-wrap border-t border-[#244663] pt-3 text-sm leading-6 text-[#C6D9E8]">{increment.remarks}</p>}
                    <p className="mt-3 text-xs text-[#7A9BB8]">Any salary change must be handled separately after the required authorization.</p>
                </div>
            </SectionCardHeader>
            {/* </Card> */}

            {/* <Card className="p-4 sm:p-6"> */}
            <SectionCardHeader icon={ShieldCheck} title="Approval Decision" subtitle="HR or CEO can approve or reject this evaluation. Add remarks to record the reason for your decision." section="hrApproval">
                {/* {status !== "pending" &&
                    <div className={cx("mb-4 rounded-xl border p-4", status === "approved" ? "border-emerald-400/20 bg-emerald-400/[0.07]" : "border-rose-400/20 bg-rose-400/[0.07]")}>
                        <div className="flex flex-wrap items-center gap-2">
                            {status === "approved" ? <CheckCircle2 size={18} className="text-emerald-300" /> : <XCircle size={18} className="text-rose-300" />}
                            <p className="text-sm font-semibold text-white">This evaluation has been {status}.</p>
                            {approval.approvedAt && <span className="ml-auto text-xs text-[#7A9BB8]">{formatDate(approval.approvedAt)}</span>}
                        </div>
                        {approval.approvedBy && <p className="mt-2 text-xs text-[#7A9BB8]">Action taken by: {approval.approvedBy?.name}</p>}
                        {approval.remarks && <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-[#C6D9E8]">{approval.remarks}</p>}
                    </div>
                } */}
                {status !== "pending" && (
                    <div
                        className={cx(
                            "mb-4 rounded-xl border p-4",
                            status === "approved"
                                ? "border-emerald-400/20 bg-emerald-400/[0.07]"
                                : "border-rose-400/20 bg-rose-400/[0.07]"
                        )}
                    >
                        <div className="flex flex-wrap items-center gap-2">
                            {status === "approved" ? (
                                <CheckCircle2 size={18} className="text-emerald-300" />
                            ) : (
                                <XCircle size={18} className="text-rose-300" />
                            )}
                            <p className="text-sm font-semibold text-white">
                                This evaluation has been {status}.
                            </p>
                            {approval.approvedAt && (
                                <span className="ml-auto text-sm text-[#7A9BB8]">
                                    {formatDate1(approval.approvedAt)}
                                </span>
                            )}
                        </div>
                        {approval.approvedBy && (
                            <p className="mt-2 text-xs text-[#7A9BB8]">
                                Action taken by: <span className="text-white">{approval.approvedBy?.name}</span>
                            </p>
                        )}
                        {/* Approved Increment Percentage */}
                        {status === "approved" && (
                            <div className="mt-3 rounded-lg border border-emerald-400/20 bg-emerald-400/[0.08] p-3">
                                <p className="text-xs font-medium text-emerald-200">
                                    Approved Salary Increment
                                </p>

                                <p className="mt-1 text-2xl font-bold text-emerald-300">
                                    {evaluation.salaryIncrement.approvePercentage != null
                                        ? `${evaluation.salaryIncrement.approvePercentage}%`
                                        : "No Increment"}
                                </p>
                            </div>
                        )}
                        {approval.remarks && (
                            <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-[#C6D9E8]">
                                {approval.remarks}
                            </p>
                        )}
                    </div>
                )}
                {/* {status === "pending" ? <>
                    <FieldLabel required>Approval / Rejection Remarks</FieldLabel>
                    <TextArea rows={4} value={remarks} onChange={(e) => { setRemarks(e.target.value); if (e.target.value.trim()) setError(""); }} placeholder="Write your review remarks before approving or rejecting this evaluation..." />
                    {error && <p className="mt-2 text-xs text-rose-300">{error}</p>}
                    <div className="mt-4 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                        <Button type="button" variant="danger" disabled={isUpdating} onClick={() => decide("rejected")}><XCircle size={16} />{isUpdating ? "Please wait..." : "Reject Evaluation"}</Button>
                        <Button type="button" disabled={isUpdating} onClick={() => decide("approved")}><CheckCircle2 size={16} />{isUpdating ? "Please wait..." : "Approve Evaluation"}</Button>
                    </div>
                </> : <p className="text-xs leading-5 text-[#7A9BB8]">This page displays the recorded decision. A completed decision is not editable from this screen.</p>} */}
                {status === "pending" ? <>
                    <div className="mb-4 rounded-xl border border-[#244663] bg-[#061426]/60 p-4">
                        <FieldLabel>HR / CEO Approved Increment Percentage</FieldLabel>
                        <div className="relative">
                            <input
                                type="text"
                                value={approvedPercentage}
                                onChange={(e) => { setApprovedPercentage(e.target.value); setError(""); }}
                                placeholder="Enter approved percentage"
                                className="w-full rounded-xl border border-[#244663] bg-[#081a2e] px-3.5 py-3 pr-10 text-sm text-[#F0F7FF] outline-none transition placeholder:text-slate-600 focus:border-[#3989B8]"
                            />
                            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-[#7A9BB8]">%</span>
                        </div>
                        <p className="mt-2 text-xs leading-5 text-[#7A9BB8]">
                            This is the final percentage approved by HR/CEO, independent of the manager's recommendation. Leave blank if no increment is approved. Maximum: 30%.
                        </p>
                    </div>
                    <FieldLabel required>Approval / Rejection Remarks</FieldLabel>
                    <TextArea rows={4} value={remarks} onChange={(e) => { setRemarks(e.target.value); if (e.target.value.trim()) setError(""); }} placeholder="Write your review remarks before approving or rejecting this evaluation..." />
                    {error && <p className="mt-2 text-xs text-rose-300">{error}</p>}
                    <div className="mt-4 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                        <Button type="button" variant="danger" disabled={isUpdating || !response.remarks} onClick={() => decide("rejected")}><XCircle size={16} />{isUpdating ? "Please wait..." : "Reject Evaluation"}</Button>
                        <Button type="button" disabled={isUpdating || !response.remarks} onClick={() => decide("approved")}><CheckCircle2 size={16} />{isUpdating ? "Please wait..." : "Approve Evaluation"}</Button>
                    </div>
                </> : <p className="text-xs leading-5 text-[#7A9BB8]">This page displays the recorded decision. A completed decision is not editable from this screen.</p>}
            </SectionCardHeader>
            {/* </Card> */}
        </div>
    );
}

export default function HrEvaluation({ onApproval, isUpdating = false }) {
    const [evaluations, setEvaluations] = useState([])
    const [selectedEvaluation, setSelectedEvaluation] = useState(null);
    const [search, setSearch] = useState("");

    const submitted = useMemo(() => evaluations.filter((item) => item.status === "submitted"), [evaluations]);
    const pending = submitted.filter((item) => (item.approval?.status || "pending") === "pending").length;
    const approved = submitted.filter((item) => item.approval?.status === "approved").length;
    const rejected = submitted.filter((item) => item.approval?.status === "rejected").length;
    const average = submitted.length ? submitted.reduce((sum, item) => sum + Number(item.overallRating || averageRating(item.ratings)), 0) / submitted.length : 0;

    const { mutate: allEvaluation, isPending: isfetchingMyEvaluation } = useMutation({
        mutationFn: () => apis.allEvaluation(),
        onError: (error) => {
            console.error("this is fetch my evaluation error", error);
        },
        onSuccess: ({ data }) => {
            setEvaluations(data.data)
        },
    });

    const { mutate: updateEvaluationStatus, isPending: isUpdatingEvaluationStatus } = useMutation({
        mutationFn: (values) => apis.finalEvaluationUpdate(values),
        onError: (error) => {
            console.error("this is updating evaluation status error", error);
            toast.error(error || "Failed to update final evaluation form.")
        },
        onSuccess: ({ data }) => {
            allEvaluation();
            toast.success("Evaluation has been done.")
            setSelectedEvaluation(null);
        },
    });

    useEffect(() => {
        allEvaluation();
    }, [])

    const handleApproval = (id, payload) => {
        const values = {
            ...payload,
            evaluationid: id
        }

        const rawPercentage = values?.approvePercentage;
        const approvePercentage = Number(rawPercentage);
        if (
            values?.approvePercentage === "" ||
            values?.approvePercentage == null ||
            /\s/.test(String(rawPercentage)) ||
            !Number.isFinite(approvePercentage)
        ) {
            toast.error("Approval percentage must be a valid number");
            return;
        }
        
        updateEvaluationStatus(values)

        // if (typeof onApproval !== "function") {
        //     console.error("HrEvaluation: pass an onApproval callback to connect the approval API.");
        //     return;
        // }
        // onApproval(id, payload);
    };

    return (
        <div className="min-h-full space-y-6 text-slate-100">
            {!selectedEvaluation && (
                isfetchingMyEvaluation ? (
                    <HrEvaluationSkeleton view="list" />
                ) : (
                    <>
                        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center" data-aos="fade-down" data-aos-offset="40" data-aos-delay="50" data-aos-duration="700">
                            <div>
                                <div className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-sky-400">
                                    <span className="h-1.5 w-1.5 rounded-full bg-sky-400 shadow-[0_0_10px_#3b9eff]" />
                                    HR Management
                                </div>
                                <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">Performance Evaluations</h1>
                                <p className="mt-1.5 text-sm text-slate-400">Review manager evaluations, employee feedback, and salary increment recommendations.</p>
                            </div>
                            <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-[#244663] bg-[#0a1e33] px-3.5 py-2.5 text-sm text-slate-300">
                                <CalendarDays size={16} className="text-sky-400" />
                                {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })}
                            </div>
                        </div>
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
                            <MiniStat
                                title="Submitted Evaluations"
                                value={submitted.length}
                                subtitle="Manager-submitted evaluations"
                                icon={ClipboardCheck}
                                tone="border-sky-400/20 bg-sky-400/10 text-sky-300"
                            />
                            <MiniStat
                                title="Pending Approval"
                                value={pending}
                                subtitle="Awaiting HR/CEO decision"
                                icon={Clock3}
                                tone="border-amber-400/20 bg-amber-400/10 text-amber-300"
                            />
                            <MiniStat
                                title="Approved"
                                value={approved}
                                subtitle="Successfully approved evaluations"
                                icon={ShieldCheck}
                                tone="border-emerald-400/20 bg-emerald-400/10 text-emerald-300"
                            />
                            <MiniStat
                                title="Average Rating"
                                value={`${formatAverage(average)}/5`}
                                subtitle={`${rejected} rejected evaluation${rejected === 1 ? "" : "s"}`}
                                icon={Award}
                                tone="border-violet-400/20 bg-violet-400/10 text-violet-300"
                            />
                        </div>
                        <EvaluationList
                            evaluations={submitted}
                            onSelect={setSelectedEvaluation}
                            search={search}
                            setSearch={setSearch}
                        />
                    </>
                )
            )}

            {selectedEvaluation &&
                <EvaluationReview
                    key={getId(selectedEvaluation._id)}
                    evaluation={selectedEvaluation}
                    onBack={() => setSelectedEvaluation(null)}
                    onApproval={handleApproval}
                    isUpdating={isUpdatingEvaluationStatus}
                />
            }
        </div>
    );
}
