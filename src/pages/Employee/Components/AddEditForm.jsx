import { ErrorMessage, Field, Form, Formik } from "formik";
import { Save } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { defaultEmployee, baseEmployeeSchema } from "../Constant";
import apis from "../../../apis";
import { getId } from "../../../utils/helper";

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

const FormFieldError = ({ name }) => (
    <ErrorMessage
        name={name}
        component="p"
        className="mt-1.5 text-sm text-red-400"
    />
);
const AddEditForm = ({
    currentEmployee,
    isEditMode,
    submitEmployeeHandler,
    isViewMode,
    onClose,
    isAddingEmployee,
    isUpdatingEmployee,
}) => {
    const [roles, setRoles] = useState([])
    const [managers, setManagers] = useState([]);
    const [companies, setCompanies] = useState([]);
    const [stations, setStations] = useState([]);
    const [departments, setDepartments] = useState([]);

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

    const { mutate: fetchAllDepartByStation, isPending: isLoadingDepart } = useMutation({
        mutationFn: (value) => apis.getDepartByStationId(value),
        onError: (error) => {
            console.error("error-fetch-department", error);
        },
        onSuccess: (response) => {
            setDepartments(getResponseData(response));
        },
    });

    const { mutate: fetchAllManagers, isPending: isLoadingManagers } = useMutation({
        mutationFn: (values) => apis.fetchManagers(values),
        onError: (error) => {
            console.error("error--fetch-managers", error);
        },
        onSuccess: (response) => {
            setManagers(response?.data?.data || []);
        },
    });

    const { mutate: fetchAllRoles, isPending: isLoadingRoles } = useMutation({
        mutationFn: () => apis.getAllRoles(),
        onError: (error) => {
            console.error("error--fetch-roles", error);
        },
        onSuccess: (response) => {
            setRoles(response?.data?.data);
        },
    });

    useEffect(() => {
        fetchAllCompanies();
        fetchAllRoles();
    }, [fetchAllCompanies]);

    // Load dependent options when an existing employee is opened.
    useEffect(() => {
        const companyId = getId(currentEmployee?.company);
        const stationId = getId(currentEmployee?.station);
        const departmentId = getId(currentEmployee?.department);

        if (companyId) fetchAllStationByCompany(companyId);
        if (stationId) fetchAllDepartByStation(stationId);
        if (stationId && departmentId) {
            fetchAllManagers({ stId: stationId, deptId: departmentId });
        }
    }, [
        currentEmployee,
        fetchAllStationByCompany,
        fetchAllDepartByStation,
        fetchAllManagers,
    ]);
    const isSubmitting = Boolean(isAddingEmployee || isUpdatingEmployee);
    const initialValues = currentEmployee?._id
        ? {
            ...defaultEmployee,
            ...currentEmployee,
            manager: getId(
                currentEmployee?.employeeProfile?.manager ??
                currentEmployee?.manager
            ),
            company: getId(currentEmployee?.company),
            station: getId(currentEmployee?.station),
            department: getId(currentEmployee?.department),
            dob: currentEmployee?.dob?.split("T")[0] || "",
            joiningDate: currentEmployee?.joiningDate?.split("T")[0] || "",
            role: getId(currentEmployee?.role),
            cnicIssueDate: currentEmployee?.cnicIssueDate?.split("T")[0] || "",
            cnicExpiryDate: currentEmployee?.cnicExpiryDate?.split("T")[0] || "",
        }
        : defaultEmployee;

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
        <Formik
            initialValues={initialValues}
            validationSchema={baseEmployeeSchema}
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
                        <div className="grid max-[400px]:grid-cols-1 min-[768px]:grid-cols-2 min-[1020px]:grid-cols-3 gap-4">
                            <div>
                                <label className="mb-2 block text-sm font-medium text-[#B8D4F0]">
                                    Name
                                </label>
                                <Field
                                    name="name"
                                    placeholder="Name"
                                    disabled={isViewMode}
                                    className="w-full capitalize rounded-2xl border border-blue-400/20 bg-[#061426] px-4 py-3 text-[#F0F7FF] placeholder:text-[#7A9BB8] shadow-inner shadow-black/20 transition-all duration-200 focus:border-[#3B9EFF]/70 focus:outline-none focus:ring-2 focus:ring-[#3B9EFF]/15 disabled:cursor-not-allowed disabled:opacity-50"
                                />
                                <FormFieldError name="name" />
                            </div>
                            <div>
                                <label className="mb-2 block text-sm font-medium text-[#B8D4F0]">
                                    Email
                                </label>
                                <Field
                                    name="email"
                                    type="email"
                                    placeholder="Email"
                                    disabled={
                                        isEditMode ||
                                        isViewMode
                                    }
                                    className="w-full rounded-2xl border border-blue-400/20 bg-[#061426] px-4 py-3 text-[#F0F7FF] placeholder:text-[#7A9BB8] shadow-inner shadow-black/20 transition-all duration-200 focus:border-[#3B9EFF]/70 focus:outline-none focus:ring-2 focus:ring-[#3B9EFF]/15 disabled:cursor-not-allowed disabled:opacity-50"
                                />
                                <FormFieldError name="email" />
                            </div>
                            <div>
                                <label className="mb-2 block text-sm font-medium text-[#B8D4F0]">
                                    Father Name
                                </label>
                                <Field
                                    name="fatherName"
                                    type="text"
                                    placeholder="Enter Father Name"
                                    disabled={
                                        isViewMode
                                    }
                                    className="w-full capitalize rounded-2xl border border-blue-400/20 bg-[#061426] px-4 py-3 text-[#F0F7FF] placeholder:text-[#7A9BB8] shadow-inner shadow-black/20 transition-all duration-200 focus:border-[#3B9EFF]/70 focus:outline-none focus:ring-2 focus:ring-[#3B9EFF]/15 disabled:cursor-not-allowed disabled:opacity-50"
                                />
                                <FormFieldError name="fatherName" />
                            </div>
                            <div>
                                <label className="mb-2 block text-sm font-medium text-[#B8D4F0]">
                                    Cnic
                                </label>
                                <Field
                                    name="cnic"
                                    type="text"
                                    placeholder="eg: 4XXXXXXXXXXXX"
                                    disabled={
                                        isEditMode ||
                                        isViewMode
                                    }
                                    className="w-full rounded-2xl border border-blue-400/20 bg-[#061426] px-4 py-3 text-[#F0F7FF] placeholder:text-[#7A9BB8] shadow-inner shadow-black/20 transition-all duration-200 focus:border-[#3B9EFF]/70 focus:outline-none focus:ring-2 focus:ring-[#3B9EFF]/15 disabled:cursor-not-allowed disabled:opacity-50"
                                />
                                <FormFieldError name="cnic" />
                            </div>
                            <div>
                                <label className="mb-2 block text-sm font-medium text-[#B8D4F0]">
                                    CNIC Issue Date
                                </label>
                                <Field
                                    name="cnicIssueDate"
                                    type="date"
                                    disabled={isViewMode}
                                    className="w-full rounded-2xl border border-blue-400/20 bg-[#061426] px-4 py-3 text-[#F0F7FF] shadow-inner shadow-black/20 transition-all duration-200 focus:border-[#3B9EFF]/70 focus:outline-none focus:ring-2 focus:ring-[#3B9EFF]/15 disabled:cursor-not-allowed disabled:opacity-50"
                                />
                                <FormFieldError name="cnicIssueDate" />
                            </div>
                            <div>
                                <label className="mb-2 block text-sm font-medium text-[#B8D4F0]">
                                    CNIC Expiry Date
                                </label>
                                <Field
                                    name="cnicExpiryDate"
                                    type="date"
                                    disabled={isViewMode}
                                    className="w-full rounded-2xl border border-blue-400/20 bg-[#061426] px-4 py-3 text-[#F0F7FF] shadow-inner shadow-black/20 transition-all duration-200 focus:border-[#3B9EFF]/70 focus:outline-none focus:ring-2 focus:ring-[#3B9EFF]/15 disabled:cursor-not-allowed disabled:opacity-50"
                                />
                                <FormFieldError name="cnicExpiryDate" />
                            </div>
                            <div>
                                <label className="mb-2 block text-sm font-medium text-[#B8D4F0]">
                                    Phone Number
                                </label>
                                <Field
                                    name="phone"
                                    type="text"
                                    placeholder="eg: 03XXXXXXXXX"
                                    disabled={
                                        isViewMode
                                    }
                                    className="w-full rounded-2xl border border-blue-400/20 bg-[#061426] px-4 py-3 text-[#F0F7FF] placeholder:text-[#7A9BB8] shadow-inner shadow-black/20 transition-all duration-200 focus:border-[#3B9EFF]/70 focus:outline-none focus:ring-2 focus:ring-[#3B9EFF]/15 disabled:cursor-not-allowed disabled:opacity-50"
                                />
                                <FormFieldError name="phone" />
                            </div>
                            <div>
                                <label className="mb-2 block text-sm font-medium text-[#B8D4F0]">
                                    Emergency Phone Number
                                </label>
                                <Field
                                    name="emergencyPhone"
                                    placeholder="eg: 03XXXXXXXXX"
                                    disabled={isViewMode}
                                    className="w-full rounded-2xl border border-blue-400/20 bg-[#061426] px-4 py-3 text-[#F0F7FF] placeholder:text-[#7A9BB8] shadow-inner shadow-black/20 transition-all duration-200 focus:border-[#3B9EFF]/70 focus:outline-none focus:ring-2 focus:ring-[#3B9EFF]/15 disabled:cursor-not-allowed disabled:opacity-50"
                                />
                                <FormFieldError name="emergencyPhone" />
                            </div>
                            <div>
                                <label className="mb-2 block text-sm font-medium text-[#B8D4F0]">
                                    Permanent Address
                                </label>
                                <Field
                                    name="permanentAddress"
                                    type="text"
                                    placeholder="Employee's permanent address"
                                    disabled={
                                        isViewMode
                                    }
                                    className="w-full capitalize rounded-2xl border border-blue-400/20 bg-[#061426] px-4 py-3 text-[#F0F7FF] placeholder:text-[#7A9BB8] shadow-inner shadow-black/20 transition-all duration-200 focus:border-[#3B9EFF]/70 focus:outline-none focus:ring-2 focus:ring-[#3B9EFF]/15 disabled:cursor-not-allowed disabled:opacity-50"
                                />
                                <FormFieldError name="permanentAddress" />
                            </div>
                            <div>
                                <label className="mb-2 block text-sm font-medium text-[#B8D4F0]">
                                    Temporary Address
                                </label>
                                <Field
                                    name="temporaryAddress"
                                    placeholder="Employee's temporary address"
                                    disabled={isViewMode}
                                    className="w-full capitalize rounded-2xl border border-blue-400/20 bg-[#061426] px-4 py-3 text-[#F0F7FF] placeholder:text-[#7A9BB8] shadow-inner shadow-black/20 transition-all duration-200 focus:border-[#3B9EFF]/70 focus:outline-none focus:ring-2 focus:ring-[#3B9EFF]/15 disabled:cursor-not-allowed disabled:opacity-50"
                                />
                                <FormFieldError name="temporaryAddress" />
                            </div>
                            <div>
                                <label className="mb-2 block text-sm font-medium text-[#B8D4F0]">
                                    Gender
                                </label>
                                <CustomSelect
                                    value={values.gender}
                                    disabled={isViewMode}
                                    placeholder="Select Gender"
                                    onChange={(value) => setFieldValue("gender", value)}
                                    options={[
                                        { value: "male", label: "Male" },
                                        { value: "female", label: "Female" },
                                        { value: "other", label: "Other" }
                                    ]}
                                />
                                <FormFieldError name="gender" />
                            </div>
                            <div>
                                <label className="mb-2 block text-sm font-medium text-[#B8D4F0]">
                                    Marital Status
                                </label>
                                <CustomSelect
                                    value={values.maritalStatus}
                                    disabled={isViewMode}
                                    placeholder="Select Marital Status"
                                    onChange={(value) => setFieldValue("maritalStatus", value)}
                                    options={[
                                        { value: "married", label: "Married" },
                                        { value: "single", label: "Single" },
                                        { value: "widowed", label: "Widow" },
                                        { value: "divorced", label: "Divorced" },
                                        { value: "separated", label: "Separated" },
                                    ]}
                                />
                                <FormFieldError name="maritalStatus" />
                            </div>
                            <div>
                                <label className="mb-2 block text-sm font-medium text-[#B8D4F0]">
                                    Date Of Birth
                                </label>
                                <Field
                                    name="dob"
                                    type="date"
                                    disabled={isViewMode}
                                    className="w-full rounded-2xl border border-blue-400/20 bg-[#061426] px-4 py-3 text-[#F0F7FF] placeholder:text-[#7A9BB8] shadow-inner shadow-black/20 transition-all duration-200 focus:border-[#3B9EFF]/70 focus:outline-none focus:ring-2 focus:ring-[#3B9EFF]/15 disabled:cursor-not-allowed disabled:opacity-50"
                                />
                                <FormFieldError name="dob" />
                            </div>
                            <div>
                                <label className="mb-2 block text-sm font-medium text-[#B8D4F0]">
                                    Company
                                </label>
                                <CustomSelect
                                    value={values.company}
                                    disabled={isViewMode || isLoadingCompanies}
                                    loading={isLoadingCompanies}
                                    placeholder="Select Company"
                                    onChange={(companyId) => {
                                        setFieldValue("company", companyId);
                                        setFieldValue("station", "");
                                        setFieldValue("department", "");
                                        setFieldValue("manager", "");
                                        setStations([]);
                                        setDepartments([]);
                                        setManagers([]);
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
                                    disabled={isViewMode || !values.company || isLoadingStations}
                                    loading={isLoadingStations}
                                    placeholder="Select Station"
                                    onChange={(stationId) => {
                                        setFieldValue("station", stationId);
                                        setFieldValue("department", "");
                                        setFieldValue("manager", "");
                                        setDepartments([]);
                                        setManagers([]);
                                        if (stationId) fetchAllDepartByStation(stationId);
                                    }}
                                    options={stations.map((station) => ({ value: station._id, label: station.name }))}
                                />
                                <FormFieldError name="station" />
                            </div>
                            <div>
                                <label className="mb-2 block text-sm font-medium text-[#B8D4F0]">
                                    Department
                                </label>
                                <CustomSelect
                                    value={values.department}
                                    disabled={isViewMode || !values.station || isLoadingDepart}
                                    loading={isLoadingDepart}
                                    placeholder="Select Department"
                                    onChange={(departmentId) => {
                                        setFieldValue("department", departmentId);
                                        setFieldValue("manager", "");
                                        setManagers([]);
                                        if (values.station && departmentId) {
                                            fetchAllManagers({ stId: values.station, deptId: departmentId });
                                        }
                                    }}
                                    options={departments.map((department) => ({ value: department._id, label: department.name }))}
                                />
                                <FormFieldError name="department" />
                            </div>
                            <div>
                                <label className="mb-2 block text-sm font-medium text-[#B8D4F0]">
                                    Managers
                                </label>
                                <CustomSelect
                                    value={values.manager}
                                    disabled={isViewMode || !values.station || !values.department || isLoadingManagers}
                                    loading={isLoadingManagers}
                                    placeholder="Select Manager"
                                    onChange={(manager) => setFieldValue("manager", manager)}
                                    options={managers.map((manager) => ({
                                        value: manager._id,
                                        label: `${manager.name} - ${manager?.role?.name || ""}`,
                                    }))}
                                />
                                <FormFieldError name="manager" />
                            </div>
                            <div>
                                <label className="mb-2 block text-sm font-medium text-[#B8D4F0]">
                                    Designation
                                </label>
                                <Field
                                    name="designation"
                                    type="text"
                                    placeholder="Employee's job title"
                                    disabled={
                                        isViewMode
                                    }
                                    className="w-full capitalize rounded-2xl border border-blue-400/20 bg-[#061426] px-4 py-3 text-[#F0F7FF] placeholder:text-[#7A9BB8] shadow-inner shadow-black/20 transition-all duration-200 focus:border-[#3B9EFF]/70 focus:outline-none focus:ring-2 focus:ring-[#3B9EFF]/15 disabled:cursor-not-allowed disabled:opacity-50"
                                />
                                <FormFieldError name="designation" />
                            </div>
                            <div>
                                <label className="mb-2 block text-sm font-medium text-[#B8D4F0]">
                                    Role
                                </label>
                                <CustomSelect
                                    value={values.role}
                                    disabled={isViewMode || !values.station || !values.department || isLoadingRoles}
                                    loading={isLoadingRoles}
                                    placeholder="Select Role"
                                    onChange={(role) => setFieldValue("role", role)}
                                    options={roles.map((role) => ({
                                        value: role._id,
                                        label: `${role.name}`,
                                    }))}
                                />
                                <FormFieldError name="role" />
                            </div>
                            <div>
                                <label className="mb-2 block text-sm font-medium text-[#B8D4F0]">
                                    Joining Date
                                </label>
                                <Field
                                    type="date"
                                    name="joiningDate"
                                    disabled={isViewMode}
                                    className="w-full rounded-2xl border border-blue-400/20 bg-[#061426] px-4 py-3 text-[#F0F7FF] placeholder:text-[#7A9BB8] shadow-inner shadow-black/20 transition-all duration-200 focus:border-[#3B9EFF]/70 focus:outline-none focus:ring-2 focus:ring-[#3B9EFF]/15 disabled:cursor-not-allowed disabled:opacity-50"
                                />
                                <FormFieldError name="joiningDate" />
                            </div>
                            <div>
                                <label className="mb-2 block text-sm font-medium text-[#B8D4F0]">
                                    Salary
                                </label>
                                <Field
                                    type="text"
                                    name="salary"
                                    placeholder="Employee salary"
                                    disabled={isViewMode}
                                    className="w-full rounded-2xl border border-blue-400/20 bg-[#061426] px-4 py-3 text-[#F0F7FF] placeholder:text-[#7A9BB8] shadow-inner shadow-black/20 transition-all duration-200 focus:border-[#3B9EFF]/70 focus:outline-none focus:ring-2 focus:ring-[#3B9EFF]/15 disabled:cursor-not-allowed disabled:opacity-50"
                                />
                                <FormFieldError name="salary" />
                            </div>
                            <div>
                                <label className="mb-2 block text-sm font-medium text-[#B8D4F0]">
                                    Working Status
                                </label>
                                <CustomSelect
                                    value={values.workingStatus}
                                    disabled={isViewMode}
                                    placeholder="Select Working Status"
                                    onChange={(value) => setFieldValue("workingStatus", value)}
                                    options={[
                                        { value: "probation", label: "Probation" },
                                        { value: "contract", label: "Contract" },
                                        { value: "permanent", label: "Permanent" },
                                        { value: "internship", label: "Internship" },
                                    ]}
                                />
                                <FormFieldError name="workingStatus" />
                            </div>
                        </div>
                        {!isViewMode && (
                            <div className="flex gap-3 border-t border-blue-400/15 px-6 py-5">
                                <button
                                    type="button"
                                    disabled={
                                        isSubmitting
                                    }
                                    onClick={onClose}
                                    className="flex-1 cursor-pointer rounded-2xl border border-blue-400/25 bg-[#081C34] py-3.5 font-medium text-[#B8D4F0] transition-all duration-200 hover:border-blue-400/50 hover:bg-blue-500/10 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={
                                        isSubmitting ||
                                        isLoadingManagers
                                    }
                                    className="font-semibold flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-2xl border border-blue-400/30 bg-gradient-to-r from-[#155575] via-[#0E3D56] to-[#082A3C] py-3.5 text-white shadow-[0_8px_24px_rgba(21,85,117,0.25)] transition-all duration-200 hover:shadow-[0_8px_28px_rgba(21,85,117,0.4)] disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    <Save size={20} />
                                    {isEditMode
                                        ? "Update Employee"
                                        : "Add Employee"}
                                    {isSubmitting && (
                                        <svg
                                            className="loader h-5 w-5"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                        >
                                            <circle
                                                cx="12"
                                                cy="12"
                                                r="9"
                                                stroke="rgba(255,255,255,0.2)"
                                                strokeWidth="3"
                                            />
                                            <path
                                                d="M12 3a9 9 0 019 9"
                                                stroke="white"
                                                strokeWidth="3"
                                                strokeLinecap="round"
                                            />
                                        </svg>
                                    )}
                                </button>
                            </div>
                        )}
                    </Form>
                )
            }
            }
        </Formik>
    );
};
export default AddEditForm;
