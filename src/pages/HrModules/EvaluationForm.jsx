import React, { useMemo, useState } from "react";
import {
  Award,
  BadgeCheck,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  ClipboardList,
  Clock3,
  FileText,
  Filter,
  MessageSquareText,
  Pencil,
  Plus,
  Search,
  Send,
  ShieldCheck,
  Star,
  UserRound,
  Users,
  X,
} from "lucide-react";

/*
  Employee Evaluation UI
  ----------------------
  Frontend-only prototype. No API calls are made.
  Usage:
    <Evaluations role="manager" />
    <Evaluations role="employee" />
    <Evaluations role="hr" />
    <Evaluations role="ceo" />

  Replace the sample arrays with API data during the integration phase.
*/

const FACTORS = [
  "Quality of Work",
  "Efficiency & Effectiveness of Work",
  "Job Knowledge / Understanding",
  "Cooperation with Colleagues",
  "Initiative & Responsibility",
  "Attitude towards Job",
  "Dependability",
  "Punctuality",
  "Understanding & Following Directions",
  "Decision Making & Problem Solving",
  "Adaptability",
  "Professionalism",
  "Safety & Health",
  "Personal Appearance & Hygiene",
];

const RATING_SCALE = [
  { value: 1, title: "Needs Improvement", description: "Frequently fails to meet expectations." },
  { value: 2, title: "Below Expectations", description: "Occasionally fails to meet expectations." },
  { value: 3, title: "Meets Expectations", description: "Consistently meets and occasionally exceeds expectations." },
  { value: 4, title: "Exceeds Expectations", description: "Consistently meets and frequently exceeds expectations." },
  { value: 5, title: "Outstanding", description: "Consistently far exceeds expectations." },
];

const INITIAL_TEAM = [
  { id: "EMP-1024", name: "Ahmed Raza", designation: "Frontend Developer", department: "Engineering", manager: "Muhammad Bilal", status: "Not Started", avatar: "AR" },
  { id: "EMP-1031", name: "Ayesha Khan", designation: "UI/UX Designer", department: "Design", manager: "Muhammad Bilal", status: "Draft", avatar: "AK" },
  { id: "EMP-1042", name: "Usman Ali", designation: "Backend Developer", department: "Engineering", manager: "Muhammad Bilal", status: "Submitted", avatar: "UA" },
  { id: "EMP-1050", name: "Sara Ahmed", designation: "QA Engineer", department: "Quality Assurance", manager: "Muhammad Bilal", status: "Not Started", avatar: "SA" },
];

const INITIAL_EVALUATIONS = [
  {
    id: "EVAL-2026-001",
    employeeId: "EMP-1042",
    employeeName: "Usman Ali",
    designation: "Backend Developer",
    department: "Engineering",
    evaluator: "Muhammad Bilal",
    period: "2026",
    status: "Submitted",
    submittedAt: "Nov 10, 2026",
    ratings: FACTORS.map((factor, index) => ({ factor, rating: [4, 4, 5, 4, 3, 4, 4, 5, 4, 4, 4, 5, 4, 4][index], comments: "Consistently demonstrates a positive contribution in this area." })),
    evaluatorComments: "Usman has demonstrated strong technical ownership and consistent delivery throughout the review period. He should continue improving documentation and cross-team communication.",
    overallAssessment: "Exceeds Expectations",
    finalNotes: "Continue developing technical leadership and knowledge-sharing practices.",
    hodSignature: "Muhammad Bilal",
    signatureDate: "2026-11-10",
    employeeResponse: { decision: null, remarks: "" },
  },
];

const cx = (...classes) => classes.filter(Boolean).join(" ");

const Card = ({ children, className = "" }) => (
  <section className={cx("min-w-0 rounded-2xl border border-[#1b3b5b] bg-[#081a2e]/95 shadow-[0_12px_38px_rgba(0,0,0,0.16)]", className)}>
    {children}
  </section>
);

const SectionHeading = ({ icon: Icon, title, subtitle, action }) => (
  <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
    <div className="flex min-w-0 items-start gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#3B9EFF]/20 bg-[#155575]/25 text-[#75C8F5]">
        <Icon size={19} />
      </div>
      <div className="min-w-0">
        <h2 className="text-base font-semibold text-[#F0F7FF] sm:text-lg">{title}</h2>
        {subtitle && <p className="mt-1 text-xs leading-5 text-[#7A9BB8] sm:text-sm">{subtitle}</p>}
      </div>
    </div>
    {action}
  </div>
);

const MiniStat = ({ title, value, subtitle, icon: Icon, tone = "emerald" }) => {
  const tones = {
    emerald: "border-emerald-400/20 bg-emerald-400/10 text-emerald-300",
    blue: "border-sky-400/20 bg-sky-400/10 text-sky-300",
    amber: "border-amber-400/20 bg-amber-400/10 text-amber-300",
    violet: "border-violet-400/20 bg-violet-400/10 text-violet-300",
  };
  return (
    <div className="rounded-2xl border border-[#1b3b5b] bg-gradient-to-br from-[#0b2038] to-[#071629] p-4 transition duration-300 hover:-translate-y-0.5 hover:border-[#3977a8]/70 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs text-slate-400 sm:text-sm">{title}</p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-white sm:mt-3 sm:text-3xl">{value}</p>
          <p className="mt-2 text-xs text-slate-500">{subtitle}</p>
        </div>
        <div className={cx("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border sm:h-11 sm:w-11", tones[tone])}>
          <Icon size={20} />
        </div>
      </div>
    </div>
  );
};

