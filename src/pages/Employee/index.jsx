import { useEffect, useState } from 'react';
import { Plus, Edit2 } from 'lucide-react';
import Button from '../../components/Button';
import { useMutation } from '@tanstack/react-query';
import apis from '../../apis';
import { formatDate1, getAvatarData } from '../../utils/helper';
import Pagination from '../../components/Pagination';
import ModalWrapper from '../../components/ModalWrapper';
import ViewMode from './../Employee/Components/ViewMode';
import AddEditForm from './../Employee/Components/AddEditForm';
import SkeletonRow from '../../components/SkeletonRow';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

export default function Employees() {
    const navigate = useNavigate();
    const [employees, setEmployees] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [perPage] = useState(5);
    const [pagination, setPagination] = useState({});
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);
    const [isViewMode, setIsViewMode] = useState(false);
    const [currentEmployee, setCurrentEmployee] = useState({});

    const openCreateModal = () => {
        setIsEditMode(false);
        setIsViewMode(false);
        setIsModalOpen(true);
    };

    const openEditModal = (emp) => {
        setCurrentEmployee({ ...emp });
        setIsEditMode(true);
        setIsViewMode(false);
        setIsModalOpen(true);
    };

    const openCloseModal = () => {
        setIsModalOpen(!isModalOpen);
        setCurrentEmployee({})
    }

    const submitEmployeeHandler = (formData, editMode, employeeId) => {
        if (editMode) {
            const {
                email,
                allowances,
                jobDescription,
                jobDescriptionHistory,
                promotions,
                salaryHistory,
                ...formDataToSubmit
            } = formData;
            mutateUpdateEmployee({ employeeId, formDataToSubmit });
            return;
        }
        mutateAddEmployee(formData);
    };

    const { mutate: mutateFetchEmlpoyees, isPending: isloading } = useMutation({
        mutationFn: (query) => apis.fetchEmployees(query),
        onError: (error) => {
            console.error("error--login", error);
        },
        onSuccess: ({ data }) => {
            setEmployees(data.data.data || []);
            setPagination(data.data.pagination || {});
        },
    });

    const closeEmployeeModal = () => {
        setIsModalOpen(false);
        setCurrentEmployee(null);
    };

    const { mutate: mutateAddEmployee, isPending: isAddingEmployee } = useMutation({
        mutationFn: (value) => apis.addEmployees(value),
        onError: (error) => {
            toast.error(error?.response?.data?.message || error?.message || "Failed to add employee");
            console.error("error--add-employee", error);
        },
        onSuccess: () => {
            mutateFetchEmlpoyees({ page: currentPage, limit: perPage });
            closeEmployeeModal();
            toast.success("Employee added successfully");
        },
    });

    const { mutate: mutateUpdateEmployee, isPending: isUpdatingEmployee } = useMutation({
        mutationFn: ({ employeeId, formDataToSubmit }) => apis.updateEmployee({ employeeId, formDataToSubmit }),
        onError: (error) => {
            toast.error(
                error?.response?.data?.message ||
                error?.message ||
                "Failed to update employee"
            );
            console.error("error--update-employee", error);
        },
        onSuccess: () => {
            mutateFetchEmlpoyees({ page: currentPage, limit: perPage });
            closeEmployeeModal();
            toast.success("Employee updated successfully");
        },
    });

    const totalPages = pagination.totalPages || 1;
    const totalDocs = pagination.totalDocs || 0;

    const handlePageChange = (page) => {
        if (page < 1 || page > totalPages) return;
        setCurrentPage(page);
    };

    useEffect(() => {
        mutateFetchEmlpoyees({ page: currentPage, limit: perPage });
    }, [currentPage, perPage]);

    console.log("this is employees", employees[1])

    return (
        <div className="space-y-8 text-slate-100">
            <div
                className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"
                data-aos="fade-up-right"
                data-aos-offset="200"
                data-aos-delay="50"
                data-aos-duration="1300"
            >
                <div>
                    <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F0F7FF]">
                        Employee Directory & Profiles
                    </h1>
                    <p className="mt-1.5 text-sm text-[#7A9BB8]">
                        Browse employee records, view quick summaries, edit information, and access detailed employee profiles.
                    </p>
                </div>
                <Button
                    onClick={openCreateModal}
                    icon={<Plus size={20} />}
                    text={"Add Employee"}
                    className={"px-6 py-3 rounded-2xl gap-2 shadow-lg shadow-sky-950/30 hover:shadow-sky-900/40 transition-all border border-blue-400/30 bg-gradient-to-r from-[#155575] via-[#0E3D56] to-[#082A3C]"}
                />
            </div>

            {/* Employees Table */}
            <div
                className="max-h-[660px] overflow-y-auto overflow-x-auto rounded-2xl border border-blue-400/15 bg-[#08182A]/90 shadow-[0_12px_40px_rgba(2,8,23,0.35)] backdrop-blur-xl custom-sidebar-scroll"
                data-aos="zoom-in-up"
                data-aos-offset="200"
                data-aos-delay="50"
                data-aos-duration="1300"
            >
                <table className="w-full min-w-[750px]">
                    <thead className="sticky top-0 z-10 bg-[#0B1E33]/95 backdrop-blur-xl">
                        <tr className="border-b border-blue-400/15">
                            <th className="px-8 py-5 text-left text-xs font-semibold uppercase tracking-wider text-[#8EACC7]">
                                Name
                            </th>
                            <th className="px-6 py-5 text-center text-xs font-semibold uppercase tracking-wider text-[#8EACC7]">
                                Company
                            </th>
                            <th className="px-6 py-5 text-center text-xs font-semibold uppercase tracking-wider text-[#8EACC7]">
                                Station
                            </th>
                            <th className="px-6 py-5 text-center text-xs font-semibold uppercase tracking-wider text-[#8EACC7]">
                                Department
                            </th>
                            <th className="px-6 py-5 text-center text-xs font-semibold uppercase tracking-wider text-[#8EACC7]">
                                Join Date
                            </th>
                            <th className="w-24 px-4 py-5 text-center text-xs font-semibold uppercase tracking-wider text-[#8EACC7]">
                                Actions
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-blue-400/[0.08]">
                        {isloading
                            ? Array.from({ length: 1 }).map((_, i) => (
                                <SkeletonRow key={i} />
                            ))
                            : employees.map((emp) => (
                                <tr
                                    key={emp._id}
                                    className="cursor-pointer group transition-all duration-200 hover:bg-[#12304A]/35"
                                    onClick={() => navigate(`/hr/employee-management/${emp._id}`)}
                                >
                                    {/* Employee Name */}
                                    <td className="px-8 py-5">
                                        <div className="flex items-center gap-4">
                                            {
                                                emp?.profilePhotoUrl && emp?.profilePhotoUrl?.url != "" ?
                                                    <img src={emp?.profilePhotoUrl?.url} className="rounded-xl h-11 w-12 shadow-lg shadow-black/20 transition-transform duration-200 group-hover:scale-105 border border-white/10" />
                                                    : <div
                                                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 text-base font-bold text-white shadow-lg shadow-black/20 transition-transform duration-200 group-hover:scale-105"
                                                        style={{
                                                            backgroundColor: getAvatarData(
                                                                emp?.name
                                                            ).color
                                                        }}
                                                    >
                                                        {getAvatarData(emp?.name).initials}
                                                    </div>
                                            }
                                            <div className="min-w-0">
                                                <p className="mb-1.5 w-fit rounded-full border border-[#3B9EFF]/20 bg-[#155575]/20 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-[#7BC9F0]">
                                                    {emp.empPrefix}
                                                </p>
                                                <p className="my-1 cursor-pointer text-sm font-semibold text-[#F0F7FF] transition-colors hover:text-[#7BC9F0]">
                                                    {emp?.name}
                                                </p>
                                                <p className="truncate text-xs text-[#7A9BB8]">
                                                    {emp.email}
                                                </p>
                                            </div>
                                        </div>
                                    </td>
                                    {/* Company */}
                                    <td className="px-6 py-5 text-center">
                                        <span className="inline-flex items-center rounded-full border border-blue-400/15 bg-[#0D2942]/80 px-4 py-2 text-xs font-medium tracking-wide text-[#C1D9EC]">
                                            {emp?.company?.name}
                                        </span>
                                    </td>
                                    {/* station */}
                                    <td className="px-6 py-5 text-center">
                                        <span className="inline-flex items-center rounded-full border border-blue-400/15 bg-[#0D2942]/80 px-4 py-2 text-xs font-medium tracking-wide text-[#C1D9EC]">
                                            {emp?.station?.name}
                                        </span>
                                    </td>
                                    {/* Department */}
                                    <td className="px-6 py-5 text-center">
                                        <span className="inline-flex items-center rounded-full border border-blue-400/15 bg-[#0D2942]/80 px-4 py-2 text-xs font-medium tracking-wide text-[#C1D9EC]">
                                            {emp?.department?.name}
                                        </span>
                                    </td>
                                    {/* Joining Date */}
                                    <td className="px-6 py-5 text-center text-sm font-medium text-[#B8D4F0]">
                                        {formatDate1(emp?.joiningDate)}
                                    </td>
                                    {/* Actions */}
                                    <td className="px-4 py-5">
                                        <div className="flex items-center justify-center gap-2">
                                            <button
                                                onClick={(e) => { e.stopPropagation(); openEditModal(emp) }}
                                                className="cursor-pointer rounded-xl border border-transparent p-2.5 text-[#7A9BB8] transition-all duration-200 hover:border-blue-400/20 hover:bg-blue-400/10 hover:text-blue-300"
                                                title="Edit Employee"
                                            >
                                                <Edit2 size={17} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
                <Pagination pagination={pagination} onClick={handlePageChange} currentPage={currentPage} totalPages={totalPages} totalDocs={totalDocs} />
            )}

            {/* ADD / EDIT / VIEW EMPLOYEE MODAL */}
            {isModalOpen && (
                <ModalWrapper
                    setIsModalOpen={openCloseModal}
                    title={
                        isViewMode
                            ? "Employee Details"
                            : isEditMode
                                ? "Edit Employee"
                                : "Add New Employee"
                    }
                >
                    <div className="flex-1 overflow-y-auto p-6 space-y-6 text-slate-100">
                        {/* Profile Header */}
                        {
                            isEditMode && (
                                <div className="flex items-center gap-4 rounded-2xl border border-sky-400/15 bg-slate-900/50 p-4">
                                    <div className={`w-20 h-20 rounded-3xl flex items-center justify-center text-4xl font-bold text-white`} style={{ backgroundColor: getAvatarData(currentEmployee?.name).color }}>
                                        {getAvatarData(currentEmployee.name || "").initials}
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-semibold text-white">{currentEmployee?.name}</h3>
                                        <p className="text-slate-400">{currentEmployee.email}</p>
                                    </div>
                                </div>
                            )
                        }

                        {isViewMode ? (
                            <ViewMode currentEmployee={currentEmployee} />
                        ) : (
                            <AddEditForm
                                currentEmployee={currentEmployee}
                                isEditMode={isEditMode}
                                isViewMode={isViewMode}
                                submitEmployeeHandler={submitEmployeeHandler}
                                onClose={closeEmployeeModal}
                                isAddingEmployee={isAddingEmployee}
                                isUpdatingEmployee={isUpdatingEmployee}
                            />
                        )}
                    </div>
                </ModalWrapper>
            )}
        </div>
    );
}
