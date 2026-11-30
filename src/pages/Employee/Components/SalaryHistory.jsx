import { useEffect, useMemo, useState } from "react";
import SectionCardHeader from "../../../components/SectionCardHeader";
import ModalWrapper from "../../../components/ModalWrapper";
import { Field, Form, Formik } from "formik";
import * as Yup from "yup";
import {
    Clock3,
    History,
    Pencil,
    Save,
    TrendingUp,
    Wallet,
} from "lucide-react";
import TableShell from "../../../components/TableShell";
import StatCard from "../../../components/StatCard";
import EmptyState from "../../../components/EmptyState";
import FormFieldError from "../../../components/FormFieldError";
import { useParams } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import apis from "../../../apis";
import { toast } from "react-toastify";
import { formatDate1 } from "../../../utils/helper";
import MiniStat from "../../../components/MiniStat";
import { useSelector } from "react-redux";

const primaryText = "text-[#F0F7FF]";
const inputClass =
    "w-full rounded-2xl border border-blue-400/20 bg-[#061426] px-4 py-3 text-sm text-[#F0F7FF] placeholder:text-[#7A9BB8] shadow-inner shadow-black/20 transition-all duration-200 focus:border-[#3B9EFF]/70 focus:outline-none focus:ring-2 focus:ring-[#3B9EFF]/15";
const labelClass = "mb-2 block text-sm font-medium text-[#B8D4F0]";

const formatCurrency = (amount = 0) =>
    `PKR ${Number(amount || 0).toLocaleString("en-PK")}`;

const calculateIncrement = (previous, current) => {
    const oldSalary = Number(previous || 0);
    const newSalary = Number(current || 0);
    if (!oldSalary) return null;
    return (((newSalary - oldSalary) / oldSalary) * 100).toFixed(1);
};

