import { useEffect, useMemo, useState } from "react";
import { ErrorMessage, Field, Form, Formik } from "formik";
import * as Yup from "yup";
import { CarFront, Fuel, FileText, Pencil, Plus, Save, Smartphone, X, History, ClipboardCheck, HandCoins } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import SectionCardHeader from "../../../components/SectionCardHeader";
import ModalWrapper from "../../../components/ModalWrapper";
import StatusPill from "../../../components/StatusPill";
import TableShell from "../../../components/TableShell";
import { formatDate1 } from "../../../utils/helper";
import apis from "../../../apis";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
import MiniStat from "../../../components/MiniStat";

const mutedText = "text-[#7A9BB8]";
const primaryText = "text-[#F0F7FF]";
const inputClass = "w-full rounded-2xl border border-blue-400/20 bg-[#061426] px-4 py-3 text-sm text-[#F0F7FF] placeholder:text-[#7A9BB8] focus:border-[#3B9EFF]/70 focus:outline-none focus:ring-2 focus:ring-[#3B9EFF]/15";
const labelClass = "mb-2 block text-sm font-medium text-[#B8D4F0]";

const TYPES = {
    Mobile: {
        icon: Smartphone,
        description: "Mobile allowance details",
        fields: ["effectiveDate", "amount", "tillDate", "status"],
        headers: ["Effective Date", "Amount", "Till Date", "Status", "Action"],
    },
    Petrol: {
        icon: Fuel,
        description: "Fuel allowance details",
        fields: ["effectiveDate", "amount", "litre", "tillDate", "status"],
        headers: ["Effective Date", "Amount", "Litre", "Till Date", "Status", "Action"],
    },
    Car: {
        icon: CarFront,
        description: "Vehicle allowance and information",
        fields: ["effectiveDate", "carName", "registrationNo", "km", "model", "tillDate", "status"],
        headers: ["Effective Date", "Car Name", "Registration No", "KM", "Model", "Till Date", "Status", "Action"],
    },
};

const META = {
    effectiveDate: ["Effective Date", "date"],
    amount: ["Amount (PKR)", "number"],
    litre: ["Litre", "number"],
    tillDate: ["Till Date", "date"],
    carName: ["Car Name", "text"],
    registrationNo: ["Registration No", "text"],
    km: ["KM", "number"],
    model: ["Model", "text"],
    status: ["Status", "select"],
};

const emptyValues = (type) => ({
    type,
    effectiveDate: new Date().toISOString().slice(0, 10),
    amount: "",
    litre: "",
    tillDate: "",
    carName: "",
    registrationNo: "",
    km: "",
    model: "",
    status: "active",
});

const validationFor = (type) => {
    const shape = {};
    TYPES[type].fields.forEach((key) => {
        if (key === "status") shape[key] = Yup.string().oneOf(["active", "inactive"]).required("Status is required");
        // else if (key === "effectiveDate" || key === "tillDate") shape[key] = Yup.date().typeError("Select a valid date").required(`${META[key][0]} is required`);
        else if (key === "effectiveDate") shape[key] = Yup.date().typeError("Select a valid date").required(`${META[key][0]} is required`);
        else if (["amount", "litre", "km"].includes(key)) {
            let rule = Yup.number().typeError("Enter a valid number").required(`${META[key][0]} is required`);
            if (key !== "km") rule = rule.moreThan(0, `${META[key][0]} must be greater than zero`);
            else rule = rule.min(0, "KM cannot be negative");
            shape[key] = rule;
        } 
        else if (key === "carName") shape[key] = Yup.string().required(`${META[key][0]} is required`);
        else if (key === "registrationNo") shape[key] = Yup.string().required(`${META[key][0]} is required`);
        else if (key === "model") {
            shape[key] = Yup.string()
                .matches(/^\d{4}$/, "Model must be a valid 4-digit year (e.g. 2019)")
                .required(`${META[key][0]} is required`);
        }
        else null
    });
    return Yup.object(shape).test("date-order", "Till Date must be on or after Effective Date", (v) =>
        !v?.effectiveDate || !v?.tillDate || new Date(v.tillDate) >= new Date(v.effectiveDate)
    );
};

const currency = (value) => `PKR ${Number(value || 0).toLocaleString("en-PK")}`;

function FormFieldError({ name }) {
    return <ErrorMessage name={name} component="p" className="mt-1.5 text-xs text-red-400" />;
}

