// constants/modules.js
export const MODULE_LIST = [
  // { key: "dashboard", label: "Dashboard" },
  // { key: "employees", label: "Employees" },
  // { key: "skill-matrix", label: "Skill Matrix" },
  // { key: "interviews", label: "Interviews" },
  // { key: "performance", label: "Performance" },
  // { key: "attendance", label: "Attendance" },
  // { key: "projects", label: "Projects" },
  // { key: "tasks", label: "Tasks" },
  // { key: "resources", label: "Resources" },
  // { key: "reports", label: "Reports" },
  // { key: "settings", label: "Settings" },
  // { key: "tickets", label: "Tickets" },
  // { key: "inventory", label: "Inventory" },
  // { key: "credentials", label: "Credentials" },
  // { key: "downtime", label: "Downtime" },
  // { key: "workload", label: "Workload" },
  // { key: "roles", label: "Roles & Permission" },
  // new
  // { key: "hr-employees-dashboard", label: "Employees Dashboard", module: "HR Modules" },
  // { key: "hr-employees-attendance", label: "Employees Attendance", module: "HR Modules" },
  // { key: "hr-employees-payroll", label: "Employees Payroll", module: "HR Modules" },
  // { key: "hr-employees-leave", label: "Employees Leave", module: "HR Modules" },
  { key: "hr-employees-management", label: "Employees Management", module: "HR Modules" },
  { key: "hr-performance-evaluation", label: "Performance Evaluations", module: "HR Modules" },
  { key: "employee-dashboard", label: "Dashboard", module: "General Modules" },
  { key: "employee-profile", label: "Profile", module: "General Modules" },
  // { key: "employee-attendance", label: "Attendance", module: "General Modules" },
  // { key: "employee-payroll", label: "Payroll", module: "General Modules" },
  // { key: "employee-leave", label: "Leave", module: "General Modules" },
  { key: "employee-evaluation", label: "Evaluation", module: "General Modules" },
  { key: "employee-evaluation-form", label: "Evaluation Form", module: "General Modules" },
  // { key: "admin-inventory", label: "Inventory", module: "Admin Modules" },
  // { key: "compliance-policy", label: "Policy", module: "Compliance Modules" },
  // { key: "compliance-agreement", label: "Agreement", module: "Compliance Modules" },
  { key: "administartion-roles-permissions", label: "Roles & Permissions", module: "Administration Modules" },
];

// { icon: Calendar, label: "Performance Evaluations", path: "/hr/performance-evaluation", module: "hr-performance-evaluation" },

export const ACTION_LIST = ["view", "create", "edit", "delete"];

export const groupedModules = MODULE_LIST.reduce((groups, module) => {
  const groupName = module.module || "General";

  if (!groups[groupName]) {
    groups[groupName] = [];
  }

  groups[groupName].push(module);

  return groups;
}, {});

export const GROUP_LABELS = {
  "Admin Modules": "Admin Modules",
  "HR Modules": "HR Modules",
  "Administration Modules": "Administration Modules",
  "General Modules": "General Modules",
  "Compliance Modules": "Compliance Modules",
};