const Detail = ({ label, value, icon: Icon }) => (
  <div className="min-w-0 rounded-xl border border-[#244663] bg-[#061426]/60 p-3.5">
    <div className="mb-2 flex items-center gap-2">
      {Icon && <Icon size={14} className="text-[#5DAEDB]" />}
      <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#7A9BB8]">{label}</p>
    </div>
    <p className="break-words text-sm font-medium text-[#F0F7FF]">{value || "—"}</p>
  </div>
);

const StatusBadge = ({ status }) => {
  const styles = {
    "Not Started": "border-slate-400/20 bg-slate-400/10 text-slate-300",
    Draft: "border-amber-400/20 bg-amber-400/10 text-amber-300",
    Submitted: "border-sky-400/20 bg-sky-400/10 text-sky-300",
    Agreed: "border-emerald-400/20 bg-emerald-400/10 text-emerald-300",
    Disagreed: "border-rose-400/20 bg-rose-400/10 text-rose-300",
  };
  return <span className={cx("inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-semibold", styles[status] || styles["Not Started"])}>{status}</span>;
};

const Button = ({ children, variant = "primary", className = "", ...props }) => {
  const variants = {
    primary: "bg-gradient-to-r from-[#155575] to-[#0E3D56] text-white shadow-lg shadow-sky-950/20 hover:brightness-110",
    secondary: "border border-blue-300/15 bg-white/[0.05] text-[#B9DDF5] hover:bg-white/10",
    ghost: "border border-[#244663] text-[#A9C8DF] hover:bg-white/[0.05]",
    danger: "border border-rose-400/20 bg-rose-400/10 text-rose-300 hover:bg-rose-400/15",
  };
  return <button {...props} className={cx("inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-40", variants[variant], className)}>{children}</button>;
};

const FieldLabel = ({ children, required = false }) => (
  <label className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#7A9BB8]">
    {children}{required && <span className="ml-1 text-rose-300">*</span>}
  </label>
);

const TextInput = ({ className = "", ...props }) => (
  <input {...props} className={cx("w-full rounded-xl border border-[#244663] bg-[#061426]/80 px-3.5 py-3 text-sm text-[#F0F7FF] outline-none transition placeholder:text-slate-600 focus:border-[#3989B8] focus:ring-2 focus:ring-sky-500/10", className)} />
);

const TextArea = ({ className = "", ...props }) => (
  <textarea {...props} className={cx("w-full resize-y rounded-xl border border-[#244663] bg-[#061426]/80 px-3.5 py-3 text-sm text-[#F0F7FF] outline-none transition placeholder:text-slate-600 focus:border-[#3989B8] focus:ring-2 focus:ring-sky-500/10", className)} />
);

const SelectInput = ({ children, className = "", ...props }) => (
  <select {...props} className={cx("w-full rounded-xl border border-[#244663] bg-[#061426]/80 px-3.5 py-3 text-sm text-[#F0F7FF] outline-none transition focus:border-[#3989B8] focus:ring-2 focus:ring-sky-500/10", className)}>{children}</select>
);

const averageRating = (ratings) => {
  const values = ratings.map((item) => Number(item.rating)).filter((value) => value >= 1 && value <= 5);
  if (!values.length) return 0;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
};

const formatAverage = (value) => value ? value.toFixed(2) : "—";

const RatingPicker = ({ value, onChange, compact = false }) => (
  <div className={cx("flex flex-wrap items-center gap-1.5", compact && "gap-1")}>
    {[1, 2, 3, 4, 5].map((rating) => (
      <button
        key={rating}
        type="button"
        onClick={() => onChange(rating)}
        aria-label={`Rate ${rating} out of 5`}
        className={cx(
          "flex h-9 w-9 items-center justify-center rounded-lg border text-sm font-semibold transition",
          compact && "h-8 w-8",
          Number(value) === rating
            ? "border-sky-300/50 bg-[#155575] text-white shadow-[0_0_0_2px_rgba(56,153,201,0.12)]"
            : "border-[#244663] bg-[#061426] text-[#7A9BB8] hover:border-sky-400/40 hover:text-sky-200"
        )}
      >
        {rating}
      </button>
    ))}
  </div>
);

const RatingLegend = () => (
  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-5">
    {RATING_SCALE.map((item) => (
      <div key={item.value} className="rounded-xl border border-[#244663] bg-[#061426]/55 p-3">
        <div className="mb-1.5 flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#155575]/50 text-xs font-bold text-sky-200">{item.value}</span>
          <p className="text-xs font-semibold text-[#D9ECFA]">{item.title}</p>
        </div>
        <p className="text-[11px] leading-4 text-[#7A9BB8]">{item.description}</p>
      </div>
    ))}
  </div>
);

const buildEmptyEvaluation = (employee, period) => ({
  id: `LOCAL-${Date.now()}`,
  employeeId: employee.id,
  employeeName: employee.name,
  designation: employee.designation,
  department: employee.department,
  evaluator: "Muhammad Bilal",
  period,
  status: "Draft",
  submittedAt: null,
  ratings: FACTORS.map((factor) => ({ factor, rating: 0, comments: "" })),
  evaluatorComments: "",
  overallAssessment: "",
  finalNotes: "",
  hodSignature: "Muhammad Bilal",
  signatureDate: new Date().toISOString().slice(0, 10),
  employeeResponse: { decision: null, remarks: "" },
});

