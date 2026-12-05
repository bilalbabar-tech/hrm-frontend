import { useState, useEffect, useLayoutEffect, useRef } from "react";
import { Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import Sidebar from "../../components/Sidebar";
import Dashboard from "../../pages/Dashboard";
import RolesPermissions from "../../pages/RolesPermissions"
import {
    ArrowLeft,
    ArrowRight,
    Bell,
    ChevronRight,
    Menu,
    ShieldCheck,
} from "lucide-react";
import Employees from '../../pages/Employee';
import { useSelector } from "react-redux";
import { getAvatarData } from "../../utils/helper";
import EmployeeDetail from "../../pages/Employee/EmployeeDetail";
import MyProfile from "../../pages/MyProfile";
import Evaluations from "../../pages/GeneralModules/MyEvaluation";
import EvaluationForm from "../../pages/GeneralModules/EvaluationForm";
import HrEvaluation from "../../pages/HrModules/HrEvaluation";
import ProtectedRoute from "../../components/ProtectedRoute";
import Settings from "../../pages/GeneralModules/ProfileSetting";
import MyDashboard from "../../pages/GeneralModules/MyDashboard";

export const DashboardLayout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const location = useLocation();

    const { user } = useSelector(
        (state) => state.auth
    );

    // console.log("this is header user", user.employeeId.profilePhotoUrl.url)

    const pageTitle =
        location.pathname === "/dashboard"
            ? "Dashboard"
            : location.pathname
                .split("/")
                .filter(Boolean)
                .pop()
                ?.replace(/[-_]/g, " ")
                .replace(/\b\w/g, (letter) => letter.toUpperCase()) || "Dashboard";

    useEffect(() => {
        const mainContainer = document.querySelector(
            "[data-main-scroll]"
        );

        if (mainContainer) {
            mainContainer.scrollTo({
                top: 0,
                left: 0,
                behavior: "instant",
            });
        }
    }, [location.pathname]);

    const mainRef = useRef(null);

    useLayoutEffect(() => {
        if (mainRef.current) {
            mainRef.current.scrollTo({
                top: 0,
                left: 0,
                behavior: "instant",
            });
        }
    }, [location.pathname]);

    return (
        <div className="relative flex h-screen overflow-hidden bg-[#020a14] font-['Inter',system-ui,sans-serif] text-[#f0f7ff]">
            {/* Shared dark-blue background theme */}
            <div
                aria-hidden="true"
                className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
            >
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(26,111,196,0.24),transparent_55%),radial-gradient(ellipse_55%_45%_at_90%_80%,rgba(15,76,138,0.2),transparent_50%),radial-gradient(ellipse_45%_40%_at_5%_70%,rgba(34,139,230,0.1),transparent_50%),linear-gradient(165deg,#020a14_0%,#041222_40%,#03182e_100%)]" />
                <div className="absolute inset-0 opacity-[0.045] [background:repeating-linear-gradient(0deg,transparent,transparent_11px,rgba(59,158,255,0.6)_11px,rgba(59,158,255,0.6)_12px)]" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_75%_at_50%_50%,transparent_35%,rgba(0,0,0,0.5)_100%)]" />
                <div className="absolute -left-24 top-28 h-64 w-64 rounded-full bg-sky-500/[0.07] blur-3xl" />
                <div className="absolute -bottom-24 right-10 h-80 w-80 rounded-full bg-blue-600/[0.08] blur-3xl" />
            </div>

            <div className="relative z-10 flex h-full w-full min-w-0">
                <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

                <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
                    {/* Top bar */}
                    <header className="relative flex h-[72px] shrink-0 items-center justify-between border-b border-sky-300/10 bg-[#061426]/75 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
                        <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/40 to-transparent" />

                        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                            <button
                                type="button"
                                onClick={() => setSidebarOpen((previous) => !previous)}
                                aria-label={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
                                className="cursor-pointer group flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.03] text-slate-300 transition duration-200 hover:border-sky-400/30 hover:bg-sky-400/[0.08] hover:text-sky-200 focus:outline-none focus:ring-2 focus:ring-sky-400/40"
                            >
                                {sidebarOpen ? (
                                    <ArrowLeft size={19} className="transition-transform group-hover:-translate-x-0.5" />
                                ) : (
                                    <ArrowRight size={19} className="transition-transform group-hover:-translate-x-0.5" />
                                    // <Menu size={20} className="transition-transform group-hover:scale-105" />
                                )}
                            </button>

                            <div className="min-w-0">
                                <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-sky-300/70">
                                    <ShieldCheck size={13} />
                                    <span className="text-lg font-bold">HRM</span>
                                    {/* <ChevronRight size={18} className="text-slate-600" /> */}
                                    {/* <span className="truncate text-slate-400">CRM</span> */}
                                    {/* <span className="mt-0.5 truncate font-semibold tracking-widest text-white text-lg">
                                        {pageTitle}
                                    </span> */}
                                </div>
                            </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-3 sm:gap-5">
                            {/* <button
                                type="button"
                                aria-label="Notifications"
                                className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.03] text-slate-300 transition hover:border-sky-400/30 hover:bg-sky-400/[0.08] hover:text-sky-200 focus:outline-none focus:ring-2 focus:ring-sky-400/40"
                            >
                                <Bell size={19} />
                                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.8)] ring-2 ring-[#061426]" />
                            </button>

                            <div className="hidden h-8 w-px bg-white/10 sm:block" /> */}

                            <Link
                                to={'/employee/profile/settings'}
                                // type="button"
                                aria-label="User profile"
                                className="flex items-center gap-3 rounded-xl max-[450px]:p-0 p-2 text-left transition hover:bg-white/[0.04] focus:outline-none focus:ring-2 focus:ring-sky-400/40"
                            >
                                {
                                    user?.employeeId?.profilePhotoUrl && user?.employeeId?.profilePhotoUrl?.url != "" ?
                                        <div className="max-[450px]:flex max-[450px]:gap-2 max-[450px]:justify-end max-[450px]:items-center min-[768px]:flex min-[768px]:justify-center min-[768px]:items-center min-[768px]:gap-2">
                                            <img src={user?.employeeId?.profilePhotoUrl?.url} className="rounded h-10 w-11" />
                                            <div>
                                                <p className="max-[450px]:text-xs text-sm font-medium leading-4 text-slate-100 capitalize">{user?.employeeId?.name}</p>
                                                <p className="mt-1 max-[450px]:text-[11px] max-[450px]:truncate max-[450px]:w-28 text-xs text-slate-500 capitalize">{user?.employeeId?.designation}</p>
                                            </div>
                                        </div>
                                        : <>
                                            <div
                                                className="flex h-9 w-9 items-center justify-center rounded-xl text-sm font-bold shadow-[0_0_24px_rgba(14,116,220,0.18)]"
                                                style={{ background: getAvatarData(user?.employeeId?.name || "").color }}
                                            >
                                                {user ? getAvatarData(user?.employeeId?.name || "").initials : ""}
                                            </div>
                                            <div className="hidden sm:block">
                                                <p className="text-sm font-medium leading-4 text-slate-100 capitalize">{user?.employeeId?.name}</p>
                                                <p className="mt-1 text-xs text-slate-500 capitalize">{user?.employeeId?.designation}</p>
                                            </div>
                                        </>
                                }
                            </Link>
                        </div>
                    </header>

                    {/* Main content */}
                    <main className="relative flex-1 overflow-auto p-4 sm:p-6 lg:p-8 custom-sidebar-scroll" data-main-scroll ref={mainRef}>
                        <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/10 to-transparent" />
                        <div className="relative mx-auto min-h-full w-full max-w-[1800px]">
                            <Routes>
                                <Route exact path="/*" element={<Navigate to={"/employee/dashboard"} replace />} />
                                {/* <Route path="/hr/employee-management" element={<Employees />} /> */}
                                <Route
                                    path="/hr/employee-management"
                                    element={
                                        <ProtectedRoute
                                            module="hr-employees-management"
                                            action="edit"
                                        >
                                            <Employees />
                                        </ProtectedRoute>
                                    }
                                />
                                <Route path="/hr/employee-management/:id" element={<EmployeeDetail />} />
                                <Route 
                                    path="/hr/performance-evaluation" 
                                    element={
                                        <ProtectedRoute
                                            module="hr-performance-evaluation"
                                            action="edit"
                                        >
                                            <HrEvaluation />
                                        </ProtectedRoute>
                                    }
                                />
                                <Route path="/employee/dashboard" element={<MyDashboard />} />
                                <Route path="/employee/profile" element={<MyProfile />} />
                                <Route path="/employee/my-evaluation" element={<Evaluations />} />
                                <Route path="/employee/evaluation-form" element={<EvaluationForm />} />
                                <Route 
                                    path="/administartion/roles-permissions" 
                                    element={
                                        <ProtectedRoute
                                            module="administartion-roles-permissions"
                                            action="edit"
                                        >
                                            <RolesPermissions />
                                        </ProtectedRoute>
                                    } 
                                />
                                <Route path="/employee/profile/settings" element={<Settings />} />
                                {/* Fallback: unknown route → dashboard */}
                                {/* <Route path="*" element={<Navigate to="/dashboard" replace />} /> */}
                            </Routes>
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
};

export default DashboardLayout;
