import { useEffect, useMemo, useState } from "react";
import {
  Award,
  BadgeCheck,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ClipboardCheck,
  ClipboardList,
  Clock3,
  FileText,
  LockKeyhole,
  MessageSquareText,
  Percent,
  Send,
  ShieldCheck,
  Star,
  UserRound,
  Users,
  X,
} from "lucide-react";
import SectionCardHeader from "../../components/SectionCardHeader";
import MiniStat from "../../components/MiniStat";
import DetailItem from "../../components/DetailItem";
import { FACTORS, RATING_SCALE } from "./constant";
import { useSelector } from "react-redux";
import { useMutation } from "@tanstack/react-query";
import apis from "../../apis";
import { toast } from "react-toastify";
import { getAvatarData } from "../../utils/helper";
import EvaluationFormSkeleton from "./skeleton/EvaluationFormSkeleton";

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

const StatusBadge = ({ status }) => {
  const submitted = status === "Submitted";
  return (
    <span className={cx(
      "inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-semibold",
      submitted
        ? "border-sky-400/20 bg-sky-400/10 text-sky-300"
        : "border-slate-400/20 bg-slate-400/10 text-slate-300"
    )}>
      {status}
    </span>
  );
};

const Button = ({ children, variant = "primary", className = "", ...props }) => {
  const variants = {
    primary: "bg-gradient-to-r from-[#155575] to-[#0E3D56] text-white shadow-lg shadow-sky-950/20 hover:brightness-110",
    secondary: "border border-blue-300/15 bg-white/[0.05] text-[#B9DDF5] hover:bg-white/10",
    ghost: "border border-[#244663] text-[#A9C8DF] hover:bg-white/[0.05]",
  };
  return (
    <button {...props} className={cx(
      "inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-40",
      variants[variant], className
    )}>
      {children}
    </button>
  );
};

const FieldLabel = ({ children, required = false }) => (
  <label className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#7A9BB8]">
    {children}{required && <span className="ml-1 text-rose-300">*</span>}
  </label>
);

const inputClass = "w-full rounded-xl border border-[#244663] bg-[#061426]/80 px-3.5 py-3 text-sm text-[#F0F7FF] outline-none transition placeholder:text-slate-600 focus:border-[#3989B8] focus:ring-2 focus:ring-sky-500/10";
const TextInput = (props) => <input {...props} className={cx(inputClass, props.className)} />;
const TextArea = (props) => <textarea {...props} className={cx(inputClass, "resize-y", props.className)} />;
const SelectInput = ({ children, ...props }) => <select {...props} className={`${inputClass} cursor-pointer`}>{children}</select>;

const averageRating = (ratings = []) => {
  const values = ratings.map(({ rating }) => Number(rating)).filter((value) => value >= 1 && value <= 5);
  return values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : 0;
};
const formatAverage = (value) => value ? value.toFixed(2) : "—";