function EvaluationForm({ employee, initialEvaluation, onBack, onSave, onSubmit }) {
  const [evaluation, setEvaluation] = useState(() => initialEvaluation || buildEmptyEvaluation(employee, "2026"));
  const [error, setError] = useState("");

  const score = useMemo(() => averageRating(evaluation.ratings), [evaluation.ratings]);
  const ratedCount = evaluation.ratings.filter((item) => item.rating >= 1 && item.rating <= 5).length;
  const completedComments = evaluation.ratings.filter((item) => item.comments.trim()).length;

  const updateRating = (index, rating) => {
    setEvaluation((current) => ({
      ...current,
      ratings: current.ratings.map((item, i) => i === index ? { ...item, rating } : item),
    }));
  };

  const updateComment = (index, comments) => {
    setEvaluation((current) => ({
      ...current,
      ratings: current.ratings.map((item, i) => i === index ? { ...item, comments } : item),
    }));
  };

  const update = (key, value) => setEvaluation((current) => ({ ...current, [key]: value }));

  const validate = () => {
    if (ratedCount !== FACTORS.length) return "Please provide a rating for all 14 performance factors.";
    if (completedComments !== FACTORS.length) return "Please fill the Comments / Suggestions field for all 14 factors.";
    if (!evaluation.evaluatorComments.trim()) return "Evaluator's Comments are required.";
    if (!evaluation.overallAssessment) return "Please select the overall assessment.";
    if (!evaluation.finalNotes.trim()) return "Final Notes are required.";
    if (!evaluation.hodSignature.trim() || !evaluation.signatureDate) return "Head of Department signature and date are required.";
    return "";
  };

  const handleSubmit = () => {
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    setError("");
    onSubmit({ ...evaluation, overallRating: Number(score.toFixed(2)), status: "Submitted", submittedAt: new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }) });
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button variant="ghost" onClick={onBack}><ChevronLeft size={16} /> Back to Team</Button>
        <div className="flex items-center gap-2">
          <StatusBadge status={evaluation.status} />
          <span className="text-xs text-[#7A9BB8]">HRD-EPE/23</span>
        </div>
      </div>

      <Card className="p-4 sm:p-6">
        <SectionHeading icon={ClipboardCheck} title="Employee Performance Evaluation" subtitle="Private / Confidential · Department Head Evaluation" />
        {error && <div className="mb-5 flex items-start gap-2 rounded-xl border border-rose-400/20 bg-rose-400/10 p-3 text-sm text-rose-200"><ShieldCheck size={17} className="mt-0.5 shrink-0" />{error}</div>}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <Detail label="Employee Name" value={employee.name} icon={UserRound} />
          <Detail label="Employee ID" value={employee.id} icon={BadgeCheck} />
          <Detail label="Department" value={employee.department} icon={BriefcaseBusiness} />
          <div>
            <FieldLabel required>Performance Year</FieldLabel>
            <SelectInput value={evaluation.period} onChange={(e) => update("period", e.target.value)}>
              {["2025", "2026", "2027"].map((year) => <option key={year} value={year}>{year}</option>)}
            </SelectInput>
          </div>
        </div>
      </Card>

      <Card className="p-4 sm:p-6">
        <SectionHeading icon={Star} title="Rating Guidelines" subtitle="Select one rating from 1 to 5 for every performance factor." />
        <RatingLegend />
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-sky-400/15 bg-sky-400/[0.06] p-3.5">
          <div>
            <p className="text-sm font-semibold text-[#DDF2FF]">Evaluation completion</p>
            <p className="mt-1 text-xs text-[#7A9BB8]">{ratedCount}/14 ratings · {completedComments}/14 comments completed</p>
          </div>
          <div className="min-w-32 flex-1 sm:max-w-56">
            <div className="h-2 overflow-hidden rounded-full bg-[#061426]">
              <div className="h-full rounded-full bg-gradient-to-r from-[#155575] to-[#55B9E8] transition-all" style={{ width: `${((ratedCount + completedComments) / 28) * 100}%` }} />
            </div>
          </div>
          <div className="text-right">
            <p className="text-[10px] uppercase tracking-wider text-[#7A9BB8]">Current average</p>
            <p className="text-xl font-bold text-white">{formatAverage(score)} <span className="text-xs font-medium text-[#7A9BB8]">/ 5</span></p>
          </div>
        </div>
      </Card>

      <Card className="overflow-hidden">
        <div className="p-4 pb-0 sm:p-6 sm:pb-0">
          <SectionHeading icon={ClipboardList} title="Performance Evaluation" subtitle="All performance factors and comments are required before submission." />
        </div>
        <div className="space-y-3 p-4 pt-0 sm:p-6 sm:pt-0">
          {evaluation.ratings.map((item, index) => (
            <div key={item.factor} className="rounded-xl border border-[#244663] bg-[#061426]/55 p-3.5 sm:p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex min-w-0 items-start gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#2D6688] bg-[#155575]/30 text-xs font-bold text-sky-200">{index + 1}</span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#E5F3FC]">{item.factor}</p>
                    <p className="mt-1 text-[11px] text-[#7A9BB8]">{item.rating ? RATING_SCALE[item.rating - 1].title : "Rating not selected"}</p>
                  </div>
                </div>
                <RatingPicker value={item.rating} onChange={(rating) => updateRating(index, rating)} />
              </div>
              <div className="mt-3">
                <FieldLabel required>Comments / Suggestions</FieldLabel>
                <TextArea rows={2} value={item.comments} onChange={(e) => updateComment(index, e.target.value)} placeholder={`Add comments or suggestions for ${item.factor.toLowerCase()}...`} />
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-4 sm:p-6">
        <SectionHeading icon={MessageSquareText} title="Evaluator's Comments" subtitle="Overall observations and feedback from the Head of Department." />
        <TextArea rows={5} required value={evaluation.evaluatorComments} onChange={(e) => update("evaluatorComments", e.target.value)} placeholder="Write the evaluator's overall comments..." />
      </Card>

      <Card className="p-4 sm:p-6">
        <SectionHeading icon={Award} title="Overall Assessment of Employee for This Year" subtitle="Select the overall performance category." />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {["Excellent", "Good", "Satisfactory", "Inadequate"].map((assessment) => (
            <button key={assessment} type="button" onClick={() => update("overallAssessment", assessment)} className={cx("rounded-xl border p-4 text-left transition", evaluation.overallAssessment === assessment ? "border-sky-300/50 bg-[#155575]/30 text-white" : "border-[#244663] bg-[#061426]/60 text-[#A8C3D8] hover:border-sky-400/40")}>
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold">{assessment}</span>
                {evaluation.overallAssessment === assessment && <CheckCircle2 size={17} className="text-sky-300" />}
              </div>
            </button>
          ))}
        </div>
        <div className="mt-4 rounded-xl border border-[#244663] bg-[#061426]/60 p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs text-[#7A9BB8]">Calculated average rating</p>
              <p className="mt-1 text-2xl font-bold text-white">{formatAverage(score)} <span className="text-sm font-medium text-[#7A9BB8]">/ 5.00</span></p>
            </div>
            <div className="flex items-center gap-1 text-amber-300">{[1, 2, 3, 4, 5].map((n) => <Star key={n} size={17} fill={score >= n - 0.5 ? "currentColor" : "none"} className={score >= n - 0.5 ? "" : "text-[#34516A]"} />)}</div>
          </div>
          <p className="mt-2 text-[11px] text-[#7A9BB8]">Average of all 14 factor ratings. The overall assessment is selected separately by the evaluator.</p>
        </div>
      </Card>

      <Card className="p-4 sm:p-6">
        <SectionHeading icon={FileText} title="Final Notes" subtitle="Additional notes to be retained with this confidential evaluation." />
        <TextArea rows={4} value={evaluation.finalNotes} onChange={(e) => update("finalNotes", e.target.value)} placeholder="Enter final notes..." />
      </Card>

      <Card className="p-4 sm:p-6">
        <SectionHeading icon={ShieldCheck} title="Head of Department – Signature & Date" subtitle="Digital name entry for the frontend prototype. Signature capture can be added later if required." />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <FieldLabel required>Signature of Head of Department</FieldLabel>
            <TextInput value={evaluation.hodSignature} onChange={(e) => update("hodSignature", e.target.value)} placeholder="Enter HOD name / signature" />
          </div>
          <div>
            <FieldLabel required>Signature Date</FieldLabel>
            <TextInput type="date" value={evaluation.signatureDate} onChange={(e) => update("signatureDate", e.target.value)} />
          </div>
        </div>
      </Card>

      <div className="sticky bottom-3 z-20 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#244663] bg-[#071629]/95 p-3 shadow-2xl backdrop-blur-xl">
        <p className="hidden text-xs text-[#7A9BB8] sm:block">Save your progress as a draft or submit the completed evaluation.</p>
        <div className="ml-auto flex flex-wrap gap-2">
          <Button variant="secondary" onClick={() => onSave({ ...evaluation, overallRating: Number(score.toFixed(2)), status: "Draft" })}><Pencil size={15} /> Save Draft</Button>
          <Button onClick={handleSubmit}><Send size={15} /> Submit Evaluation</Button>
        </div>
      </div>
    </div>
  );
}

function ManagerDashboard({ team, evaluations, onEvaluate, onView }) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [period, setPeriod] = useState("2026");
  const rows = team.filter((employee) => {
    const evaluation = evaluations.find((item) => item.employeeId === employee.id && item.period === period);
    const status = evaluation?.status || "Not Started";
    const matchesSearch = `${employee.name} ${employee.id} ${employee.department} ${employee.designation}`.toLowerCase().includes(search.toLowerCase());
    return matchesSearch && (statusFilter === "All" || status === statusFilter);
  });

  const periodEvaluations = evaluations.filter((item) => item.period === period);
  const submitted = periodEvaluations.filter((item) => item.status === "Submitted").length;
  const drafts = periodEvaluations.filter((item) => item.status === "Draft").length;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <MiniStat title="Team Members" value={team.length} subtitle="Employees reporting to you" icon={Users} tone="blue" />
        <MiniStat title="Submitted" value={submitted} subtitle="Evaluations submitted" icon={CheckCircle2} />
        <MiniStat title="Drafts" value={drafts} subtitle="Saved, not submitted" icon={Pencil} tone="amber" />
        <MiniStat title="Pending" value={Math.max(team.length - submitted - drafts, 0)} subtitle="Yet to be evaluated" icon={Clock3} tone="violet" />
      </div>

      <Card className="p-4 sm:p-6">
        <SectionHeading icon={Users} title="My Team Evaluations" subtitle="Evaluate your direct reports and track their evaluation progress." action={<div className="flex items-center gap-2 rounded-lg border border-[#244663] bg-[#061426] px-3 py-2 text-xs text-[#A9C8DF]"><CalendarDays size={14} /><select value={period} onChange={(e) => setPeriod(e.target.value)} className="bg-transparent outline-none"><option className="bg-[#081a2e]" value="2025">2025</option><option className="bg-[#081a2e]" value="2026">2026</option><option className="bg-[#081a2e]" value="2027">2027</option></select></div>} />
        <div className="mb-4 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6689A5]" />
            <TextInput value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search employee, ID, department..." className="pl-9" />
          </div>
          <div className="flex items-center gap-2">
            <Filter size={15} className="text-[#7A9BB8]" />
            <SelectInput value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="sm:w-44">
              {["All", "Not Started", "Draft", "Submitted"].map((item) => <option className="bg-[#081a2e]" key={item}>{item}</option>)}
            </SelectInput>
          </div>
        </div>
        <div className="space-y-3">
          {rows.map((employee) => {
            const evaluation = evaluations.find((item) => item.employeeId === employee.id && item.period === period);
            const status = evaluation?.status || "Not Started";
            return (
              <div key={employee.id} className="flex flex-col gap-3 rounded-xl border border-[#244663] bg-[#061426]/55 p-3.5 sm:flex-row sm:items-center sm:p-4">
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#3B9EFF]/20 bg-[#155575]/30 text-sm font-bold text-sky-200">{employee.avatar}</div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#F0F7FF]">{employee.name}</p>
                    <p className="mt-0.5 text-xs text-[#7A9BB8]">{employee.designation} · {employee.department}</p>
                    <p className="mt-1 text-[10px] text-[#587B96]">{employee.id}</p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-3 sm:justify-end">
                  {evaluation && <div className="text-right"><p className="text-[10px] uppercase tracking-wider text-[#6689A5]">Average</p><p className="text-sm font-semibold text-white">{formatAverage(evaluation.overallRating || averageRating(evaluation.ratings))}/5</p></div>}
                  <StatusBadge status={status} />
                  {status === "Submitted" ? (
                    <Button variant="secondary" onClick={() => onView(evaluation)}><FileText size={14} /> View</Button>
                  ) : (
                    <Button onClick={() => onEvaluate(employee, evaluation)}>{status === "Draft" ? <Pencil size={14} /> : <Plus size={14} />}{status === "Draft" ? "Continue" : "Evaluate"}</Button>
                  )}
                </div>
              </div>
            );
          })}
          {!rows.length && <div className="rounded-xl border border-dashed border-[#244663] py-12 text-center text-sm text-[#7A9BB8]">No team members match your search or filter.</div>}
        </div>
      </Card>
    </div>
  );
}

