import React, { useEffect, useMemo, useState } from "react";
import {
    Award,
    CalendarDays,
    FileText,
    Pencil,
    Save,
    TrendingUp,
    Trash2,
    X,
} from "lucide-react";
import { ErrorMessage, Field, Form, Formik } from "formik";
import * as Yup from "yup";
import SectionCardHeader from "../../../components/SectionCardHeader";
import ModalWrapper from "../../../components/ModalWrapper";
import { formatDate1 } from "../../../utils/helper";

const mutedText = "text-[#7A9BB8]";
const primaryText = "text-[#F0F7FF]";
const inputClass =
    "w-full rounded-2xl border border-blue-400/20 bg-[#061426] px-4 py-3 text-sm text-[#F0F7FF] placeholder:text-[#7A9BB8] shadow-inner shadow-black/20 transition-all duration-200 focus:border-[#3B9EFF]/70 focus:outline-none focus:ring-2 focus:ring-[#3B9EFF]/15";
const labelClass = "mb-2 block text-sm font-medium text-[#B8D4F0]";

const emptyPromotion = {
    date: new Date().toISOString().slice(0, 10),
    previousDesignation: "",
    newDesignation: "",
    reason: "",
};

const promotionSchema = Yup.object({
    date: Yup.date()
        .transform((value, originalValue) =>
            originalValue === "" ? null : value
        )
        .typeError("Please select a valid date")
        .required("Effective date is required"),
    previousDesignation: Yup.string()
        .trim()
        .required("Previous designation is required")
        .max(100, "Previous designation cannot exceed 100 characters"),
    newDesignation: Yup.string()
        .trim()
        .required("New designation is required")
        .max(100, "New designation cannot exceed 100 characters"),
    reason: Yup.string()
        .trim()
        .max(500, "Reason cannot exceed 500 characters"),
});

function FormFieldError({ name }) {
    return (
        <ErrorMessage
            name={name}
            component="p"
            className="mt-1.5 text-xs text-red-400"
        />
    );
}

function EmptyState({ title, description }) {
    return (
        <div className="rounded-xl border border-dashed border-blue-200/15 bg-white/[0.02] px-4 py-9 text-center">
            <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#155575]/25 text-[#75C8F5]">
                <FileText size={19} />
            </div>
            <p className={`text-sm font-medium ${primaryText}`}>{title}</p>
            <p className={`mt-1 text-xs ${mutedText}`}>{description}</p>
        </div>
    );
}

function toDateInput(date) {
    if (!date) return new Date().toISOString().slice(0, 10);

    const value = String(date);
    if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;

    const parsed = new Date(date);
    if (Number.isNaN(parsed.getTime())) return "";

    return `${parsed.getFullYear()}-${String(parsed.getMonth() + 1).padStart(
        2,
        "0"
    )}-${String(parsed.getDate()).padStart(2, "0")}`;
}

