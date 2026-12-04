import { useEffect, useState } from "react";
import { useSelector } from 'react-redux';
import {
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  Clock3,
  FileText,
  LockKeyhole,
  MessageSquareText,
  Send,
  ShieldCheck,
  UserRound,
  Users
} from "lucide-react";
import DetailItem from "../../components/DetailItem";
import SectionCardHeader from "../../components/SectionCardHeader";
import apis from "../../apis";
import { useMutation } from "@tanstack/react-query";
import { formatDate1, formatLabel } from "../../utils/helper";
import { toast } from "react-toastify";
import MyEvaluationSkeleton from "./skeleton/MyEvaluationSkeleton";

const cx = (...classes) => classes.filter(Boolean).join(" ");

const FieldLabel = ({ children, required = false }) => (
  <label className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#7A9BB8]">
    {children}{required && <span className="ml-1 text-rose-300">*</span>}
  </label>
);

const getYear = (evaluation) =>
  Number(evaluation.year || String(evaluation.period || "").slice(0, 4));

const getQuarter = (quarter) => `Q${quarter}`;

const getQuarterMonths = (quarter) => ({
  1: "January – March",
  2: "April – June",
  3: "July – September",
  4: "October – December",
}[quarter] || "—");

const TextArea = ({ className = "", ...props }) => (
  <textarea
    {...props}
    className={cx(
      "w-full resize-y rounded-xl border border-[#244663] bg-[#061426]/80 px-3.5 py-3 text-sm text-[#F0F7FF] outline-none transition placeholder:text-slate-600 focus:border-[#3989B8] focus:ring-2 focus:ring-sky-500/10",
      className
    )}
  />
);

