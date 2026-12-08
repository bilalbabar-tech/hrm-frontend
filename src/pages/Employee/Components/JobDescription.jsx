import { useEffect, useMemo, useState } from "react";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";

import {
    BriefcaseBusiness,
    ClipboardList,
    FileText,
    X,
    Save,
} from "lucide-react";

import { ErrorMessage, Field, Form, Formik } from "formik";
import * as Yup from "yup";
import { useMutation } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import DOMPurify from "dompurify";

import SectionCardHeader from "../../../components/SectionCardHeader";
import ModalWrapper from "../../../components/ModalWrapper";
import apis from "../../../apis";
import { useSelector } from "react-redux";

const mutedText = "text-[#7A9BB8]";
const primaryText = "text-[#F0F7FF]";

const inputClass =
    "w-full rounded-2xl border border-blue-400/20 bg-[#061426] px-4 py-3 text-sm text-[#F0F7FF] placeholder:text-[#7A9BB8] shadow-inner shadow-black/20 transition-all duration-200 focus:border-[#3B9EFF]/70 focus:outline-none focus:ring-2 focus:ring-[#3B9EFF]/15";

const labelClass = "mb-2 block text-sm font-medium text-[#B8D4F0]";

// Default form values
const defaultJds = {
    summary: "",
    responsibilities: "",
    effectiveDate: "",
};

// Validation
const validationSchema = Yup.object({
    summary: Yup.string()
        .trim()
        .required("Role summary is required")
        .max(1000, "Summary cannot exceed 1000 characters"),

    responsibilities: Yup.string().test(
        "required",
        "Key responsibilities are required",
        (value) => {
            const text = value
                ?.replace(/<[^>]*>/g, "")
                .replace(/&nbsp;/g, " ")
                .trim();

            return Boolean(text);
        }
    ),
});

// Empty state
function EmptyState({ title, description }) {
    return (
        <div className="rounded-xl border border-dashed border-blue-200/15 bg-white/[0.02] px-4 py-9 text-center">
            <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#155575]/25 text-[#75C8F5]">
                <FileText size={19} />
            </div>
            <p className={`text-sm font-medium ${primaryText}`}>
                {title}
            </p>
            <p className={`mt-1 text-xs ${mutedText}`}>
                {description}
            </p>
        </div>
    );
}

// Form error
function FormFieldError({ name }) {
    return (
        <ErrorMessage
            name={name}
            component="p"
            className="mt-1.5 text-xs text-red-400"
        />
    );
}