function EmployeeEvaluations({ evaluations, onRespond }) {
  const [selected, setSelected] = useState(evaluations[0]?.id || "");
  const [decision, setDecision] = useState("");
  const [remarks, setRemarks] = useState("");
  const current = evaluations.find((item) => item.id === selected) || evaluations[0];

  React.useEffect(() => {
    if (current) {
      setDecision(current.employeeResponse?.decision || "");
      setRemarks(current.employeeResponse?.remarks || "");
    }
  }, [current?.id]);

  if (!current) return <Card className="p-10 text-center"><ClipboardCheck size={32} className="mx-auto mb-3 text-[#5DAEDB]" /><p className="font-semibold text-white">No evaluations available</p><p className="mt-1 text-sm text-[#7A9BB8]">Your submitted performance evaluations will appear here.</p></Card>;

  const avg = current.overallRating || averageRating(current.ratings);
  const responseStatus = current.employeeResponse?.decision === "agree" ? "Agreed" : current.employeeResponse?.decision === "disagree" ? "Disagreed" : "Submitted";

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <MiniStat title="Evaluations Received" value={evaluations.length} subtitle="Submitted by your manager" icon={ClipboardCheck} tone="blue" />
        <MiniStat title="Latest Average" value={`${formatAverage(avg)}/5`} subtitle={current.period} icon={Award} />
        <MiniStat title="Overall Assessment" value={current.overallAssessment || "—"} subtitle="Manager's assessment" icon={Star} tone="violet" />
        <MiniStat title="Your Response" value={responseStatus} subtitle="Acknowledgement status" icon={BadgeCheck} tone={current.employeeResponse?.decision === "disagree" ? "amber" : "emerald"} />
      </div>

      <Card className="p-4 sm:p-6">
        <SectionHeading icon={FileText} title="My Performance Evaluations" subtitle="Review your manager's feedback and acknowledge the submitted evaluation." />
        <div className="mb-5 flex flex-wrap gap-2">
          {evaluations.map((item) => <button key={item.id} onClick={() => setSelected(item.id)} className={cx("rounded-xl border px-3.5 py-2 text-xs font-semibold transition", current.id === item.id ? "border-sky-300/40 bg-[#155575]/30 text-white" : "border-[#244663] bg-[#061426] text-[#8BAAC1] hover:text-white")}>{item.period} · {item.id}</button>)}
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <Detail label="Employee" value={current.employeeName} icon={UserRound} />
          <Detail label="Department" value={current.department} icon={BriefcaseBusiness} />
          <Detail label="Evaluator / Manager" value={current.evaluator} icon={Users} />
          <Detail label="Performance Year" value={current.period} icon={CalendarDays} />
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <Detail label="Average Rating" value={`${formatAverage(avg)} / 5`} icon={Star} />
          <Detail label="Overall Assessment" value={current.overallAssessment} icon={Award} />
          <Detail label="Submitted On" value={current.submittedAt} icon={Clock3} />
        </div>
      </Card>

      <Card className="p-4 sm:p-6">
        <SectionHeading icon={ClipboardList} title="Performance Ratings & Manager Feedback" subtitle="All 14 factors and comments submitted by your manager." />
        <div className="space-y-3">
          {current.ratings.map((item, index) => (
            <div key={item.factor} className="rounded-xl border border-[#244663] bg-[#061426]/55 p-3.5 sm:flex sm:items-start sm:gap-4">
              <div className="flex min-w-0 flex-1 items-start gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#155575]/30 text-xs font-bold text-sky-200">{index + 1}</span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-[#E5F3FC]">{item.factor}</p>
                  <p className="mt-1 text-xs text-[#7A9BB8]">{item.comments || "No comments provided."}</p>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-2 sm:mt-0">
                <div className="flex gap-0.5 text-amber-300">{[1, 2, 3, 4, 5].map((n) => <Star key={n} size={13} fill={item.rating >= n ? "currentColor" : "none"} className={item.rating >= n ? "" : "text-[#34516A]"} />)}</div>
                <span className="text-sm font-bold text-white">{item.rating}/5</span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-4 sm:p-6">
        <SectionHeading icon={MessageSquareText} title="Evaluator's Comments" subtitle="Overall feedback from your manager." />
        <div className="rounded-xl border border-[#244663] bg-[#061426]/60 p-4 text-sm leading-6 text-[#C6D9E8]">{current.evaluatorComments || "No evaluator comments provided."}</div>
        <div className="mt-4">
          <FieldLabel>Final Notes</FieldLabel>
          <div className="rounded-xl border border-[#244663] bg-[#061426]/60 p-4 text-sm leading-6 text-[#C6D9E8]">{current.finalNotes || "—"}</div>
        </div>
      </Card>

      <Card className="p-4 sm:p-6">
        <SectionHeading icon={MessageSquareText} title="Your Acknowledgement" subtitle="You can agree or disagree with the evaluation. Disagreement requires an explanation." />
        {current.employeeResponse?.decision ? (
          <div className={cx("rounded-xl border p-4", current.employeeResponse.decision === "agree" ? "border-emerald-400/20 bg-emerald-400/[0.07]" : "border-amber-400/20 bg-amber-400/[0.07]")}>
            <div className="flex items-center gap-2 text-sm font-semibold text-white">{current.employeeResponse.decision === "agree" ? <CheckCircle2 size={18} className="text-emerald-300" /> : <MessageSquareText size={18} className="text-amber-300" />}{current.employeeResponse.decision === "agree" ? "You agreed with this evaluation" : "You disagreed with this evaluation"}</div>
            {current.employeeResponse.remarks && <p className="mt-2 text-sm text-[#B7CAD9]">{current.employeeResponse.remarks}</p>}
            <p className="mt-2 text-[11px] text-[#7A9BB8]">Response already recorded in this frontend preview.</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button type="button" onClick={() => setDecision("agree")} className={cx("rounded-xl border p-4 text-left transition", decision === "agree" ? "border-emerald-300/40 bg-emerald-400/10" : "border-[#244663] bg-[#061426]/60 hover:border-emerald-400/30")}>
                <div className="flex items-center gap-2 text-sm font-semibold text-white"><CheckCircle2 size={18} className="text-emerald-300" /> I Agree</div>
                <p className="mt-1 text-xs text-[#7A9BB8]">I have reviewed and acknowledge this evaluation.</p>
              </button>
              <button type="button" onClick={() => setDecision("disagree")} className={cx("rounded-xl border p-4 text-left transition", decision === "disagree" ? "border-amber-300/40 bg-amber-400/10" : "border-[#244663] bg-[#061426]/60 hover:border-amber-400/30")}>
                <div className="flex items-center gap-2 text-sm font-semibold text-white"><MessageSquareText size={18} className="text-amber-300" /> I Disagree</div>
                <p className="mt-1 text-xs text-[#7A9BB8]">I would like to provide a response or clarification.</p>
              </button>
            </div>
            {decision && (
              <div className="mt-4">
                <FieldLabel required={decision === "disagree"}>{decision === "disagree" ? "Reason for Disagreement" : "Additional Remarks (Optional)"}</FieldLabel>
                <TextArea rows={4} value={remarks} onChange={(e) => setRemarks(e.target.value)} placeholder={decision === "disagree" ? "Explain which points you disagree with and why..." : "Add an optional acknowledgement note..."} />
                <div className="mt-3 flex justify-end"><Button disabled={decision === "disagree" && !remarks.trim()} onClick={() => onRespond(current.id, { decision, remarks })}><Send size={15} /> Submit Response</Button></div>
              </div>
            )}
          </>
        )}
      </Card>
    </div>
  );
}

function HrOverview({ evaluations }) {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [period, setPeriod] = useState("All");
  const departments = [...new Set(evaluations.map((item) => item.department))];
  const periods = [...new Set(evaluations.map((item) => item.period))];
  const filtered = evaluations.filter((item) =>
    (department === "All" || item.department === department) &&
    (period === "All" || item.period === period) &&
    `${item.employeeName} ${item.employeeId} ${item.evaluator}`.toLowerCase().includes(search.toLowerCase())
  );
  const avg = filtered.length ? filtered.reduce((sum, item) => sum + Number(item.overallRating || averageRating(item.ratings)), 0) / filtered.length : 0;
  const agreed = filtered.filter((item) => item.employeeResponse?.decision === "agree").length;
  const disputed = filtered.filter((item) => item.employeeResponse?.decision === "disagree").length;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <MiniStat title="Total Evaluations" value={filtered.length} subtitle="Matching current filters" icon={ClipboardCheck} tone="blue" />
        <MiniStat title="Average Rating" value={`${formatAverage(avg)}/5`} subtitle="Across filtered evaluations" icon={Star} />
        <MiniStat title="Employee Agreed" value={agreed} subtitle="Acknowledged evaluations" icon={CheckCircle2} />
        <MiniStat title="Disputed" value={disputed} subtitle="Employee disagreed" icon={MessageSquareText} tone="amber" />
      </div>
      <Card className="p-4 sm:p-6">
        <SectionHeading icon={ShieldCheck} title="Organization Evaluations" subtitle="Review submitted employee evaluations across departments." />
        <div className="mb-4 grid grid-cols-1 gap-3 md:grid-cols-3">
          <div className="relative md:col-span-1"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6689A5]" /><TextInput value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search employee or manager..." className="pl-9" /></div>
          <SelectInput value={department} onChange={(e) => setDepartment(e.target.value)}><option value="All" className="bg-[#081a2e]">All Departments</option>{departments.map((item) => <option key={item} className="bg-[#081a2e]">{item}</option>)}</SelectInput>
          <SelectInput value={period} onChange={(e) => setPeriod(e.target.value)}><option value="All" className="bg-[#081a2e]">All Years</option>{periods.map((item) => <option key={item} className="bg-[#081a2e]">{item}</option>)}</SelectInput>
        </div>
        <div className="overflow-x-auto rounded-xl border border-[#244663]">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead className="bg-white/[0.045] text-[10px] uppercase tracking-wider text-[#7A9BB8]">
              <tr>{["Employee", "Department", "Evaluator", "Year", "Average", "Assessment", "Employee Response", "Status"].map((heading) => <th key={heading} className="px-4 py-3 font-semibold">{heading}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-[#244663]/70">
              {filtered.map((item) => (
                <tr key={item.id} className="text-[#C7D9E8] hover:bg-white/[0.025]">
                  <td className="px-4 py-3"><p className="font-semibold text-white">{item.employeeName}</p><p className="mt-0.5 text-[10px] text-[#6689A5]">{item.employeeId}</p></td>
                  <td className="px-4 py-3">{item.department}</td>
                  <td className="px-4 py-3">{item.evaluator}</td>
                  <td className="px-4 py-3">{item.period}</td>
                  <td className="px-4 py-3 font-semibold text-white">{formatAverage(item.overallRating || averageRating(item.ratings))}/5</td>
                  <td className="px-4 py-3">{item.overallAssessment || "—"}</td>
                  <td className="px-4 py-3">{item.employeeResponse?.decision ? <StatusBadge status={item.employeeResponse.decision === "agree" ? "Agreed" : "Disagreed"} /> : <span className="text-xs text-[#7A9BB8]">Awaiting response</span>}</td>
                  <td className="px-4 py-3"><StatusBadge status={item.status} /></td>
                </tr>
              ))}
              {!filtered.length && <tr><td colSpan="8" className="px-4 py-12 text-center text-sm text-[#7A9BB8]">No evaluations found for the selected filters.</td></tr>}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

function EvaluationReadOnly({ evaluation, onBack }) {
  if (!evaluation) return null;
  return (
    <div className="space-y-5">
      <Button variant="ghost" onClick={onBack}><ChevronLeft size={16} /> Back</Button>
      <Card className="p-4 sm:p-6">
        <SectionHeading icon={FileText} title="Evaluation Details" subtitle={`${evaluation.id} · ${evaluation.period}`} action={<StatusBadge status={evaluation.status} />} />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <Detail label="Employee" value={evaluation.employeeName} icon={UserRound} />
          <Detail label="Department" value={evaluation.department} icon={BriefcaseBusiness} />
          <Detail label="Evaluator" value={evaluation.evaluator} icon={Users} />
          <Detail label="Overall Rating" value={`${formatAverage(evaluation.overallRating || averageRating(evaluation.ratings))}/5`} icon={Star} />
        </div>
      </Card>
      <Card className="p-4 sm:p-6">
        <SectionHeading icon={ClipboardList} title="Performance Factors" subtitle="Ratings and comments recorded by the evaluator." />
        <div className="space-y-2">{evaluation.ratings.map((item, index) => <div key={item.factor} className="grid grid-cols-1 gap-2 rounded-xl border border-[#244663] bg-[#061426]/60 p-3 sm:grid-cols-[minmax(0,1fr)_90px]"><div><p className="text-sm font-semibold text-white">{index + 1}. {item.factor}</p><p className="mt-1 text-xs text-[#7A9BB8]">{item.comments}</p></div><p className="text-sm font-bold text-sky-200 sm:text-right">{item.rating}/5</p></div>)}</div>
      </Card>
      <Card className="p-4 sm:p-6"><SectionHeading icon={MessageSquareText} title="Evaluator's Comments" subtitle="Overall feedback." /><p className="whitespace-pre-wrap text-sm leading-6 text-[#C7D9E8]">{evaluation.evaluatorComments}</p></Card>
      <Card className="p-4 sm:p-6"><SectionHeading icon={Award} title="Overall Assessment & Final Notes" subtitle="Final evaluation outcome." /><p className="text-sm font-semibold text-white">{evaluation.overallAssessment}</p><p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-[#C7D9E8]">{evaluation.finalNotes}</p></Card>
    </div>
  );
}

export default function MyEvaluation({ role = "manager" }) {
  const [activeRole, setActiveRole] = useState(role);
  const [team, setTeam] = useState(INITIAL_TEAM);
  const [evaluations, setEvaluations] = useState(INITIAL_EVALUATIONS);
  const [editing, setEditing] = useState(null);
  const [viewing, setViewing] = useState(null);
  const [toast, setToast] = useState("");

  const notify = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2800);
  };

  const saveDraft = (evaluation) => {
    setEvaluations((current) => {
      const exists = current.some((item) => item.employeeId === evaluation.employeeId && item.period === evaluation.period);
      return exists ? current.map((item) => item.employeeId === evaluation.employeeId && item.period === evaluation.period ? evaluation : item) : [...current, evaluation];
    });
    setEditing(null);
    notify("Evaluation draft saved locally.");
  };

  const submitEvaluation = (evaluation) => {
    setEvaluations((current) => {
      const exists = current.some((item) => item.employeeId === evaluation.employeeId && item.period === evaluation.period);
      return exists ? current.map((item) => item.employeeId === evaluation.employeeId && item.period === evaluation.period ? evaluation : item) : [...current, evaluation];
    });
    setTeam((current) => current.map((item) => item.id === evaluation.employeeId ? { ...item, status: "Submitted" } : item));
    setEditing(null);
    notify("Evaluation submitted in this frontend preview.");
  };

  const respond = (id, response) => {
    setEvaluations((current) => current.map((item) => item.id === id ? { ...item, employeeResponse: { ...response, respondedAt: new Date().toISOString() } } : item));
    notify("Your response has been recorded locally.");
  };

  const roleOptions = [
    { value: "manager", label: "Manager View" },
    { value: "employee", label: "Employee View" },
    { value: "hr", label: "HR View" },
    { value: "ceo", label: "CEO View" },
  ];

  const activeTitle = activeRole === "manager" ? "Team Evaluations" : activeRole === "employee" ? "My Evaluations" : "Evaluation Overview";
  const activeSubtitle = activeRole === "manager" ? "Manage and submit performance evaluations for your direct reports." : activeRole === "employee" ? "Review your performance feedback and submit your acknowledgement." : "Organization-wide performance evaluation records and employee responses.";

  return (
    <div className="min-h-screen bg-[#071629] p-3 text-white sm:p-5 lg:p-7">
      <div className="mx-auto max-w-[1500px] space-y-5">
        {!editing && !viewing && (
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <div className="mb-2 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#5DAEDB]"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> HR Management System</div>
              <h1 className="text-2xl font-bold tracking-tight text-[#F0F7FF] sm:text-3xl">{activeTitle}</h1>
              <p className="mt-1.5 max-w-2xl text-sm text-[#7A9BB8]">{activeSubtitle}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#6689A5]">Preview role</span>
              <SelectInput value={activeRole} onChange={(e) => setActiveRole(e.target.value)} className="w-auto min-w-40">
                {roleOptions.map((item) => <option key={item.value} value={item.value} className="bg-[#081a2e]">{item.label}</option>)}
              </SelectInput>
            </div>
          </div>
        )}

        {editing && (
          <EvaluationForm
            key={`${editing.employee.id}-${editing.evaluation?.period || "new"}`}
            employee={editing.employee}
            initialEvaluation={editing.evaluation}
            onBack={() => setEditing(null)}
            onSave={saveDraft}
            onSubmit={submitEvaluation}
          />
        )}

        {!editing && viewing && <EvaluationReadOnly evaluation={viewing} onBack={() => setViewing(null)} />}

        {!editing && !viewing && activeRole === "manager" && (
          <ManagerDashboard
            team={team}
            evaluations={evaluations}
            onEvaluate={(employee, evaluation) => setEditing({ employee, evaluation })}
            onView={(evaluation) => setViewing(evaluation)}
          />
        )}

        {!editing && !viewing && activeRole === "employee" && (
          <EmployeeEvaluations evaluations={evaluations.filter((item) => item.status === "Submitted")} onRespond={respond} />
        )}

        {!editing && !viewing && (activeRole === "hr" || activeRole === "ceo") && <HrOverview evaluations={evaluations} />}

        {!editing && !viewing && (
          <p className="pt-2 text-center text-[10px] text-[#587B96]">Frontend preview only · Sample data is stored in component state and resets on page refresh.</p>
        )}
      </div>

      {toast && <div className="fixed bottom-5 right-5 z-50 flex max-w-[calc(100vw-2rem)] items-center gap-2 rounded-xl border border-emerald-400/20 bg-[#0B2B2A] px-4 py-3 text-sm font-medium text-emerald-200 shadow-2xl"><CheckCircle2 size={17} />{toast}</div>}
    </div>
  );
}