// function AllowanceInput({ name }) {
//     const [label, type] = META[name];
//     console.log("this is label and type", type)
//                     effectiveDate: jds.jobDescription.effectiveDate
//                     ? new Date(jds.jobDescription.effectiveDate)
//                         .toISOString()
//                         .split("T")[0]
//     return (
//         <div>
//             <label htmlFor={name} className={labelClass}>{label} <span className="text-red-400">*</span></label>
//             {type === "select" ? (
//                 <Field as="select" id={name} name={name} className={`${inputClass} [color-scheme:dark]`}>
//                     <option value="active">Active</option>
//                     <option value="inactive">Inactive</option>
//                 </Field>
//             ) : (
//                 <Field id={name} name={name} type={type} min={type === "number" ? "0" : undefined}
//                     step={name === "litre" ? "0.1" : "any"} placeholder={type === "text" ? `Enter ${label.toLowerCase()}` : ""}
//                     className={`${inputClass} ${type === "date" ? "[color-scheme:dark]" : ""}`} />
//             )}
//             <FormFieldError name={name} />
//         </div>
//     );
// }


function AllowanceInput({ name }) {
    const [label, type] = META[name];

    return (
        <div>
            <label htmlFor={name} className={labelClass}>
                {label} {label == 'Till Date' ? null : <span className="text-red-400">*</span>}
            </label>

            {type === "select" ? (
                <Field
                    as="select"
                    id={name}
                    name={name}
                    className={`${inputClass} [color-scheme:dark]`}
                >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                </Field>
            ) : (
                <Field name={name}>
                    {({ field, form }) => (
                        <input
                            {...field}
                            id={name}
                            type={type}
                            min={type === "number" ? "0" : undefined}
                            step={name === "litre" ? "0.1" : "any"}
                            placeholder={
                                type === "text"
                                    ? `Enter ${label.toLowerCase()}`
                                    : ""
                            }
                            value={
                                type === "date" && field.value
                                    ? new Date(field.value)
                                        .toISOString()
                                        .split("T")[0]
                                    : field.value || ""
                            }
                            className={`${inputClass} ${type === "date" ? "[color-scheme:dark]" : ""
                                }`}
                            onChange={(e) => form.setFieldValue(name, e.target.value)}
                        />
                    )}
                </Field>
            )}

            <FormFieldError name={name} />
        </div>
    );
}

function EmptyState({ type, user, employeeId }) {
    return (
        <div className="rounded-xl border border-dashed border-blue-200/15 bg-white/[0.02] px-4 py-8 text-center">
            <FileText size={20} className="mx-auto mb-3 text-[#75C8F5]" />
            {/* <p className={`text-sm font-medium ${primaryText}`}>No {type.toLowerCase()} allowance added</p> */}
            <p className={`text-sm font-medium ${primaryText}`}>{user?.employeeId._id?.toString() === employeeId.toString() ? `No ${type.toLowerCase()} allowance available` : `No ${type.toLowerCase()} allowance added`}</p>
            <p className={`mt-1 text-xs ${mutedText}`}>{user?.employeeId._id?.toString() === employeeId.toString() ? `You don't have any ${type.toLowerCase()} allowance records available at the moment. Please contact HR for more information.` : `No ${type.toLowerCase()} allowance record has been added for this employee yet.`}Add a record to display its details here.</p>
        </div>
    );
}