const JobDescription = ({ hasAccess = true, employeeId }) => {
    const id = employeeId
    const { user } = useSelector((state) => state.auth);
    const isHR = ["hr manager", "manager hr", "ceo"].includes(
        user?.role?.name?.trim().toLowerCase()
    );

    const [jds, setJds] = useState(null);
    const [profileData, setProfileData] = useState(null);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState("create");

    // ----------------------------------------
    // Fetch Employee Job Description
    // ----------------------------------------
    const { mutate: fetchJds, isPending: isFetchingJds } = useMutation({
        mutationFn: (payload) => apis.fetchSingleEmployee(id, payload),
        onError: (error) => {
            console.error("Fetch employee JDS error:", error);
            toast.error(error?.response?.data?.message || "Failed to fetch job description");
        },
        onSuccess: ({ data }) => {
            const employee = data?.data;
            setProfileData(employee || null);
            setJds(employee || null);
        },
    });

    // ----------------------------------------
    // Create / Update Job Description
    // ----------------------------------------
    const { mutate: saveJds, isPending: isSavingJds } = useMutation({
        mutationFn: ({ payload, mode }) => {
            if (mode === "create") {
                return apis.createJds(payload);
            }
            return apis.updateJds(payload);
        },
        onError: (error) => {
            console.error("Save employee JDS error:", error);
            toast.error(error?.response?.data?.message || "Failed to save job description");
        },
        onSuccess: ({ data }) => {
            toast.success(data?.data?.message || data?.message || "Job description saved successfully");
            setIsModalOpen(false);
            fetchJds({
                fields: ["jobDescription"],
            });
        },
    });

    // ----------------------------------------
    // Initial Fetch
    // ----------------------------------------
    useEffect(() => {
        if (!hasAccess || !id) return;
        fetchJds({
            fields: ["jobDescription"],
        });
    }, [id, hasAccess]);

    // ----------------------------------------
    // Form Initial Values
    // ----------------------------------------
    const initialValues = useMemo(() => {
        if (modalMode === "edit" && jds?.jobDescription) {
            return {
                summary: jds.jobDescription.summary || "",
                responsibilities:
                    jds.jobDescription.responsibilities || "",
                effectiveDate: jds.jobDescription.effectiveDate
                    ? new Date(jds.jobDescription.effectiveDate)
                        .toISOString()
                        .split("T")[0]
                    : "",
            };
        }
        return defaultJds;
    }, [jds, modalMode]);

    // ----------------------------------------
    // Modal Handlers
    // ----------------------------------------
    const openCreateModal = () => {
        setModalMode("create");
        setIsModalOpen(true);
    };

    const openEditModal = () => {
        setModalMode("edit");
        setIsModalOpen(true);
    };

    // ----------------------------------------
    // Submit Handler
    // ----------------------------------------
    const handleSubmit = (values) => {
        const payload = {
            ...values,
            employeeId: id,
            updatedBy: user.employeeId._id
        };
        saveJds({
            payload,
            mode: modalMode,
        });
    };

    // ----------------------------------------
    // Access Control
    // ----------------------------------------
    if (!hasAccess) {
        return (
            <div className="flex min-h-[60vh] flex-col items-center justify-center rounded-2xl border border-red-400/10 bg-[#08182A] px-5 text-center">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-red-400/20 bg-red-400/10">
                    <BriefcaseBusiness
                        size={25}
                        className="text-red-400"
                    />
                </div>
                <h2 className="text-lg font-semibold text-[#F0F7FF]">
                    Access Denied
                </h2>
                <p className="mt-2 max-w-sm text-sm text-[#7A9BB8]">
                    You don't have permission to access this job description.
                    Please contact your administrator.
                </p>
            </div>
        );
    }

    const jobDescription = jds?.jobDescription;

    // ----------------------------------------
    // UI
    // ----------------------------------------

    return (
        <>
            <SectionCardHeader
                title={user.employeeId._id?.toString() === employeeId.toString() ? "My Job Description" : "Employee Job Description"}
                subtitle={
                    user.employeeId._id?.toString() === employeeId.toString()
                        ? "View your job responsibilities, duties and expectations"
                        : "Manage and update employee job responsibilities and expectations"
                }
                icon={ClipboardList}
                section="jobDescription"
                employee={profileData}
                sectionData={jds?.jobDescription}
                onCreate={!isHR ? null : (!jobDescription?.summary && openCreateModal)}
                // onEdit={jobDescription?.summary && openEditModal}
                onEdit={isHR ? (jobDescription?.summary && openEditModal) : null}
            // hidden={}
            >
                {isFetchingJds ? (
                    <EmptyState
                        title="Fetching Job Description..."
                        description="Please wait while employee job description is loading."
                    />
                ) : !jobDescription ? (
                    <EmptyState
                        title={user.employeeId._id?.toString() === employeeId.toString() ? "Job Description Not Available" : "No Job Description Found"}
                        description={
                            user.employeeId._id?.toString() === employeeId.toString()
                                ? "Your job description hasn't been added yet. Please contact HR for details about your role and responsibilities."
                                : "Add a job description to define this employee's role, responsibilities and expectations."
                        }
                    />
                ) : (
                    <div className="mt-6 grid gap-5">
                        {/* <div className="overflow-hidden rounded-2xl border border-blue-400/15 bg-[#08182A]/80 p-5 shadow-[0_12px_35px_rgba(2,8,23,0.2)] backdrop-blur-xl"> */}
                        {/* Role Summary */}
                        {jobDescription.responsibilities ||
                            jobDescription.summary ? (
                            <div className="space-y-5 min-w-0 w-full">
                                {/* Effective Date */}
                                {jobDescription.effectiveDate && (
                                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4 rounded-xl border border-[#244663] bg-[#061426]/60 px-4 py-3 min-w-0">
                                        <span className="text-sm font-medium text-[#F0F7FF]">
                                            Effective Date
                                        </span>
                                        <span className="text-sm font-medium text-[#C5D9EA] break-words sm:text-right">
                                            {new Date(
                                                jobDescription.effectiveDate
                                            ).toLocaleDateString()}
                                        </span>
                                    </div>
                                )}

                                {/* Role Summary */}
                                <div className="relative overflow-hidden rounded-2xl border border-[#244663] bg-[#061426]/60 p-4 sm:p-5 min-w-0">
                                    <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#3B9EFF]/[0.06] blur-2xl" />
                                    <div className="relative min-w-0">
                                        <div className="mb-3 flex items-center gap-3 min-w-0">
                                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#3B9EFF]/20 bg-[#155575]/25">
                                                <FileText size={17} className="text-[#79C8F0]" />
                                            </div>
                                            <div className="min-w-0">
                                                <p className="text-xs font-semibold uppercase tracking-wider text-[#79C8F0]">
                                                    Role Summary
                                                </p>
                                                <p className="mt-0.5 text-[11px] text-[#7A9BB8] break-words">
                                                    Overview of the employee's role
                                                </p>
                                            </div>
                                        </div>
                                        <p className="whitespace-pre-wrap break-words [overflow-wrap:anywhere] text-sm leading-7 text-[#C5D9EA]">
                                            {jobDescription.summary || "No role summary available."}
                                        </p>
                                    </div>
                                </div>

                                {/* Key Responsibilities */}
                                <div className="rounded-2xl border border-[#244663] bg-[#061426]/60 p-4 sm:p-5 min-w-0">
                                    <div className="mb-5 flex flex-col min-[400px]:flex-row min-[400px]:items-center gap-3 border-b border-blue-400/10 pb-4">
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#3B9EFF]/20 bg-[#155575]/20">
                                            <BriefcaseBusiness
                                                size={17}
                                                className="text-[#75C8F5]"
                                            />
                                        </div>
                                        <div className="min-w-0">
                                            <h3 className="text-sm font-semibold text-[#F0F7FF]">
                                                Key Responsibilities
                                            </h3>
                                            <p className="mt-0.5 text-xs text-[#7A9BB8] break-words">
                                                Duties and responsibilities assigned to this role
                                            </p>
                                        </div>
                                    </div>
                                    {jobDescription.responsibilities ? (
                                        <div
                                            className="responsibility-content min-w-0 max-w-full overflow-x-auto break-words [overflow-wrap:anywhere] text-sm leading-7 text-[#B8CCDE]"
                                            dangerouslySetInnerHTML={{
                                                __html: DOMPurify.sanitize(
                                                    jobDescription.responsibilities
                                                ),
                                            }}
                                        />
                                    ) : (
                                        <p className="text-sm text-[#7A9BB8]">
                                            No responsibilities available.
                                        </p>
                                    )}
                                </div>
                            </div>
                        ) : (
                            <div className="rounded-2xl border border-dashed border-blue-400/15 bg-white/[0.02] px-4 py-10 text-center">
                                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#3B9EFF]/15 bg-[#155575]/20">
                                    <BriefcaseBusiness
                                        size={23}
                                        className="text-[#75C8F5]"
                                    />
                                </div>
                                <p className="text-sm font-semibold text-[#C5D9EA]">
                                    No Job Description Available
                                </p>
                                <p className="mt-1 text-xs text-[#7A9BB8]">
                                    No role summary or responsibilities have been recorded yet.
                                </p>
                            </div>
                        )}
                        {/* </div> */}
                    </div>
                )}
            </SectionCardHeader>

            {/* -------------------------------- */}
            {/* Create / Edit Modal */}
            {/* -------------------------------- */}
            {isModalOpen && (
                <ModalWrapper
                    setIsModalOpen={setIsModalOpen}
                    title={
                        modalMode === "create"
                            ? "Create Job Description"
                            : "Edit Job Description"
                    }
                >
                    <div className="flex-1 overflow-y-auto py-1 space-y-6 text-slate-100">
                        <Formik
                            key={modalMode}
                            initialValues={initialValues}
                            enableReinitialize
                            validationSchema={validationSchema}
                            onSubmit={handleSubmit}
                        >
                            {({ isSubmitting, dirty }) => (
                                <Form className="">
                                    <div className="space-y-5 overflow-y-auto p-5 sm:p-6">
                                        {/* Effective Date */}
                                        <div>
                                            <label
                                                htmlFor="effectiveDate"
                                                className={labelClass}
                                            >
                                                Effective Date
                                            </label>
                                            <Field
                                                id="effectiveDate"
                                                name="effectiveDate"
                                                type="date"
                                                className={`${inputClass} [color-scheme:dark]`}
                                            />
                                            <FormFieldError name="effectiveDate" />
                                        </div>
                                        {/* Summary */}
                                        <div>
                                            <label
                                                htmlFor="summary"
                                                className={labelClass}
                                            >
                                                Role Summary{" "}
                                                <span className="text-red-400">*</span>
                                            </label>
                                            <Field
                                                as="textarea"
                                                id="summary"
                                                name="summary"
                                                rows={4}
                                                maxLength={1000}
                                                placeholder="Describe the main purpose of this employee's role..."
                                                className={`${inputClass} min-h-[110px] resize-y leading-6`}
                                            />
                                            <FormFieldError name="summary" />
                                        </div>
                                        {/* Responsibilities */}
                                        <div>
                                            <label
                                                htmlFor="responsibilities"
                                                className={labelClass}
                                            >
                                                Key Responsibilities{" "}
                                                <span className="text-red-400">*</span>
                                            </label>
                                            <Field name="responsibilities">
                                                {({ field, form }) => (
                                                    <div className="responsibilities-editor">
                                                        <ReactQuill
                                                            theme="snow"
                                                            value={field.value || ""}
                                                            onChange={(content) => {
                                                                form.setFieldValue(
                                                                    "responsibilities",
                                                                    content
                                                                );
                                                            }}
                                                            onBlur={() => {
                                                                form.setFieldTouched(
                                                                    "responsibilities",
                                                                    true
                                                                );
                                                            }}
                                                            placeholder="Enter employee key responsibilities..."
                                                            modules={{
                                                                toolbar: [
                                                                    ["bold", "italic", "underline"],
                                                                    [
                                                                        {
                                                                            list: "ordered",
                                                                        },
                                                                        {
                                                                            list: "bullet",
                                                                        },
                                                                    ],
                                                                    [{ align: [] }],
                                                                    ["clean"],
                                                                ],
                                                            }}
                                                        />
                                                    </div>
                                                )}
                                            </Field>
                                            <p className={`mt-2 text-xs ${mutedText}`}>
                                                Use formatting options to organize responsibilities into numbered or bullet lists.
                                            </p>
                                            <FormFieldError name="responsibilities" />
                                        </div>
                                    </div>

                                    {/* Footer */}
                                    <div className="mb-3 flex flex-wrap justify-end gap-3 border-t border-white/10 bg-[#08182A]/80 p-4 sm:px-6">
                                        <button
                                            type="button"
                                            onClick={() => setIsModalOpen(false)}
                                            disabled={isSavingJds}
                                            className="cursor-pointer inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-[#D6E8F8] transition hover:bg-white/[0.08] disabled:opacity-50"
                                        >
                                            <X size={16} />
                                            Cancel
                                        </button>
                                        <button
                                            type="submit"
                                            disabled={
                                                isSubmitting ||
                                                isSavingJds ||
                                                (modalMode === "edit" && !dirty)
                                            }
                                            className="cursor-pointer inline-flex items-center gap-2 rounded-xl border border-blue-400/30 bg-gradient-to-r from-[#155575] via-[#0E3D56] to-[#082A3C] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-cyan-950/20 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
                                        >
                                            <Save size={16} />
                                            {isSavingJds
                                                ? "Saving..."
                                                : modalMode === "create"
                                                    ? "Create Job Description"
                                                    : "Update Job Description"}
                                        </button>
                                    </div>
                                </Form>
                            )}
                        </Formik>
                    </div>
                </ModalWrapper>
            )}
        </>
    );
};

export default JobDescription;