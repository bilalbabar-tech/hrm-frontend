import React, { useMemo, useState } from "react";
import { Calculator, Minus, Plus, RotateCcw } from "lucide-react";

const StatChip = ({ label, count, deductedDays, tone }) => {
  const tones = {
    yellow: "border-yellow-500/30 bg-yellow-500/10 text-yellow-400",
    orange: "border-orange-500/30 bg-orange-500/10 text-orange-400",
    red: "border-red-500/30 bg-red-500/10 text-red-400",
  };

  return (
    <div className={`rounded-2xl border px-4 py-3 ${tones[tone]}`}>
      <div className="flex items-baseline justify-between">
        <span className="text-xs font-medium uppercase tracking-wide opacity-80">{label}</span>
        <span className="text-lg font-bold">{count}</span>
      </div>
      <div className="text-xs opacity-70 mt-1">{deductedDays} day{deductedDays === 1 ? "" : "s"} deducted</div>
    </div>
  );
};

const ResultRow = ({ label, value, muted }) => (
  <div className="flex items-center justify-between">
    <span className={muted ? "text-white text-md" : "text-white text-sm"}>{label}</span>
    <span className="font-medium text-xl">{value}</span>
  </div>
);

/**
 * Usage: <SalaryCalculator key={selectedEmployee._id} employee={selectedEmployee} stats={stats} totalDays={dates.length} />
 *
 * Salary and working days are read-only here — they come from `employee.salary`
 * and `totalDays`, never typed in manually. The only thing an admin can adjust
 * is Total Deduction Days, via the +/- stepper, to give leniency (or add a
 * penalty) on top of what attendance alone would deduct.
 *
 * The `key` prop matters: it forces a fresh mount (and a fresh deduction-days
 * default) whenever a different employee is selected, instead of carrying over
 * a previous admin's manual adjustment onto the next person.
 */
const SalaryCalculator = ({ employee, stats, totalDays }) => {
  const salary = Number(employee?.employeeProfile?.salary) || 0;
  const workingDays = Number(totalDays) || 0;

  const late = stats?.late ?? 0;
  const halfDay = stats?.halfDay ?? 0;
  const absent = stats?.absent ?? 0;

  const lateDeductionDays = Math.floor(late / 3);
  const halfDayDeductionDays = Math.floor(halfDay / 2);
  const absentDeductionDays = absent;
  const autoDeductionDays = lateDeductionDays + halfDayDeductionDays + absentDeductionDays;

  // Starts at the auto-calculated total; admin can nudge it up or down from here.
  const [deductionDays, setDeductionDays] = useState(autoDeductionDays);
  const isAdjusted = deductionDays !== autoDeductionDays;

  const adjustDeductionDays = (delta) => {
    setDeductionDays((prev) => Math.max(0, prev + delta));
  };

  const result = useMemo(() => {
    if (!salary || !workingDays) {
      return { ready: false, perDaySalary: 0, deductionAmount: 0, finalSalary: 0 };
    }
    const perDaySalary = salary / workingDays;
    const deductionAmount = perDaySalary * deductionDays;
    const finalSalary = Math.max(salary - deductionAmount, 0);
    return { ready: true, perDaySalary, deductionAmount, finalSalary };
  }, [salary, workingDays, deductionDays]);

  return (
    <div className="mt-6 pt-6 border-t border-zinc-800">
      <div className="flex items-center gap-2 mb-5">
        <Calculator size={18} className="text-blue-400" />
        <h3 className="text-2xl font-semibold">Salary Calculator</h3>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-5">
        <div className="bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3">
          <div className="text-xs text-zinc-500 mb-1">Gross Salary</div>
          <div className="text-lg font-semibold">{salary ? salary.toLocaleString() : "Not set"}</div>
        </div>
        <div className="bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3">
          <div className="text-xs text-zinc-500 mb-1">Total Working Days</div>
          <div className="text-lg font-semibold">{workingDays || "Not set"}</div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-5">
        <StatChip label="Late" count={late} deductedDays={lateDeductionDays} tone="yellow" />
        <StatChip label="Half-Day" count={halfDay} deductedDays={halfDayDeductionDays} tone="orange" />
        <StatChip label="Absent" count={absent} deductedDays={absentDeductionDays} tone="red" />
      </div>

      <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5">
        {!result.ready ? (
          <p className="text-sm text-zinc-500 text-center py-2">
            {salary ? "Set total working days for this month first." : "This employee has no salary on file yet."}
          </p>
        ) : (
          <div className="space-y-3">
            <ResultRow label="Per Day Salary" value={result.perDaySalary.toFixed(2)} muted />

            <div className="flex items-center justify-between">
              <span className="text-white text-md">Total Deduction Days</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => adjustDeductionDays(-1)}
                  disabled={deductionDays <= 0}
                  aria-label="Reduce deduction by one day"
                  className="w-7 h-7 flex items-center justify-center rounded-lg border border-zinc-700 hover:bg-zinc-800 disabled:opacity-30 disabled:hover:bg-transparent"
                >
                  <Minus size={14} />
                </button>
                <span className="w-6 text-center font-bold">{deductionDays}</span>
                <button
                  type="button"
                  onClick={() => adjustDeductionDays(1)}
                  aria-label="Increase deduction by one day"
                  className="w-7 h-7 flex items-center justify-center rounded-lg border border-zinc-700 hover:bg-zinc-800"
                >
                  <Plus size={14} />
                </button>
                {isAdjusted && (
                  <button
                    type="button"
                    onClick={() => setDeductionDays(autoDeductionDays)}
                    title={`Reset to calculated (${autoDeductionDays})`}
                    className="ml-1 text-zinc-500 hover:text-zinc-300"
                  >
                    <RotateCcw size={14} />
                  </button>
                )}
              </div>
            </div>
            {isAdjusted && (
              <p className="text-xs text-zinc-600 -mt-2">
                Calculated from attendance: {autoDeductionDays} day{autoDeductionDays === 1 ? "" : "s"} — adjusted manually
              </p>
            )}

            <ResultRow label="Deduction Amount" value={`- ${result.deductionAmount.toFixed(2)}`} muted />

            <div className="pt-3 border-t border-zinc-800 flex items-center justify-between">
              <span className="font-bold text-2xl">Final Salary</span>
              <span className="text-2xl font-bold text-emerald-400">{result.finalSalary.toFixed(2)}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SalaryCalculator;