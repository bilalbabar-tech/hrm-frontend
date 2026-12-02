import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ChevronDown,
  UserCheck,
  Bell,
  Award as Trophy,
  Lock,
  Calendar,
  LayoutDashboard,
  UserRound,
  ClipboardCheck,
  FilePenLine,
  ClipboardList,
  Users,
  ShieldCheck,
  BriefcaseBusiness,
  PanelsTopLeft,
  SlidersHorizontal,
  LogOut,
} from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../redux/slices/authSlice';
import logo from '../assets/ts-logo.png';
import logoS from '../assets/ts-logo-s.png';
import apis from '../apis';
import pasl from "../assets/pasl-logo.png";
import bns from "../assets/bns-logo.png";
import { getAvatarData } from '../utils/helper';

const sidebarSections = [
  {
    title: "HR Modules",
    items: [
      { icon: LayoutDashboard, label: "Employees Dashboard", path: "/hr/employee-dashboard", module: "hr-employees-dashboard" },
      // { icon: CalendarCheck, label: "Employees Attendance", path: "/hr/employee-attendance", module: "hr-employees-attendance" },
      // { icon: Wallet, label: "Employees Payroll", path: "/hr/employee-payroll", module: "hr-employees-payroll" },
      // { icon: CalendarDays, label: "Employees Leave", path: "/hr/employee-leave", module: "hr-employees-leave" },
      { icon: Users, label: "Employees Management", path: "/hr/employee-management", module: "hr-employees-management" },
      { icon: ClipboardList, label: "Performance Evaluations", path: "/hr/performance-evaluation", module: "hr-performance-evaluation" },
    ]
  },
  {
    title: "General Modules",
    items: [
      { icon: LayoutDashboard, label: "Dashboard", path: "/employee/dashboard", module: "employee-dashboard" },
      { icon: UserRound, label: "Profile", path: "/employee/profile", module: "employee-profile" },
      { icon: ClipboardCheck, label: "Evaluation", path: "/employee/my-evaluation", module: "employee-evaluation" },
      { icon: FilePenLine, label: "Evaluation Form", path: "/employee/evaluation-form", module: "employee-evaluation-form" },
      // { icon: Trophy, label: "Attendance", path: "/attendance/:id", module: "employee-attendance" },
      // { icon: Bell, label: "Payroll", path: "/payroll/:id", module: "employee-payroll" },
      // { icon: Calendar, label: "Leave", path: "/leave/:id", module: "employee-leave" },
    ]
  },
  // {
  //   title: "Admin Modules",
  //   items: [
  //     { icon: UserCheck, label: "Inventory", path: "/admin/inventory", module: "admin-inventory" },
  //   ]
  // },
  // {
  //   title: "Compliance Modules",
  //   items: [
  //     { icon: UserCheck, label: "Policy", path: "/compliance/policy", module: "compliance-policy" },
  //     { icon: UserCheck, label: "Agreement", path: "/compliance/agreement", module: "compliance-agreement" },
  //   ]
  // },
  {
    title: "Administration Modules",
    items: [
      { icon: ShieldCheck, label: "Roles & Permissions", path: "/administartion/roles-permissions", module: "administartion-roles-permissions" },
    ]
  },
];