const RatingPicker = ({ value, onChange }) => (
  <div className="flex flex-wrap items-center gap-1.5">
    {[1, 2, 3, 4, 5].map((rating) => (
      <button
        key={rating}
        type="button"
        onClick={() => onChange(rating)}
        aria-label={`Rate ${rating} out of 5`}
        className={cx(
          "flex h-9 w-9 items-center justify-center rounded-lg border text-sm font-semibold transition cursor-pointer",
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

const getCurrentQuarter = () => Math.floor(new Date().getMonth() / 3) + 1;

const buildEvaluation = (employee, evaluatorId, year, quarter) => ({
  id: `LOCAL-${Date.now()}`,
  employeeId: employee._id,
  employeeName: employee.name,
  designation: employee.designation,
  department: employee.department._id,
  evaluator: evaluatorId,
  year: Number(year),
  quarter: Number(quarter),
  status: "Submitted",
  submittedAt: new Date().toISOString(),
  ratings: FACTORS.map((factor) => ({ factor, rating: 0, comments: "" })),
  evaluatorComments: "",
  overallAssessment: "",
  finalNotes: "",
  // hodSignature: "Muhammad Bilal",
  // signatureDate: new Date().toISOString().slice(0, 10),
  employeeResponse: { remarks: false },
  salaryIncrement: {
    recommended: null,
    percentage: null,
    remarks: "",
  },
});

function EvaluationFormFields({ employee, evaluatorId, onBack, onSubmit, onLoadingSubmit }) {
  const [evaluation, setEvaluation] = useState(() =>
    buildEvaluation(employee, evaluatorId, new Date().getFullYear(), getCurrentQuarter())
  );
  const score = useMemo(() => averageRating(evaluation.ratings), [evaluation.ratings]);
  const ratedCount = evaluation.ratings.filter((item) => item.rating >= 1 && item.rating <= 5).length;
  const completedComments = evaluation.ratings.filter((item) => item.comments.trim()).length;

  const updateRating = (index, rating) => setEvaluation((current) => ({
    ...current,
    ratings: current.ratings.map((item, i) => i === index ? { ...item, rating } : item),
  }));
  const updateComment = (index, comments) => setEvaluation((current) => ({
    ...current,
    ratings: current.ratings.map((item, i) => i === index ? { ...item, comments } : item),
  }));
  const update = (key, value) => setEvaluation((current) => ({ ...current, [key]: value }));

  const validate = () => {
    if (ratedCount !== FACTORS.length) return `Please rate all ${FACTORS.length} performance factors.`;
    if (completedComments !== FACTORS.length) return "Please fill in comments for every performance factor.";
    if (!evaluation.evaluatorComments.trim()) return "Evaluator's comments are required.";
    if (!evaluation.overallAssessment) return "Please select an overall assessment.";
    if (evaluation.salaryIncrement.recommended === null) {
      return "Please select whether a salary increment is recommended.";
    }
    if (evaluation.salaryIncrement.recommended && !evaluation.salaryIncrement.percentage) {
      return "Please select a recommended salary increment percentage.";
    }
    if (!evaluation.finalNotes.trim()) return "Final notes are required.";
    // if (!evaluation.hodSignature.trim() || !evaluation.signatureDate) return "HOD signature and date are required.";
    return "";
  };

  const handleSubmit = () => {
    const validationError = validate();
    if (validationError) {
      toast.error(validationError)
      return;
    }
    onSubmit({
      ...evaluation,
      overallRating: Number(score.toFixed(2)),
      status: "submitted",
      submittedAt: new Date().toISOString(),
    });
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button variant="ghost" onClick={onBack}><ChevronLeft size={16} /> Back to Team</Button>
        {/* <span className="text-xs text-[#7A9BB8]">HRD-EPE/23 · Private / Confidential</span> */}
      </div>

      <SectionCardHeader icon={ClipboardCheck} title="Employee Performance Evaluation" subtitle="Confidential · Department Head Evaluation" section="employeePerformanceEvaluation" hidden>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5">
          <DetailItem label="Employee ID" value={employee.empPrefix} icon={BadgeCheck} />
          <DetailItem label="Employee Name" value={employee.name} icon={UserRound} />
          <DetailItem label="Department" value={employee.department.name} icon={BriefcaseBusiness} />
          <div>
            <FieldLabel required>Performance Year</FieldLabel>
            <SelectInput
              value={evaluation.year}
              onChange={(e) => update("year", Number(e.target.value))}
            >
              {[2025, 2026, 2027, 2028].map((year) => (
                <option key={year} value={year}>{year}</option>
              ))}
            </SelectInput>
          </div>
          <div>
            <FieldLabel required>Evaluation Quarter</FieldLabel>
            <SelectInput
              value={evaluation.quarter}
              onChange={(e) => update("quarter", Number(e.target.value))}
            >
              <option value={1}>Q1 (Jan – Mar)</option>
              <option value={2}>Q2 (Apr – Jun)</option>
              <option value={3}>Q3 (Jul – Sep)</option>
              <option value={4}>Q4 (Oct – Dec)</option>
            </SelectInput>
          </div>
        </div>
      </SectionCardHeader>

      <SectionCardHeader
        icon={ShieldCheck}
        title="Confidentiality & Honest Feedback"
        subtitle="Your feedback is valuable. Please evaluate openly, honestly, and without hesitation."
        section="confidentialityNotice"
      >
        <div className="mt-4 rounded-xl border border-emerald-400/20 bg-emerald-400/[0.06] p-4">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-400/10">
              <LockKeyhole size={19} className="text-emerald-300" />
            </div>

            <div>
              <p className="text-sm font-semibold text-[#DDF2FF]">
                Your Feedback Is Confidential
              </p>

              <p className="mt-2 text-xs leading-relaxed text-white">
                All ratings, comments, and feedback you provide in this evaluation
                will remain confidential. Your responses will only be accessible
                to authorized senior management, including the CEO and other
                designated higher-level authorities.
              </p>

              <p className="mt-3 text-xs leading-relaxed text-white">
                Your feedback will not be shared with the employee being evaluated
                or other employees. You can express your genuine opinions without
                fear of judgment or personal consequences.
              </p>

              <div className="mt-3 flex items-start gap-2 border-t border-emerald-400/15 pt-3">
                <ShieldCheck size={15} className="mt-0.5 shrink-0 text-emerald-300" />
                <p className="text-[11px] font-medium leading-relaxed text-emerald-200">
                  Be fair, constructive, and honest. Your feedback helps us build
                  a transparent and better workplace.
                </p>
              </div>
            </div>
          </div>
        </div>
      </SectionCardHeader>

      <SectionCardHeader icon={Star} title="Rating Guidelines" subtitle="Select one rating from 1 to 5 for every performance factor." section="ratingGuidelines" hidden>
        <RatingLegend />
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-sky-400/15 bg-sky-400/[0.06] p-3.5">
          <div>
            <p className="text-sm font-semibold text-[#DDF2FF]">Evaluation completion</p>
            <p className="mt-1 text-xs text-[#7A9BB8]">{ratedCount}/{FACTORS.length} ratings · {completedComments}/{FACTORS.length} comments</p>
          </div>
          <div className="min-w-32 flex-1 sm:max-w-56">
            <div className="h-2 overflow-hidden rounded-full bg-[#061426]">
              <div className="h-full rounded-full bg-gradient-to-r from-[#155575] to-[#55B9E8] transition-all" style={{ width: `${((ratedCount + completedComments) / (FACTORS.length * 2)) * 100}%` }} />
            </div>
          </div>
          <div className="text-right">
            <p className="text-[10px] uppercase tracking-wider text-[#7A9BB8]">Current average</p>
            <p className="text-xl font-bold text-white">{formatAverage(score)} <span className="text-xs font-medium text-[#7A9BB8]">/ 5</span></p>
          </div>
        </div>
      </SectionCardHeader>

      <Card className="overflow-hidden">
        <div className="p-4 pb-0 sm:p-6 sm:pb-0">
          <SectionHeading icon={ClipboardList} title="Performance Evaluation" subtitle="All ratings and comments are required before submission." />
        </div>
        <div className="space-y-3 p-4 pt-0 sm:p-6 sm:pt-0">
          {evaluation.ratings.map((item, index) => (
            <div key={item.factor} className="rounded-xl border border-[#244663] bg-[#061426]/55 p-3.5 sm:p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex min-w-0 items-start gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#2D6688] bg-[#155575]/30 text-xs font-bold text-sky-200">{index + 1}</span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#E5F3FC]">{item.factor}</p>
                    <p className="mt-1 text-[11px] text-[#7A9BB8]">{item.rating ? RATING_SCALE[item.rating - 1]?.title : "Rating not selected"}</p>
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

      <SectionCardHeader icon={MessageSquareText} title="Evaluator's Comments" subtitle="Overall observations and feedback from the Head of Department." section="evaluatorComments" hidden>
        <TextArea rows={4} value={evaluation.evaluatorComments} onChange={(e) => update("evaluatorComments", e.target.value)} placeholder="Write the evaluator's overall comments..." />
      </SectionCardHeader>

      <SectionCardHeader icon={Award} title="Overall Assessment of Employee for This Year" subtitle="Select the overall performance category." section="overallAssessment" hidden>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {["Excellent", "Good", "Satisfactory", "Inadequate"].map((assessment) => (
            <button key={assessment} type="button" onClick={() => update("overallAssessment", assessment)} className={cx(
              "rounded-xl border p-4 text-left transition cursor-pointer",
              evaluation.overallAssessment === assessment
                ? "border-sky-300/50 bg-[#155575]/30 text-white"
                : "border-[#244663] bg-[#061426]/60 text-[#A8C3D8] hover:border-sky-400/40"
            )}>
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
            <div className="flex items-center gap-1 text-amber-300">
              {[1, 2, 3, 4, 5].map((n) => <Star key={n} size={17} fill={score >= n - 0.5 ? "currentColor" : "none"} className={score >= n - 0.5 ? "" : "text-[#34516A]"} />)}
            </div>
          </div>
          <p className="mt-2 text-[11px] text-[#7A9BB8]">Average of all {FACTORS.length} performance factor ratings.</p>
        </div>
      </SectionCardHeader>

      <SectionCardHeader
        icon={Percent}
        title="Salary Increment Recommendation"
        subtitle="Recommend whether the employee should receive a salary increment based on this performance evaluation."
        section="salaryIncrement"
        hidden
      >
        <div className="space-y-4">
          <div>
            <FieldLabel required>Is a salary increment recommended?</FieldLabel>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setEvaluation((current) => ({
                  ...current,
                  salaryIncrement: {
                    ...current.salaryIncrement,
                    recommended: true,
                  },
                }))}
                className={cx(
                  "rounded-xl border p-4 text-left transition cursor-pointer",
                  evaluation.salaryIncrement.recommended === true
                    ? "border-emerald-400/50 bg-emerald-400/10 text-emerald-200"
                    : "border-[#244663] bg-[#061426]/60 text-[#A8C3D8] hover:border-emerald-400/40"
                )}
              >
                <span className="block text-sm font-semibold">Yes, recommend increment</span>
                <span className="mt-1 block text-xs opacity-75">Select a proposed increment percentage.</span>
              </button>

              <button
                type="button"
                onClick={() => setEvaluation((current) => ({
                  ...current,
                  salaryIncrement: {
                    ...current.salaryIncrement,
                    recommended: false,
                    percentage: null,
                  },
                }))}
                className={cx(
                  "rounded-xl border p-4 text-left transition cursor-pointer",
                  evaluation.salaryIncrement.recommended === false
                    ? "border-rose-400/50 bg-rose-400/10 text-rose-200"
                    : "border-[#244663] bg-[#061426]/60 text-[#A8C3D8] hover:border-rose-400/40"
                )}
              >
                <span className="block text-sm font-semibold">No increment recommended</span>
                <span className="mt-1 block text-xs opacity-75">Keep the employee's current salary unchanged.</span>
              </button>
            </div>
          </div>

          {evaluation.salaryIncrement.recommended === true && (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <FieldLabel required>Recommended Increment</FieldLabel>
                <SelectInput
                  value={evaluation.salaryIncrement.percentage ?? ""}
                  onChange={(e) => setEvaluation((current) => ({
                    ...current,
                    salaryIncrement: {
                      ...current.salaryIncrement,
                      percentage: e.target.value ? Number(e.target.value) : null,
                    },
                  }))}
                >
                  <option value="">Select increment percentage</option>
                  {[2, 4, 6, 8].map((percentage) => (
                    <option key={percentage} value={percentage}>{percentage}%</option>
                  ))}
                </SelectInput>
              </div>
              <div>
                <FieldLabel>Recommendation Remarks</FieldLabel>
                <TextInput
                  value={evaluation.salaryIncrement.remarks}
                  onChange={(e) => setEvaluation((current) => ({
                    ...current,
                    salaryIncrement: {
                      ...current.salaryIncrement,
                      remarks: e.target.value,
                    },
                  }))}
                  placeholder="Reason for recommending this increment..."
                />
              </div>
            </div>
          )}

          {evaluation.salaryIncrement.recommended === false && (
            <div>
              <FieldLabel>Reason (optional)</FieldLabel>
              <TextArea
                rows={2}
                value={evaluation.salaryIncrement.remarks}
                onChange={(e) => setEvaluation((current) => ({
                  ...current,
                  salaryIncrement: {
                    ...current.salaryIncrement,
                    remarks: e.target.value,
                  },
                }))}
                placeholder="Add a reason if no increment is recommended..."
              />
            </div>
          )}
        </div>
      </SectionCardHeader>

      <SectionCardHeader icon={FileText} title="Final Notes" subtitle="Additional notes to be retained with this confidential evaluation." section="finalNotes" hidden>
        <TextArea rows={3} value={evaluation.finalNotes} onChange={(e) => update("finalNotes", e.target.value)} placeholder="Enter final notes..." />
      </SectionCardHeader>

      {/* <SectionCardHeader icon={ShieldCheck} title="Head of Department – Signature & Date" subtitle="Enter the department head's name and signature date." section="hodSignature" hidden>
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
      </SectionCardHeader> */}

      <div className="sticky bottom-3 z-20 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#244663] bg-[#071629]/95 p-3 shadow-2xl backdrop-blur-xl">
        <p className="hidden text-xs text-[#7A9BB8] sm:block">Complete all required fields and submit the evaluation.</p>
        <div className="ml-auto flex flex-wrap gap-2">
          {onLoadingSubmit ? null : <Button variant="secondary" onClick={onBack}><X size={15} /> Cancel</Button>}
          <Button onClick={handleSubmit} disabled={onLoadingSubmit}><Send size={15} /> {`${onLoadingSubmit ? 'Submitting...' : 'Submit Evaluation'}`}</Button>
        </div>
      </div>
    </div>
  );
}

function ManagerDashboard({ team, onEvaluate }) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [year, setYear] = useState(new Date().getFullYear());
  const [quarter, setQuarter] = useState(getCurrentQuarter());
  const periodEvaluations = [];
  const submittedIds = new Set(periodEvaluations.map((item) => item.employeeId));
  const submitted = team.filter((employee) => employee?.isEvaluated).length;

  const rows = team.filter((employee) => {
    const isSubmitted = submittedIds.has(employee._id);
    const status = isSubmitted ? "Submitted" : "Not Started";
    const matchesSearch = `${employee.name} ${employee._id} ${employee.department.name} ${employee.designation}`.toLowerCase().includes(search.toLowerCase());
    return matchesSearch && (statusFilter === "All" || status === statusFilter);
  });

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        <MiniStat
          title="Team Members"
          value={team.length}
          subtitle="Employees reporting to you"
          icon={Users}
          tone="border-sky-400/20 bg-sky-400/10 text-sky-300"
        />
        <MiniStat
          title="Submitted"
          value={submitted}
          subtitle="Evaluations submitted"
          icon={ClipboardCheck}
          tone="border-emerald-400/20 bg-emerald-400/10 text-emerald-300"
        />
        <MiniStat
          title="Pending"
          value={Math.max(team.length - submitted, 0)}
          subtitle="Yet to be evaluated"
          icon={Clock3}
          tone="border-amber-400/20 bg-amber-400/10 text-amber-300"
        />
      </div>

      <Card className="p-4 sm:p-6">
        <SectionHeading
          icon={Users}
          title="My Team Evaluations"
          subtitle="Evaluate your direct reports and track their evaluation progress."
        // action={(
        //   <div className="flex flex-wrap items-center gap-2 rounded-lg border border-[#244663] bg-[#061426] px-3 py-2 text-xs text-[#A9C8DF]">
        //     <CalendarDays size={14} />
        //     <select value={year} onChange={(e) => setYear(Number(e.target.value))} className="bg-transparent outline-none">
        //       {[2025, 2026, 2027, 2028].map((item) => (
        //         <option className="bg-[#081a2e]" key={item} value={item}>{item}</option>
        //       ))}
        //     </select>
        //     <select value={quarter} onChange={(e) => setQuarter(Number(e.target.value))} className="bg-transparent outline-none">
        //       <option className="bg-[#081a2e]" value={1}>Q1</option>
        //       <option className="bg-[#081a2e]" value={2}>Q2</option>
        //       <option className="bg-[#081a2e]" value={3}>Q3</option>
        //       <option className="bg-[#081a2e]" value={4}>Q4</option>
        //     </select>
        //   </div>
        // )}
        />
        {/* <div className="mb-4 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6689A5]" />
            <TextInput value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search employee, ID, department..." className="pl-9" />
          </div>
          <div className="flex items-center gap-2">
            <Filter size={15} className="text-[#7A9BB8]" />
            <SelectInput value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="sm:w-44">
              {["All", "Not Started", "Submitted"].map((item) => <option className="bg-[#081a2e]" key={item} value={item}>{item}</option>)}
            </SelectInput>
          </div>
        </div> */}

        <div className="space-y-3">
          {rows.map((employee) => {
            const evaluation = periodEvaluations.find((item) => item.employeeId === employee._id);
            const status = employee?.isEvaluated ? "Submitted" : "Not Started";
            return (
              <div key={employee._id} className="flex flex-col gap-3 rounded-xl border border-[#244663] bg-[#061426]/60 p-3.5 sm:flex-row sm:items-center sm:p-4">
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  {
                    employee?.profilePhotoUrl && employee?.profilePhotoUrl?.url != "" ?
                      <img src={employee?.profilePhotoUrl?.url} className="rounded-xl h-11 w-12 shadow-lg shadow-black/20 transition-transform duration-200 group-hover:scale-105 border border-white/10" />
                      : <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#3B9EFF]/20 text-sm font-bold"
                        style={{
                          backgroundColor: getAvatarData(
                            employee?.name || ""
                          ).color
                        }}
                      >
                        {getAvatarData(employee.name || "").initials}
                      </div>
                  }
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#F0F7FF]">{employee.name}</p>
                    <p className="mt-0.5 text-xs text-[#7A9BB8] capitalize">{employee.designation} · {employee.department.name}</p>
                    <p className="mt-1 text-[10px] text-[#587B96]">{employee.empPrefix}</p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-3 sm:justify-end">
                  {evaluation && (
                    <div className="text-right">
                      <p className="text-[10px] uppercase tracking-wider text-[#6689A5]">Average</p>
                      <p className="text-sm font-semibold text-white">{formatAverage(evaluation.overallRating || averageRating(evaluation.ratings))}/5</p>
                    </div>
                  )}
                  <StatusBadge status={status} />
                  {employee?.isEvaluated ? (
                    <Button variant="secondary" disabled><CheckCircle2 size={14} /> Submitted</Button>
                  ) : (
                    <Button onClick={() => onEvaluate(employee)}><ClipboardCheck size={14} /> Evaluate</Button>
                  )}
                </div>
              </div>
            );
          })}
          {/* {true && <div className="rounded-xl border border-dashed border-[#244663] py-12 text-center text-sm text-[#7A9BB8]">No team members match your search or filter.</div>} */}

          <div className="mt-4 rounded-xl border border-emerald-400/20 bg-emerald-400/[0.06] p-4">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-400/10">
                <LockKeyhole size={19} className="text-emerald-300" />
              </div>

              <div>
                <p className="text-sm font-semibold text-[#DDF2FF]">
                  Confidentiality & Honest Feedback
                </p>

                <p className="mt-2 text-xs leading-relaxed text-white">
                  All ratings, comments, and feedback you provide will remain confidential
                  and accessible only to authorized senior management, including the CEO
                  and other designated higher-level authorities.
                </p>

                <p className="mt-2 text-xs leading-relaxed text-white">
                  Your feedback will not be shared with the employees being evaluated
                  or other employees. Please provide honest and unbiased feedback
                  without fear of judgment or personal consequences.
                </p>

                <div className="mt-3 flex items-center gap-2 border-t border-emerald-400/15 pt-3">
                  <ShieldCheck size={15} className="shrink-0 text-emerald-300" />
                  <p className="text-[11px] font-medium text-emerald-200">
                    Your honest feedback helps create a fair and transparent workplace.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </Card>
    </div>
  );
}

export default function EvaluationForm() {
  const { user } = useSelector((state) => state.auth);
  const [team, setTeam] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  const [id, setId] = useState(user?.employeeId?._id);

  const { mutate: evaluationForm, isPending: isEvaluationFormSub } = useMutation({
    mutationFn: (body) => apis.evaluationForm(body),
    onError: (error) => {
      toast.error(error);
      setSelectedEmployee(null);
      fetchEmployeeByManager();
    },
    onSuccess: ({ data }) => {
      toast.success(data.data.message);
      setSelectedEmployee(null);
      fetchEmployeeByManager();
    },
  });

  const submitEvaluation = (evaluation) => {
    evaluationForm(evaluation)
  };

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long", month: "long", day: "numeric", year: "numeric",
  });

  const { mutate: fetchEmployeeByManager, isPending } = useMutation({
    mutationFn: () => apis.fetchEmployeeByManager(id),
    onError: (error) => {
      console.error("this is fetch employee by manager error", error);
    },
    onSuccess: ({ data }) => {
      // setEvaluations(data.data.filter((item) => item.status === "Submitted"))
      setTeam(data.data)
    },
  });

  useEffect(() => {
    if (id) {
      fetchEmployeeByManager();
    }
  }, [id])

  return (
    <div className="min-h-full space-y-5 text-slate-100">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center" data-aos="fade-down" data-aos-offset="40" data-aos-delay="50" data-aos-duration="700">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-sky-400">
            <span className="h-1.5 w-1.5 rounded-full bg-sky-400 shadow-[0_0_10px_#3b9eff]" />
            Employee Portal
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">Evaluation Form</h1>
          <p className="mt-1.5 text-sm text-slate-400">Evaluate your team members and submit their performance assessments.</p>
        </div>
        <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-[#244663] bg-[#0a1e33] px-3.5 py-2.5 text-sm text-slate-300">
          <CalendarDays size={16} className="text-sky-400" />{today}
        </div>
      </div>

      {selectedEmployee ? (
        <EvaluationFormFields
          key={selectedEmployee.id}
          employee={selectedEmployee}
          evaluatorId={id}
          onBack={() => setSelectedEmployee(null)}
          onSubmit={submitEvaluation}
          onLoadingSubmit={isEvaluationFormSub}
        />
      ) : isPending ? (
        <EvaluationFormSkeleton view="dashboard" />
      ) : (
        <ManagerDashboard team={team} onEvaluate={setSelectedEmployee} />
      )}
    </div>
  );
}