function EmployeeEvaluations({ evaluations, onRespond, isUpdating, updateComment, comments, errors }) {
  const current = evaluations[0];
  if (!current) {
    return (
      <div className="rounded-2xl border border-[#1b3b5b] bg-[#081a2e] p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[#3B9EFF]/20 bg-[#155575]/25 text-[#75C8F5]">
          <ClipboardCheck size={22} />
        </div>
        <h3 className="mt-4 text-base font-semibold text-white">No Evaluation Available</h3>
        <p className="mt-1 text-sm text-[#7A9BB8]">
          Your manager has not submitted a performance evaluation yet.
        </p>
      </div>
    );
  }

  const evaluationId = current.id || current._id;
  const year = getYear(current);
  const quarter = Number(current.quarter);

  return (
    <div className="space-y-5">
      <SectionCardHeader
        icon={FileText}
        title="My Performance Evaluations"
        subtitle="Review your manager's feedback and acknowledge each quarterly evaluation."
        section="performanceEvaluations"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          <DetailItem label="Employee" value={current.employeeId.name || "—"} icon={UserRound} />
          <DetailItem label="Department" value={current.department.name || "—"} icon={BriefcaseBusiness} />
          <DetailItem label="Evaluator / Manager" value={current.evaluator.name || "—"} icon={Users} />
          <DetailItem
            label="Evaluation Period"
            value={`${year || "—"} • ${getQuarter(quarter)} (${getQuarterMonths(quarter)})`}
            icon={CalendarDays}
          />
          <DetailItem label="Current Salary" value={current.employeeId.salary} icon={Users} />
          <DetailItem label="Your Evaluator Submitted On" value={formatDate1(current.submittedAt) || "—"} icon={Clock3} />
          {
            current.employeeResponse.remarks && <DetailItem label="Your Self-Evaluation Submitted On" value={formatDate1(current.employeeResponse.respondedAt) || "—"} icon={Clock3} />
          }
        </div>
        <div className="mt-4 rounded-xl border border-emerald-400/20 bg-emerald-400/[0.06] p-4">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-400/10">
              <LockKeyhole size={19} className="text-emerald-300" />
            </div>

            <div>
              <p className="text-sm font-semibold text-[#DDF2FF]">
                Confidentiality & Honest Self-Evaluation
              </p>

              <p className="mt-2 text-xs leading-relaxed text-white">
                Your self-evaluation, comments, and feedback will remain confidential
                and accessible only to authorized senior management, including the CEO
                and other designated higher-level authorities.
              </p>

              <p className="mt-2 text-xs leading-relaxed text-white">
                Your responses will not be shared with your direct manager or other
                employees. Feel free to express your genuine thoughts, achievements,
                challenges, and areas for improvement without fear or hesitation.
              </p>

              <div className="mt-3 flex items-center gap-2 border-t border-emerald-400/15 pt-3">
                <ShieldCheck size={15} className="shrink-0 text-emerald-300" />
                <p className="text-[11px] font-medium text-emerald-200">
                  Be honest and authentic. Your voice matters in building a fair
                  and transparent workplace.
                </p>
              </div>
            </div>
          </div>
        </div>
      </SectionCardHeader>

      {current.employeeResponse?.remarks ? (
        <div className={cx("rounded-xl border p-4 border-emerald-400/20 bg-emerald-400/[0.07]")}>
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <CheckCircle2 size={18} className="text-emerald-300" />
            <p>You have submitted the decision.</p>
          </div>
          <p className="mt-2 text-[11px] text-[#7A9BB8]">
            Your response has been recorded successfully.
          </p>
        </div>
      ) : (
        <>
          <SectionCardHeader
            title="Employee Evaluation of Line Manager"
            subtitle="Overall feedback and final notes from your manager."
            icon={MessageSquareText}
            section="evaluatorComments"
          >
            <div className="mt-4">
              <FieldLabel required>Leadership & Guidance</FieldLabel>
              <TextArea
                rows={2}
                value={comments.leadershipGuidance}
                onChange={(e) => updateComment('leadershipGuidance', e.target.value)}
                placeholder={`Share your feedback on leadership and guidance...`}
              // className={errors.leadershipGuidance ? 'border-red-500' : ''}
              />
              {errors.leadershipGuidance && (
                <p className="mt-1 text-xs text-red-400">
                  {errors.leadershipGuidance}
                </p>
              )}
            </div>
            <div className="mt-4">
              <FieldLabel required>Communication & Transparency</FieldLabel>
              <TextArea
                rows={2}
                value={comments.communicationTransparency}
                onChange={(e) => updateComment('communicationTransparency', e.target.value)}
                placeholder="Share your feedback on communication and transparency..."
              />
              {errors.communicationTransparency && (
                <p className="mt-1 text-xs text-red-400">
                  {errors.communicationTransparency}
                </p>
              )}
            </div>
            <div className="mt-4">
              <FieldLabel required>Fairness & Professionalism</FieldLabel>
              <TextArea
                rows={2}
                value={comments.fairnessProfessionalism}
                onChange={(e) => updateComment('fairnessProfessionalism', e.target.value)}
                placeholder="Share your feedback on fairness and professionalism..."
              />
              {errors.fairnessProfessionalism && (
                <p className="mt-1 text-xs text-red-400">
                  {errors.fairnessProfessionalism}
                </p>
              )}
            </div>
            <div className="mt-4">
              <FieldLabel required>Support & Problem-Solving</FieldLabel>
              <TextArea
                rows={2}
                value={comments.supportProblemSolving}
                onChange={(e) => updateComment('supportProblemSolving', e.target.value)}
                placeholder="Share your feedback on support and problem-solving..."
              />
              {errors.supportProblemSolving && (
                <p className="mt-1 text-xs text-red-400">
                  {errors.supportProblemSolving}
                </p>
              )}
            </div>
            <div className="mt-4">
              <FieldLabel required>Performance Feedback & Development</FieldLabel>
              <TextArea
                rows={2}
                value={comments.performanceDevelopment}
                onChange={(e) => updateComment('performanceDevelopment', e.target.value)}
                placeholder="Share your feedback on performance feedback and development..."
              />
              {errors.performanceDevelopment && (
                <p className="mt-1 text-xs text-red-400">
                  {errors.performanceDevelopment}
                </p>
              )}
            </div>
          </SectionCardHeader>

          <SectionCardHeader
            title="Employee Self-Evaluation"
            subtitle="Overall feedback and final notes from your manager."
            icon={MessageSquareText}
            section="evaluatorComments"
          >
            <div className="mt-4">
              <FieldLabel required>Job Performance</FieldLabel>
              <TextArea
                rows={2}
                value={comments.jobPerformance}
                onChange={(e) => updateComment('jobPerformance', e.target.value)}
                placeholder="Describe your overall job performance..."
              />
              {errors.jobPerformance && (
                <p className="mt-1 text-xs text-red-400">
                  {errors.jobPerformance}
                </p>
              )}
            </div>
            <div className="mt-4">
              <FieldLabel required>KPI Achievement</FieldLabel>
              <TextArea
                rows={2}
                value={comments.kpiAchievement}
                onChange={(e) => updateComment('kpiAchievement', e.target.value)}
                placeholder="Describe your KPI achievements and progress..."
              />
              {errors.kpiAchievement && (
                <p className="mt-1 text-xs text-red-400">
                  {errors.kpiAchievement}
                </p>
              )}
            </div>
            <div className="mt-4">
              <FieldLabel required>Accountability & Ownership</FieldLabel>
              <TextArea
                rows={2}
                value={comments.accountabilityOwnership}
                onChange={(e) => updateComment('accountabilityOwnership', e.target.value)}
                placeholder="Describe how you take ownership of your responsibilities..."
              />
              {errors.accountabilityOwnership && (
                <p className="mt-1 text-xs text-red-400">
                  {errors.accountabilityOwnership}
                </p>
              )}
            </div>
            <div className="mt-4">
              <FieldLabel required>Teamwork & Professionalism</FieldLabel>
              <TextArea
                rows={2}
                value={comments.teamworkProfessionalism}
                onChange={(e) => updateComment('teamworkProfessionalism', e.target.value)}
                placeholder="Describe your teamwork and professional contributions..."
              />
              {errors.teamworkProfessionalism && (
                <p className="mt-1 text-xs text-red-400">
                  {errors.teamworkProfessionalism}
                </p>
              )}
            </div>
            <div className="mt-4">
              <FieldLabel required>Personal Development</FieldLabel>
              <TextArea
                rows={2}
                value={comments.personalDevelopment}
                onChange={(e) => updateComment('personalDevelopment', e.target.value)}
                placeholder="Describe your learning, skills improvement and development..."
              />
              {errors.personalDevelopment && (
                <p className="mt-1 text-xs text-red-400">
                  {errors.personalDevelopment}
                </p>
              )}
            </div>
          </SectionCardHeader>
          <div className="mt-3 flex justify-center">
            <button
              type="button"
              disabled={isUpdating}
              onClick={() => onRespond(evaluationId, { comments })}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#155575] to-[#0E3D56] px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-sky-950/20 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Send size={15} /> {isUpdating ? 'Submiting The Response' : 'Submit Response'}
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default function MyEvaluation() {
  const { user } = useSelector((state) => state.auth);
  const [myId, setMyId] = useState(user?.employeeId?._id)
  const [evaluations, setEvaluations] = useState([]);
  const latestEvaluation = [...evaluations].sort(
    (a, b) => getYear(b) - getYear(a) || Number(b.quarter) - Number(a.quarter)
  )[0];
  const [selectedYear, setSelectedYear] = useState(
    latestEvaluation ? getYear(latestEvaluation) : new Date().getFullYear()
  );
  const [selectedQuarter, setSelectedQuarter] = useState(
    latestEvaluation ? Number(latestEvaluation.quarter) : Math.floor(new Date().getMonth() / 3) + 1
  );

  const [comments, setComments] = useState({
    leadershipGuidance: '',
    communicationTransparency: '',
    fairnessProfessionalism: '',
    supportProblemSolving: '',
    performanceDevelopment: '',
    jobPerformance: '',
    kpiAchievement: '',
    accountabilityOwnership: '',
    teamworkProfessionalism: '',
    personalDevelopment: '',
  });
  const [errors, setErrors] = useState({});

  const updateComment = (field, value) => {
    setComments((prev) => ({
      ...prev,
      [field]: value,
    }));
    setErrors((prev) => {
      const updatedErrors = { ...prev };
      if (value.trim()) {
        delete updatedErrors[field];
      } else {
        updatedErrors[field] = 'This field is required.';
      }
      return updatedErrors;
    });
  };

  const validateComments = () => {
    const errors = {};
    Object.entries(comments).forEach(([field, value]) => {
      if (!value.trim()) {
        errors[field] = formatLabel(field) + ' is required.';
      }
    });
    return errors;
  };

  const { mutate: fetchMyEvaluation, isPending: isfetchingMyEvaluation } = useMutation({
    mutationFn: () => apis.myEvaluation(myId, selectedYear, selectedQuarter),
    onError: (error) => {
      console.error("this is fetch my evaluation error", error);
    },
    onSuccess: ({ data }) => {
      setEvaluations(data.data)
    },
  });

  const { mutate: myEvaluationUpdate, isPending: isEvaluationUpdating } = useMutation({
    mutationFn: (payload) => apis.myEvaluationUpdate(payload),
    onError: (error) => {
      console.error("this is evaluation update error", error);
      toast.error(error || "Failed to submit self evaluation form.")
    },
    onSuccess: () => {
      fetchMyEvaluation();
      toast.success("You have successfully submitted your self-evaluation review.");
    },
  });

  const respond = (id, response) => {
    const payload = {
      ...response,
      evaluationid: id,
    };
    const validationErrors = validateComments();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }
    myEvaluationUpdate(payload);
  };

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const submittedEvaluations = evaluations.filter(
    (item) => ["submitted"].includes(item.status)
  );
  const availableYears = [...new Set(submittedEvaluations.map(getYear).filter(Boolean))]
    .sort((a, b) => b - a);
  const filteredEvaluations = submittedEvaluations.filter(
    (item) => getYear(item) === Number(selectedYear) && Number(item.quarter) === Number(selectedQuarter)
  );

  useEffect(() => {
    if (myId) {
      fetchMyEvaluation()
    }
  }, [myId, selectedYear, selectedQuarter])

  return (
    <div className="min-h-full space-y-7 text-slate-100">
      <div
        className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"
        data-aos="fade-down"
        data-aos-offset="40"
        data-aos-delay="50"
        data-aos-duration="700"
      >
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-sky-400">
            <span className="h-1.5 w-1.5 rounded-full bg-sky-400 shadow-[0_0_10px_#3b9eff]" />
            Employee Portal
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            My Evaluation
          </h1>
          <p className="mt-1.5 text-sm text-slate-400">
            Review your quarterly performance feedback and submit your acknowledgement.
          </p>
        </div>
        <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-[#244663] bg-[#0a1e33] px-3.5 py-2.5 text-sm text-slate-300">
          <CalendarDays size={16} className="text-sky-400" />
          {today}
        </div>
      </div>

      <div className="rounded-2xl border border-[#1b3b5b] bg-gradient-to-br from-[#0b2038] to-[#071629] p-4 sm:p-5">
        <div className="mb-4">
          <h2 className="text-sm font-semibold text-white">Filter Evaluation</h2>
          <p className="mt-1 text-xs text-[#7A9BB8]">
            Select a performance year and quarter to view your evaluation.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-xs font-medium text-[#7A9BB8]">
              Performance Year
            </label>
            <select
              value={selectedYear}
              onChange={(event) => setSelectedYear(Number(event.target.value))}
              // disabled={!availableYears.length}
              disabled={isfetchingMyEvaluation}
              className="cursor-pointer w-full rounded-xl border border-[#244663] bg-[#061426] px-3 py-2.5 text-sm text-[#F0F7FF] outline-none focus:border-[#3989B8] disabled:opacity-50"
            >
              {(availableYears.length ? availableYears : [selectedYear]).map((year) => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-2 block text-xs font-medium text-[#7A9BB8]">
              Evaluation Quarter
            </label>
            <select
              value={selectedQuarter}
              onChange={(event) => setSelectedQuarter(Number(event.target.value))}
              disabled={isfetchingMyEvaluation}
              className="cursor-pointer w-full rounded-xl border border-[#244663] bg-[#061426] px-3 py-2.5 text-sm text-[#F0F7FF] outline-none focus:border-[#3989B8]"
            >
              <option value={1}>Q1 — January to March</option>
              <option value={2}>Q2 — April to June</option>
              <option value={3}>Q3 — July to September</option>
              <option value={4}>Q4 — October to December</option>
            </select>
          </div>
        </div>
      </div>

      {
        isfetchingMyEvaluation ?
          <MyEvaluationSkeleton />
          : 
          <EmployeeEvaluations
            key={`${selectedYear}-${selectedQuarter}`}
            evaluations={filteredEvaluations}
            onRespond={respond}
            isUpdating={isEvaluationUpdating}
            updateComment={updateComment}
            comments={comments}
            errors={errors}
          />
      }
    </div>
  );
}