export default function Sidebar({ sidebarOpen, setSidebarOpen }) {
  const { permissions, user, splashLoading, isAuthenticated } = useSelector((state) => state.auth);
  const location = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [companyLogo, setCompanyLogo] = useState(null);
  const [permission, setPermissions] = useState(permissions); // null = abhi load ho raha hai
  const [openSections, setOpenSections] = useState({
    Sales: true,
    Production: true,
    "Administration Modules": true,
    HR: true,
    "HR Modules": true,
    Admin: true,
    "General Modules": true
  });
  const [colors, setColors] = useState({
    "General Modules": "text-sky-300",
    "HR Modules": "text-cyan-300",
    "Administration Modules": "text-violet-300",
    // "Production Modules": "text-emerald-300",
    // "Sales Modules": "text-amber-300",
    "Compliance Modules": "text-rose-300",
  });

  const toggleSection = (title) => {
    setOpenSections(prev => ({
      ...prev,
      [title]: !prev[title]
    }));
  };

  const logoutHandler = () => {
    dispatch(logout());
  }

  // ----- Sidebar sections ko permissions ke hisab se filter karein -----
  const visibleSections = sidebarSections.map((section) => ({
    ...section,
    items: section.items.filter((item) => {
      if (permissions === null) return false;

      // Role permissions
      const roleActions = permissions[item.module] || [];

      // User additional granted permissions
      const additionalGrants =
        user?.additionalPermissions?.grant || [];

      const additionalActions = additionalGrants
        .filter((grant) => grant.module === item.module)
        .flatMap((grant) => grant.actions || []);

      // Combine both permissions
      const allowedActions = [
        ...roleActions,
        ...additionalActions
      ];

      return allowedActions.includes("view");
    }),
  }))
    .filter((section) => section.items.length > 0);

  useEffect(() => {
    const checkWidth = () => {
      if (window.innerWidth <= 448) {
        setSidebarOpen(false);
      }
    };
    checkWidth();

    window.addEventListener("resize", checkWidth);
    return () => {
      window.removeEventListener("resize", checkWidth);
    };
  }, []);

  useEffect(() => {
    if (user?.employeeId?.empPrefix) {
      if (user?.employeeId?.empPrefix.startsWith('PASL')) {
        setCompanyLogo('pasl')
      } else {
        setCompanyLogo('bns')
      }
    }

  }, [user])

  // console.log("this is visibleSections", visibleSections)
  // console.log("this is permissions", permissions)
  // console.log("this is splashLoading", splashLoading)

  return (
    <>
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/70 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      <div
        className={`
          fixed lg:static inset-y-0 left-0 z-50
          bg-[#041426]/95 backdrop-blur-2xl border-r border-sky-300/10 shadow-[12px_0_40px_rgba(0,0,0,0.18)]
          overflow-hidden
          transition-[width,transform] duration-600 ease-in-out
          ${sidebarOpen
            ? "w-72 translate-x-0"
            : "w-0 -translate-x-full lg:w-28 lg:translate-x-0"
          }
        `}
      >
        <div className="h-full flex flex-col">
          {/* Logo Header */}
          <div className="relative h-14 border-b border-sky-300/10 flex items-center mx-3 mb-4 overflow-hidden bg-gradient-to-r from-sky-400/[0.04] via-transparent to-blue-400/[0.03]">
            {companyLogo ?
              <img
                src={companyLogo === "pasl" ? pasl : bns }
                alt="DevCRM Logo"
                className={`
                absolute w-full object-contain ${companyLogo === 'bns' ? 'h-24' : 'h-10'}
                transition-all duration-300 ease-in-out
                ${sidebarOpen
                    ? "opacity-100 scale-100 translate-x-0"
                    : "opacity-0 scale-90 -translate-x-3 pointer-events-none"
                  }
              `}
              />
              : null
            }
            <img
              src={pasl}
              alt="DevCRM Logo"
              className={`
                absolute h-10 w-full object-contain
                transition-all duration-300 ease-in-out
                ${sidebarOpen
                  ? "opacity-0 scale-90 translate-x-3 pointer-events-none"
                  : "opacity-100 scale-100 translate-x-0"
                }
              `}
            />
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto overflow-x-hidden py-6 px-3 custom-sidebar-scroll">
            {isAuthenticated && splashLoading ?
              <div className="space-y-5 px-2 animate-pulse">
                {[1, 2].map((section) => (
                  <div key={section} className="space-y-3">
                    <div className="h-3 w-24 rounded bg-slate-700/60 mx-2" />

                    {[1, 2, 3].map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-3 h-11 px-4"
                      >
                        <div className="h-5 w-5 rounded-md bg-slate-700/60 shrink-0" />
                        <div className="h-3 w-28 rounded bg-slate-700/60" />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
              : visibleSections.map((section, i) => {
                const isSectionOpen = openSections[section.title] || !sidebarOpen;
                return (
                  <div
                    key={section.title}
                    className="mb-5"
                  >
                    {/* Section heading */}
                    <button
                      type="button"
                      onClick={() => {
                        if (sidebarOpen && section.items.length >= 1) {
                          toggleSection(section.title);
                        }
                      }}
                      className={`
                      cursor-pointer w-full h-9 px-4
                      flex items-center
                      text-xs font-semibold text-slate-400
                      hover:text-sky-100
                      transition-all duration-300 ease-in-out
                      ${sidebarOpen
                          ? "justify-between"
                          : "justify-center pointer-events-none"
                        }
                    `}
                    >
                      <span
                        className={`
                        whitespace-nowrap overflow-hidden
                        transition-all duration-300 ease-in-out
                        ${colors[section.title] || ""}
                        ${sidebarOpen
                            ? "opacity-100 max-w-44 translate-x-0"
                            : null
                          }
                      `}
                      >
                        {sidebarOpen ? section.title.toUpperCase()
                          : section.title.toLowerCase() == 'hr modules' ? <BriefcaseBusiness size={18} />
                            : section.title.toLowerCase() == 'general modules' ? <PanelsTopLeft size={18} />
                              : section.title.toLowerCase() == 'administration modules' ? <SlidersHorizontal size={18} />
                                : null
                        }
                      </span>

                      {section.items.length > 0 && (
                        <ChevronDown
                          size={16}
                          className={`
                          shrink-0
                          transition-all duration-300 ease-in-out
                          ${sidebarOpen
                              ? "opacity-100 scale-100"
                              : "opacity-0 scale-75 w-0"
                            }
                          ${openSections[section.title]
                              ? "rotate-0"
                              : "-rotate-90"
                            }
                        `}
                        />
                      )}
                    </button>

                    {/* Section items */}
                    <div
                      className={`
                      overflow-hidden
                      transition-all duration-300 ease-in-out
                      ${isSectionOpen
                          ? "max-h-[600px] opacity-100"
                          : "max-h-0 opacity-0"
                        }
                    `}
                    >
                      <div className="space-y-1">
                        {section.items.map((item) => {
                          // const isActive = location.pathname === item.path;
                          const isActive =
                            location.pathname === item.path ||
                            location.pathname.startsWith(`${item.path}/`);
                          const Icon = item.icon;

                          return (
                            <Link
                              key={item.path}
                              to={item.path}
                              title={!sidebarOpen ? item.label : undefined}
                              onClick={() => {
                                if (window.innerWidth < 1024) {
                                  setSidebarOpen(false);
                                }
                              }}
                              className={`
                                h-11 mx-2 px-2
                                flex items-center rounded-2xl
                                overflow-hidden whitespace-nowrap
                                transition-all duration-300 ease-in-out
                                ${sidebarOpen
                                  ? "justify-start gap-3"
                                  : "justify-center gap-0"
                                }
                                ${isActive
                                  ? "bg-sky-400/[0.13] text-sky-50 shadow-[inset_0_0_0_1px_rgba(125,211,252,0.14),0_4px_18px_rgba(14,116,220,0.08)]"
                                  : "text-slate-400 hover:bg-sky-400/[0.07] hover:text-sky-100"
                                }
                              `}
                            >
                              <Icon
                                size={20}
                                strokeWidth={2.2}
                                className="shrink-0 transition-transform duration-300 group-hover:scale-110"
                              />

                              <span
                                className={`
                                overflow-hidden font-medium
                                transition-all duration-300 ease-in-out
                                ${sidebarOpen
                                    ? "opacity-100 max-w-48 translate-x-0"
                                    : "opacity-0 max-w-0 -translate-x-2"
                                  }
                              `}
                              >
                                {item.label}
                              </span>

                              {/* Collapsed sidebar tooltip */}
                              {!sidebarOpen && (
                                <span
                                  className="
                                  hidden lg:block
                                  fixed left-24 z-[100]
                                  px-3 py-2 rounded-lg
                                  bg-[#09223b] border border-sky-300/15 text-sm text-sky-50
                                  opacity-0 invisible translate-x-1
                                  group-hover:opacity-100
                                  group-hover:visible
                                  group-hover:translate-x-0
                                  pointer-events-none
                                  transition-all duration-200
                                  shadow-lg
                                "
                                >
                                  {item.label}
                                </span>
                              )}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              })
            }
          </nav>

          {/* User Info at Bottom */}
          <div className="px-4 border-t border-sky-300/10 mt-auto">
            {/* hover:bg-zinc-900 cursor-pointer */}
            <div className="flex items-center gap-3 px-4 py-3 rounded-2xl justify-center">
              {
                sidebarOpen && (
                  <div className="w-12 h-12 rounded-full border border-sky-300/20 bg-gradient-to-br from-sky-400/30 via-blue-600/30 to-blue-950 flex items-center justify-center text-lg font-semibold text-sky-50 shadow-[0_0_20px_rgba(14,116,220,0.16)]">
                    {user ? getAvatarData(user?.employeeId?.name || "").initials : ""}
                  </div>
                )
              }

              <div
                onClick={logoutHandler}
                className={`flex items-center justify-center gap-2 transition-all border border-blue-400/30 px-10 py-2 rounded-xl text-slate-200 hover:border-rose-300/30 hover:bg-rose-400/[0.08] hover:text-rose-100 cursor-pointer`}
              >
                <LogOut size={18} />
                {sidebarOpen && <p className="font-bold">Logout</p>}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Scrollbar Styles */}
      <style>{`
        .custom-sidebar-scroll {
          scrollbar-width: thin;
          scrollbar-color: #2874a6 #071a2d;
        }

        .custom-sidebar-scroll::-webkit-scrollbar {
          width: 6px;
        }

        .custom-sidebar-scroll::-webkit-scrollbar-track {
          background: #071a2d;
          border-radius: 20px;
        }

        .custom-sidebar-scroll::-webkit-scrollbar-thumb {
          background: #2874a6;
          border-radius: 20px;
          transition: all 0.2s ease;
        }

        .custom-sidebar-scroll::-webkit-scrollbar-thumb:hover {
          background: #38bdf8;
        }

        /* For minimized sidebar - hide scrollbar completely */
        .custom-sidebar-scroll:hover::-webkit-scrollbar-thumb {
          background: #2874a6;
        }
      `}</style>
    </>
  );
}