const SalaryHistory = ({ section = "salaryHistory", employeeId }) => {
    const id = employeeId;
    const { user } = useSelector((state) => state.auth);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState("create");
    const [editingId, setEditingId] = useState(null);
    const [salariesHistory, setSalariesHistory] = useState(null);
    const [selectedValues, setSelectedValues] = useState(null)

    // ----------------------------------------
    // Fetch Employee Salary History
    // ----------------------------------------
    const { mutate: fetchSalaryHistory, isPending: isFetchingJds } = useMutation({
        mutationFn: (payload) => apis.fetchSingleEmployee(id, payload),
        onError: (error) => {
            console.error("Fetch employee JDS error:", error);
            toast.error(error?.response?.data?.message || "Failed to fetch job description");
        },
        onSuccess: ({ data }) => {
            const employee = data?.data;
            setSalariesHistory(employee)
        },
    });

    // ----------------------------------------
    // Create / Update Salary History
    // ----------------------------------------
    const { mutate: saveSalary, isPending: isSavingSalary } = useMutation({
        mutationFn: ({ payload, mode }) => {
            if (mode === "create") {
                return apis.createSalary(payload);
            }
            return apis.updateJds(payload);
        },
        onError: (error) => {
            console.error("Save employee salary error:", error);
            setIsModalOpen(false);
            toast.error(error || "Failed to save salary description");
        },
        onSuccess: ({ data }) => {
            toast.success(data?.data?.message || data?.message || "Salary saved successfully");
            setIsModalOpen(false);
            fetchSalaryHistory({
                fields: ["salaryHistory"]
            });
        },
    });

    useEffect(() => {
        const payload = {
            fields: ["salaryHistory", "salary"]
        }
        fetchSalaryHistory(payload)
    }, []);

    const openCreateModal = () => {
        setModalMode("create");
        setEditingId(null);
        setIsModalOpen(true);
    };

    const openEditModal = (record) => {
        if (!record) return;
        setSelectedValues({
            previousSalary: record.previousSalary,
            newSalary: record.newSalary,
            reason: record.reason,
            date: record.effectiveDate
                ? new Date(record.effectiveDate)
                    .toISOString()
                    .split("T")[0]
                : "",
        })
        setModalMode("edit");
        setEditingId(record.id);
        setIsModalOpen(true);
    };

    // Default form values
    const defaultSalaryValues = {
        previousSalary: "",
        newSalary: "",
        reason: "",
        date: "",
    };

    // Validation
    const validationSchema = Yup.object({
        previousSalary: Yup.string()
            .required("Previous salary is required"),
        newSalary: Yup.string()
            .required("New salary is required"),
        reason: Yup.string()
            .required("Reason is required"),
        date: Yup.string()
            .required("Date is required"),
    });

    // ----------------------------------------
    // Form Initial Values
    // ----------------------------------------
    const initialValues = modalMode === "edit" ? selectedValues : defaultSalaryValues

    const handleSubmit = (values) => {
        const payload = {
            ...values,
            employeeId: id,
        }
        saveSalary({
            payload,
            mode: modalMode,
        });
    };


    return (
        <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
                <MiniStat 
                    title="Current Basic Salary" 
                    value={formatCurrency(salariesHistory?.salary)} 
                    subtitle={`Current monthly basic salary`} 
                    icon={Wallet} 
                    tone="border-emerald-400/20 bg-emerald-400/10 text-emerald-300" 
                />
                <MiniStat 
                    title="Salary Changes" 
                    value={salariesHistory?.salaryHistory?.length} 
                    subtitle={`Total recorded salary changes`} 
                    icon={History} 
                    tone="border-sky-400/20 bg-sky-400/10 text-sky-300" 
                />
            </div>

            <SectionCardHeader
                title="Salary History"
                subtitle="Track all salary changes, including increases and decreases. Each new salary entry is recorded separately while previous salary records remain preserved."
                icon={Wallet}
                section={section}
                sectionData={salariesHistory?.salaryHistory}
                // onCreate={openCreateModal}
                onCreate={false}
                onEdit={false}
            >
                {salariesHistory?.salaryHistory.length ? (
                    <TableShell
                        headers={[
                            "Effective Date",
                            "Previous Salary",
                            "New Salary",
                            "Salary Change",
                            "Remarks",
                            // "Action",
                        ]}
                    >
                        {salariesHistory?.salaryHistory?.map((item) => {
                            const increment =
                                Number(item.newSalary || 0) - Number(item.previousSalary || 0);
                            const percentage = calculateIncrement(
                                item.previousSalary,
                                item.newSalary
                            );

                            return (
                                <tr
                                    key={item.id}
                                    className="text-[#C3D7E8] transition hover:bg-white/[0.025] border border-[#244663] bg-[#061426]/60"
                                >
                                    <td className="whitespace-nowrap px-4 py-4">{formatDate1(item.effectiveDate)}</td>
                                    <td className="whitespace-nowrap px-4 py-4">
                                        {Number(item.previousSalary) ? formatCurrency(item.previousSalary) : "—"}
                                    </td>
                                    <td className={`whitespace-nowrap px-4 py-4 font-semibold ${primaryText}`}>
                                        {formatCurrency(item.newSalary)}
                                    </td>
                                    <td className="whitespace-nowrap px-4 py-4">
                                        {percentage !== null ? (
                                            <span className={increment >= 0 ? "font-medium text-emerald-300" : "font-medium text-rose-300"}>
                                                {increment >= 0 ? "+" : ""}
                                                {formatCurrency(increment)} ({percentage}%)
                                            </span>
                                        ) : (
                                            <span className="text-[#8EABC4]">Initial salary</span>
                                        )}
                                    </td>
                                    <td className="px-4 py-4">{item.remarks || "—"}</td>
                                    {/* <td className="px-4 py-4">
                                        <button
                                            type="button"
                                            onClick={() => openEditModal(item)}
                                            className="inline-flex items-center gap-1.5 rounded-lg border border-blue-300/15 bg-[#155575]/20 px-3 py-2 text-xs font-medium text-[#B9E5FA] transition hover:bg-[#155575]/35"
                                        >
                                            <Pencil size={13} />
                                            Edit
                                        </button>
                                    </td> */}
                                </tr>
                            );
                        })}
                    </TableShell>
                ) : (
                    <EmptyState
                        title={user.employeeId._id?.toString() === employeeId.toString() ? "No Salary Records Available" : "No Salary History"}
                        description={
                            user.employeeId._id?.toString() === employeeId.toString()
                                ? "Your salary history is not available yet. Please contact HR if you need further information."
                                : "Salary history will appear here automatically as salary increments and revisions are approved."
                        }
                    />
                )}

                {/* <div className="mt-4 flex flex-wrap items-start gap-2 rounded-xl border border-amber-200/10 bg-amber-300/[0.04] p-3.5">
                    <Clock3 size={15} className="mt-0.5 shrink-0 text-amber-200" />
                    <p className="text-xs leading-5 text-[#B8CCDE]">
                        Record every salary increase or decrease with its effective date and reason. Each new entry creates a separate salary history record without overwriting previous records.
                    </p>
                </div> */}
            </SectionCardHeader>

            {isModalOpen && (
                <ModalWrapper
                    setIsModalOpen={setIsModalOpen}
                    title={modalMode === "create" ? "Add Salary Record" : "Edit Salary Record"}
                >
                    <div className="flex-1 overflow-y-auto p-6 space-y-6 text-slate-100">
                        <Formik
                            key={`${modalMode}-${editingId ?? "new"}`}
                            initialValues={initialValues}
                            enableReinitialize
                            validationSchema={validationSchema}
                            onSubmit={handleSubmit}
                        >
                            {({ isSubmitting, dirty }) => (
                                <Form className="space-y-6">
                                    <div>
                                        <label htmlFor="date" className={labelClass}>
                                            Effective Date <span className="text-red-400">*</span>
                                        </label>
                                        <Field id="date" name="date" type="date" className={inputClass} />
                                        <FormFieldError name="date" />
                                    </div>

                                    <div>
                                        <label htmlFor="reason" className={labelClass}>
                                            Reason for Salary Change <span className="text-red-400">*</span>
                                        </label>
                                        <Field
                                            id="reason"
                                            name="reason"
                                            type="text"
                                            placeholder="e.g. Annual Increase, Salary Adjustment"
                                            className={inputClass}
                                        />
                                        <FormFieldError name="reason" />
                                    </div>

                                    <div>
                                        <label htmlFor="previousSalary" className={labelClass}>
                                            Previous Salary (PKR) <span className="text-red-400">*</span>
                                        </label>
                                        <Field
                                            id="previousSalary"
                                            name="previousSalary"
                                            type="text"
                                            min="0"
                                            placeholder="e.g. 90000"
                                            className={inputClass}
                                        // disabled={true}
                                        />
                                        <FormFieldError name="previousSalary" />
                                    </div>

                                    <div>
                                        <label htmlFor="newSalary" className={labelClass}>
                                            New Salary (PKR) <span className="text-red-400">*</span>
                                        </label>
                                        <Field
                                            id="newSalary"
                                            name="newSalary"
                                            type="number"
                                            min="1"
                                            placeholder="e.g. 100000"
                                            className={inputClass}
                                        />
                                        <FormFieldError name="newSalary" />
                                    </div>

                                    <div className="sm:col-span-2 rounded-xl border border-[#3B9EFF]/15 bg-[#155575]/10 p-3">
                                        <p className="text-xs leading-5 text-[#B8CCDE]">
                                            {modalMode === "create"
                                                ? `The previous salary is prefilled from the employee's current salary (${formatCurrency(1)}). Enter the new salary to record an increase or decrease.`
                                                : "Editing this entry updates only the selected salary record. All other salary history records remain unchanged."}
                                        </p>
                                    </div>
                                    <div className="flex gap-3 border-t border-blue-400/15 px-6 py-5">
                                        <button
                                            type="button"
                                            onClick={() => setIsModalOpen(false)}
                                            className="flex-1 cursor-pointer rounded-2xl border border-blue-400/25 bg-[#081C34] py-3.5 font-medium text-[#B8D4F0] transition-all duration-200 hover:border-blue-400/50 hover:bg-blue-500/10 disabled:cursor-not-allowed disabled:opacity-50"
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            type="submit"
                                            disabled={isSavingSalary || (modalMode === "edit" && !dirty)}
                                            className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-2xl border border-blue-400/30 bg-gradient-to-r from-[#155575] via-[#0E3D56] to-[#082A3C] py-3.5 font-medium text-white shadow-[0_8px_24px_rgba(21,85,117,0.25)] transition-all duration-200 hover:shadow-[0_8px_28px_rgba(21,85,117,0.4)] disabled:cursor-not-allowed disabled:opacity-50"
                                        >
                                            <Save size={16} />
                                            {isSavingSalary ? "Saving..." : modalMode === "create" ? "Add Salary Record" : "Save Changes"}
                                        </button>
                                    </div>
                                </Form>
                            )}
                        </Formik>

                    </div>
                </ModalWrapper>
            )}
        </div>
    );
}

export default SalaryHistory;