function AllowanceTable({ type, items, onEdit, user, employeeId }) {
    if (!items.length) return <EmptyState type={type} user={user} employeeId={employeeId}/>;
    return (
        <TableShell headers={TYPES[type].headers}>
            {items.map((item) => (
                <tr key={item.id} className="text-[#C3D7E8] transition hover:bg-white/[0.025]">
                    <td className="whitespace-nowrap px-4 py-4">{formatDate1(item.effectiveDate)}</td>
                    {type === "Petrol" && <>
                        <td className="whitespace-nowrap px-4 py-4">{currency(item.amount)}</td>
                        <td className="whitespace-nowrap px-4 py-4">{item.litre} L</td>
                    </>}
                    {type === "Mobile" && <td className="whitespace-nowrap px-4 py-4">{currency(item.amount)}</td>}
                    {type === "Car" && <>
                        <td className={`whitespace-nowrap px-4 py-4 font-medium ${primaryText}`}>{item.carName}</td>
                        <td className="whitespace-nowrap px-4 py-4">{item.registrationNo}</td>
                        <td className="whitespace-nowrap px-4 py-4">{item.km}</td>
                        <td className="whitespace-nowrap px-4 py-4">{item.model}</td>
                    </>}
                    <td className="whitespace-nowrap px-4 py-4">{formatDate1(item.tillDate)}</td>
                    <td className="px-4 py-4"><StatusPill status={item.status} /></td>
                    <td className="px-4 py-4">
                        <button type="button" onClick={() => onEdit(item)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-blue-300/15 bg-[#155575]/20 px-3 py-2 text-xs font-medium text-[#B9E5FA] hover:bg-[#155575]/35">
                            <Pencil size={13} /> Edit
                        </button>
                    </td>
                </tr>
            ))}
        </TableShell>
    );
}

function Allowances({ employeeId, onSave }) {
    const { user } = useSelector((state) => state.auth);
    const isHR = ["hr manager", "manager hr", "ceo"].includes(
        user?.role?.name?.trim().toLowerCase()
    );
    const [profileData, setProfileData] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedType, setSelectedType] = useState("Petrol");
    const [editingId, setEditingId] = useState(null);

    const { mutate: fetchEmployee, isPending: isFetchingEmployee } = useMutation({
        mutationFn: (payload) => apis.fetchSingleEmployee(employeeId, payload),
        onError: (error) => console.error("fetch single employee error", error),
        onSuccess: ({ data }) => setProfileData(data?.data || null),
    });

    useEffect(() => {
        if (employeeId) fetchEmployee({ fields: ["allowances"] });
    }, [employeeId, fetchEmployee]);

    // Frontend expects allowances as an array; each record has a type: Petrol, Mobile or Car.
    const allowances = useMemo(() => Array.isArray(profileData?.allowances) ? profileData.allowances : [], [profileData]);
    const grouped = useMemo(() => Object.keys(TYPES).reduce((acc, type) => {
        acc[type] = allowances.filter((item) => String(item.type || item.category || "").toLowerCase() === type.toLowerCase());
        return acc;
    }, {}), [allowances]);

    const activeCount = allowances.filter((item) => String(item.status).toLowerCase() === "active").length;
    const activeAmount = allowances.reduce((sum, item) =>
        String(item.status).toLowerCase() === "active" ? sum + Number(item.amount || 0) : sum, 0);

    const openCreate = (type) => { setSelectedType(type); setEditingId(null); setIsModalOpen(true); };
    const openEdit = (type, item) => { setSelectedType(type); setEditingId(item._id); setIsModalOpen(true); };
    const editingItem = (grouped[selectedType] || []).find((item) => item._id === editingId);
    const initialValues = editingItem ? { ...emptyValues(selectedType), ...editingItem } : emptyValues(selectedType);

    const { mutate: addAllowances, isPending: isAddingAllowances } = useMutation({
        mutationFn: (payload) => apis.addAllowances(payload),
        onError: (error) => {
            console.error("failed to allowance add", error);
            toast.error(error)
            setIsModalOpen(false);
            setEditingId(null);
        },
        onSuccess: ({ data }) => {
            fetchEmployee({ fields: ["allowances"] });
            toast.success("Allowance successfully added.")
            setIsModalOpen(false);
            setEditingId(null);
        },
    });

    const { mutate: editAllowance, isPending: isEditingAllowances } = useMutation({
        mutationFn: (payload) => apis.editAllowance(payload),
        onError: (error) => {
            console.error("failed to allowance edit", error);
            toast.error(error)
            setIsModalOpen(false);
            setEditingId(null);
        },
        onSuccess: ({ data }) => {
            fetchEmployee({ fields: ["allowances"] });
            toast.success("Allowance successfully updated.")
            setIsModalOpen(false);
            setEditingId(null);
        },
    });

    const handleSubmit = (values) => {
        const record = {
            ...values,
            id: editingId || `allowance-${Date.now()}`,
            type: selectedType,
            ...(values.amount !== "" ? { amount: Number(values.amount) } : {}),
            ...(values.litre !== "" ? { litre: Number(values.litre) } : {}),
            ...(values.km !== "" ? { km: Number(values.km) } : {}),
        };
        if (editingId) {
            const payload = {
                ...record,
                type: record.type.toLowerCase(),
                editingId,
                employeeId
            }
            editAllowance(payload)
        } else {
            const payload = {
                ...record,
                type: record.type.toLowerCase(),
                editingId,
                employeeId
            }
            addAllowances(payload)
        }
    };

    return (
        <div className="space-y-5">
            <SectionCardHeader
                title={user?.employeeId._id?.toString() === employeeId.toString() ? "My Allowances & Benefits" : "Allowances & Benefits Management"}
                subtitle={user?.employeeId._id?.toString() === employeeId.toString() ? "View your mobile, petrol and car allowances, including their details and validity." : "Manage employee mobile, petrol and car allowances, including their details and validity."}
                icon={FileText}
                employee={profileData}
            >
                <div className="mb-5 grid gap-3 sm:grid-cols-2">
                    <MiniStat
                        title="Allowance records"
                        value={activeCount}
                        subtitle="Currently active allowances"
                        icon={ClipboardCheck}
                        tone="border-sky-400/20 bg-sky-400/10 text-sky-300"
                    />
                    <MiniStat
                        title="Total monthly amount"
                        value={currency(activeAmount)}
                        subtitle="Combined monthly active allowance amount"
                        icon={HandCoins}
                        tone="border-emerald-400/20 bg-emerald-400/10 text-emerald-300"
                    />
                </div>

                <div className="space-y-5">
                    {Object.entries(TYPES).map(([type, config]) => {
                        const Icon = config.icon;
                        const records = grouped[type] || [];
                        return (
                            <section key={type} className="rounded-2xl border border-[#1B3B5B] bg-[#061426]/55 p-4 sm:p-5">
                                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#3B9EFF]/20 bg-[#155575]/25 text-[#8ED8FF]">
                                            <Icon size={19} />
                                        </div>
                                        <div>
                                            <h3 className={`text-sm font-semibold ${primaryText}`}>{type} Allowance</h3>
                                            <p className={`mt-0.5 text-xs ${mutedText}`}>{config.description}</p>
                                        </div>
                                    </div>
                                    {/* Add Hide Logic */}
                                    {isHR ? <button type="button" onClick={() => openCreate(type)}
                                        className="cursor-pointer inline-flex items-center gap-2 rounded-xl border border-blue-400/30 bg-gradient-to-r from-[#155575] via-[#0E3D56] to-[#082A3C] px-4 py-2.5 text-xs font-semibold text-white hover:brightness-110">
                                        <Plus size={15} /> Add {type}
                                    </button>
                                        : null
                                    }
                                </div>
                                <p className="mb-3 text-xs text-[#8FB4D2]">{records.length} record{records.length === 1 ? "" : "s"}</p>
                                <AllowanceTable type={type} items={records} onEdit={(item) => openEdit(type, item)} user={user} employeeId={employeeId}/>
                            </section>
                        );
                    })}
                </div>
                {isFetchingEmployee && <p className="mt-4 text-xs text-[#7A9BB8]">Loading employee allowances...</p>}
            </SectionCardHeader>

            {isModalOpen && (
                <ModalWrapper setIsModalOpen={setIsModalOpen} title={`${editingId ? "Edit" : "Add"} ${selectedType} Allowance`}>
                    <div className="flex-1 overflow-y-auto py-1 space-y-6 text-slate-100">
                        <Formik
                            key={`${selectedType}-${editingId || "new"}`}
                            initialValues={initialValues}
                            enableReinitialize
                            validationSchema={validationFor(selectedType)}
                            onSubmit={handleSubmit}
                        >
                            {({ dirty }) => (
                                <Form className="flex min-h-0 flex-1 flex-col">
                                    <div className="grid gap-5 overflow-y-auto p-5 sm:grid-cols-2 sm:p-6">
                                        <div className="sm:col-span-2 rounded-xl border border-[#3B9EFF]/15 bg-[#155575]/10 p-3">
                                            <p className="text-xs leading-5 text-[#B8CCDE]">
                                                Enter the details for this {selectedType.toLowerCase()} allowance. All fields are required.
                                            </p>
                                        </div>
                                        {TYPES[selectedType].fields.map((field) => (
                                            <div key={field} className={field === "status" ? "sm:col-span-2" : ""}>
                                                <AllowanceInput name={field} />
                                            </div>
                                        ))}
                                    </div>
                                    <div className="flex flex-wrap justify-end gap-3 border-t border-white/10 bg-[#08182A]/80 p-4 sm:px-6">
                                        <button type="button" onClick={() => setIsModalOpen(false)}
                                            className="cursor-pointer inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-[#D6E8F8] hover:bg-white/[0.08]">
                                            <X size={16} /> Cancel
                                        </button>
                                        <button type="submit" disabled={isAddingAllowances || (editingId && !dirty)}
                                            className="cursor-pointer inline-flex items-center gap-2 rounded-xl border border-blue-400/30 bg-gradient-to-r from-[#155575] via-[#0E3D56] to-[#082A3C] px-5 py-2.5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50">
                                            <Save size={16} /> {isAddingAllowances ? "Saving..." : editingId ? "Save Changes" : `Add ${selectedType}`}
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

export default Allowances;