const Promotions = ({
    section = "promotions",
    employee = {},
    promotions: promotionsProp,
    onSave,
}) => {
    const [profileData, setProfileData] = useState(employee || {});
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState("create");
    const [editingId, setEditingId] = useState(null);

    useEffect(() => {
        setProfileData(employee || {});
    }, [employee]);

    const promotions = useMemo(() => {
        const source = promotionsProp ?? profileData?.promotions ?? [];
        return Array.isArray(source) ? source : [];
    }, [promotionsProp, profileData]);

    const sortedPromotions = useMemo(
        () =>
            [...promotions].sort(
                (a, b) => new Date(b.date) - new Date(a.date)
            ),
        [promotions]
    );

    const openCreateModal = () => {
        setModalMode("create");
        setEditingId(null);
        setIsModalOpen(true);
    };

    const openEditModal = (promotion) => {
        if (!promotion) return;

        setModalMode("edit");
        setEditingId(promotion.id);
        setIsModalOpen(true);
    };

    const getInitialValues = () => {
        if (modalMode === "edit") {
            const item = promotions.find(
                (promotion) => promotion.id === editingId
            );

            return {
                date: toDateInput(item?.date),
                previousDesignation: item?.previousDesignation ?? "",
                newDesignation: item?.newDesignation ?? "",
                reason: item?.reason ?? "",
            };
        }

        return { ...emptyPromotion };
    };

    const savePromotions = (updatedPromotions) => {
        const latestPromotion = [...updatedPromotions].sort(
            (a, b) => new Date(b.date) - new Date(a.date)
        )[0];

        const updatedEmployee = {
            ...profileData,
            promotions: updatedPromotions,
            ...(latestPromotion?.newDesignation
                ? { designation: latestPromotion.newDesignation }
                : {}),
        };

        setProfileData(updatedEmployee);
        onSave?.(updatedEmployee);
    };

    const handleSubmit = (values, { setSubmitting }) => {
        const record = {
            id:
                modalMode === "edit"
                    ? editingId
                    : `promotion-${Date.now()}-${Math.random()
                        .toString(36)
                        .slice(2, 7)}`,
            date: values.date,
            previousDesignation: values.previousDesignation.trim(),
            newDesignation: values.newDesignation.trim(),
            reason: values.reason.trim(),
        };

        const updatedPromotions =
            modalMode === "edit"
                ? promotions.map((item) =>
                    item.id === editingId ? { ...item, ...record } : item
                )
                : [...promotions, record];

        savePromotions(updatedPromotions);
        setSubmitting(false);
        setIsModalOpen(false);
        setEditingId(null);
    };

    const handleDelete = (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this promotion record?"
        );
        if (!confirmed) return;

        const updatedPromotions = promotions.filter(
            (item) => item.id !== id
        );

        savePromotions(updatedPromotions);
    };

    return (
        <div className="space-y-5">
            <SectionCardHeader
                title="Promotion & Designation History"
                subtitle="Career progression records, including previous designation, new designation, effective date and reason."
                icon={Award}
                section={section}
                sectionData={promotions}
                employee={{ ...profileData, promotions }}
                onCreate={openCreateModal}
                onEdit={() =>
                    promotions.length
                        ? openEditModal(sortedPromotions[0])
                        : openCreateModal()
                }
            >
                {sortedPromotions.length ? (
                    <div className="space-y-4">
                        {sortedPromotions.map((item) => (
                            <div
                                key={item.id}
                                className="relative rounded-xl border border-white/[0.07] bg-white/[0.025] p-4 pl-5 backdrop-blur-xl transition hover:border-blue-300/15"
                            >
                                <div className="absolute bottom-4 left-0 top-4 w-[2px] rounded-full bg-gradient-to-b from-[#3B9EFF] to-[#155575]" />

                                <div className="flex flex-wrap items-center justify-between gap-3">
                                    <span className="inline-flex items-center gap-1.5 text-xs text-[#83B9D9]">
                                        <CalendarDays size={13} />
                                        {formatDate1(item.date)}
                                    </span>

                                    <div className="flex items-center gap-2">
                                        <span className="rounded-full border border-violet-300/15 bg-violet-300/[0.07] px-2.5 py-1 text-[11px] text-violet-200">
                                            Career progression
                                        </span>

                                        <button
                                            type="button"
                                            onClick={() => openEditModal(item)}
                                            title="Edit promotion"
                                            aria-label="Edit promotion"
                                            className="rounded-lg border border-blue-300/15 bg-blue-300/[0.06] p-2 text-[#8CCDF0] transition hover:bg-blue-300/10"
                                        >
                                            <Pencil size={14} />
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => handleDelete(item.id)}
                                            title="Delete promotion"
                                            aria-label="Delete promotion"
                                            className="rounded-lg border border-red-300/15 bg-red-300/[0.05] p-2 text-red-300 transition hover:bg-red-300/10"
                                        >
                                            <Trash2 size={14} />
                                        </button>
                                    </div>
                                </div>

                                <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
                                    <div>
                                        <p className={`text-[11px] uppercase tracking-wider ${mutedText}`}>
                                            Previous designation
                                        </p>
                                        <p className={`mt-1 text-sm font-medium ${primaryText}`}>
                                            {item.previousDesignation || "—"}
                                        </p>
                                    </div>

                                    <TrendingUp
                                        size={18}
                                        className="hidden text-[#5DB7E4] sm:block"
                                    />

                                    <div>
                                        <p className="text-[11px] uppercase tracking-wider text-[#73C6B6]">
                                            Promoted to
                                        </p>
                                        <p className="mt-1 text-sm font-semibold text-[#8DE0D0]">
                                            {item.newDesignation || "—"}
                                        </p>
                                    </div>
                                </div>

                                {item.reason && (
                                    <p className="mt-4 border-t border-white/[0.06] pt-3 text-sm leading-6 text-[#AFC5D8]">
                                        <span className="text-[#7A9BB8]">
                                            Reason:{" "}
                                        </span>
                                        {item.reason}
                                    </p>
                                )}
                            </div>
                        ))}
                    </div>
                ) : (
                    <EmptyState
                        title="No promotions recorded"
                        description="Create a promotion to start tracking this employee's career progression."
                    />
                )}
            </SectionCardHeader>

            {isModalOpen && (
                <ModalWrapper
                    setIsModalOpen={setIsModalOpen}
                    title={
                        modalMode === "create"
                            ? "Add Promotion"
                            : "Edit Promotion"
                    }
                >
                    <div className="flex max-h-[80vh] flex-col text-slate-100">
                        <Formik
                            key={`${modalMode}-${editingId ?? "new"}`}
                            initialValues={getInitialValues()}
                            enableReinitialize
                            validationSchema={promotionSchema}
                            onSubmit={handleSubmit}
                        >
                            {({ isSubmitting, dirty }) => (
                                <Form className="flex min-h-0 flex-1 flex-col">
                                    <div className="grid gap-5 overflow-y-auto p-5 sm:grid-cols-2 sm:p-6">
                                        <div>
                                            <label
                                                htmlFor="date"
                                                className={labelClass}
                                            >
                                                Effective Date{" "}
                                                <span className="text-red-400">
                                                    *
                                                </span>
                                            </label>
                                            <Field
                                                id="date"
                                                name="date"
                                                type="date"
                                                className={inputClass}
                                            />
                                            <FormFieldError name="date" />
                                        </div>

                                        <div>
                                            <label
                                                htmlFor="previousDesignation"
                                                className={labelClass}
                                            >
                                                Previous Designation{" "}
                                                <span className="text-red-400">
                                                    *
                                                </span>
                                            </label>
                                            <Field
                                                id="previousDesignation"
                                                name="previousDesignation"
                                                type="text"
                                                placeholder="e.g. Software Engineer"
                                                className={inputClass}
                                            />
                                            <FormFieldError name="previousDesignation" />
                                        </div>

                                        <div className="sm:col-span-2">
                                            <label
                                                htmlFor="newDesignation"
                                                className={labelClass}
                                            >
                                                New Designation{" "}
                                                <span className="text-red-400">
                                                    *
                                                </span>
                                            </label>
                                            <Field
                                                id="newDesignation"
                                                name="newDesignation"
                                                type="text"
                                                placeholder="e.g. Senior Software Engineer"
                                                className={inputClass}
                                            />
                                            <FormFieldError name="newDesignation" />
                                        </div>

                                        <div className="sm:col-span-2">
                                            <label
                                                htmlFor="reason"
                                                className={labelClass}
                                            >
                                                Reason / Notes
                                            </label>
                                            <Field
                                                as="textarea"
                                                id="reason"
                                                name="reason"
                                                rows={3}
                                                placeholder="Add the reason for this promotion..."
                                                className={`${inputClass} resize-y`}
                                            />
                                            <FormFieldError name="reason" />
                                        </div>

                                        <div className="sm:col-span-2 rounded-xl border border-[#3B9EFF]/15 bg-[#155575]/10 p-3">
                                            <p className="text-xs leading-5 text-[#B8CCDE]">
                                                Each promotion is stored as a
                                                separate history record. Editing
                                                this entry will not change other
                                                promotion records.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap justify-end gap-3 border-t border-white/10 bg-[#08182A]/80 p-4 sm:px-6">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setIsModalOpen(false);
                                                setEditingId(null);
                                            }}
                                            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-[#D6E8F8] transition hover:bg-white/[0.08]"
                                        >
                                            <X size={16} /> Cancel
                                        </button>

                                        <button
                                            type="submit"
                                            disabled={
                                                isSubmitting ||
                                                (modalMode === "edit" && !dirty)
                                            }
                                            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#155575] to-[#0E6B83] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-cyan-950/20 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
                                        >
                                            <Save size={16} />
                                            {isSubmitting
                                                ? "Saving..."
                                                : modalMode === "create"
                                                    ? "Add Promotion"
                                                    : "Save Changes"}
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
};

export default Promotions;
