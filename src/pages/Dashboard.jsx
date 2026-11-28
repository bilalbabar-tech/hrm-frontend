// import { useEffect, useState } from 'react'
// import { useSelector } from 'react-redux';
// import HrPage from './Employee/OverViewDashboard/hrPage';
// import EmployeePage from './Employee/OverViewDashboard/employeePage';

// const Dashboard = () => {
//   const { user } = useSelector(
//     (state) => state.auth
//   );
//   const [role, setRole] = useState(null)

//   useEffect(() => {
//     setRole(user?.role?.name)
//   }, [role])

//   return role && role?.toLowerCase() === 'hr' ? (
//     <HrPage />
//   ) : (
//     <EmployeePage />
//   );
// }

// export default Dashboard


import { useState } from 'react';
import {
  UserRound,
  CalendarCheck,
  Clock3,
  CalendarDays,
  Bell,
  FileText,
  Coffee,
  CheckCircle2,
  CircleAlert,
  BriefcaseBusiness,
  ChevronRight,
  ArrowUpRight,
  Timer,
  CalendarClock,
  UserCircle,
  ClipboardCheck,
  PartyPopper,
} from 'lucide-react';

const employee = {
  name: 'Ayesha Khan',
  role: 'HR Executive',
  department: 'Human Resources',
  employeeId: 'EMP-1024',
  manager: 'Sarah Ahmed',
  email: 'ayesha.khan@company.com',
  location: 'Karachi Office',
  joinDate: 'March 12, 2024',
};

const attendanceSummary = {
  presentDays: 21,
  absentDays: 1,
  lateDays: 2,
  attendanceRate: 95.5,
  averageCheckIn: '08:54 AM',
};

const leaveSummary = {
  annualRemaining: 8,
  sickRemaining: 5,
  pendingRequests: 1,
  approvedUpcoming: 2,
};

const notificationsSeed = [
  { id: 1, title: 'Leave request approved', detail: 'Your annual leave request was approved.', time: '20 minutes ago', unread: true, type: 'leave' },
  { id: 2, title: 'Attendance reminder', detail: 'Please remember to check out before leaving.', time: 'Yesterday', unread: true, type: 'attendance' },
  { id: 3, title: 'New HR announcement', detail: 'The monthly team meeting is scheduled for Friday.', time: '2 days ago', unread: false, type: 'announcement' },
];

const upcomingEvents = [
  { id: 1, title: 'Team meeting', detail: 'Monthly HR department meeting', date: 'Today', time: '03:00 PM', icon: CalendarClock, tone: 'blue' },
  { id: 2, title: 'Leave starts', detail: 'Approved annual leave', date: 'Oct 28', time: 'All day', icon: Coffee, tone: 'green' },
  { id: 3, title: 'Performance check-in', detail: 'One-to-one with your manager', date: 'Oct 30', time: '11:00 AM', icon: ClipboardCheck, tone: 'violet' },
];

const recentActivity = [
  { id: 1, title: 'Checked in', detail: 'Today at 08:48 AM', icon: CheckCircle2, tone: 'green' },
  { id: 2, title: 'Leave request submitted', detail: 'Annual leave · Oct 28–29', icon: CalendarDays, tone: 'blue' },
  { id: 3, title: 'Profile information updated', detail: 'Contact details updated last week', icon: UserCircle, tone: 'violet' },
];

const statusTone = {
  Present: 'border-emerald-400/20 bg-emerald-400/10 text-emerald-300',
  Late: 'border-amber-400/20 bg-amber-400/10 text-amber-300',
  Absent: 'border-rose-400/20 bg-rose-400/10 text-rose-300',
  'On Leave': 'border-sky-400/20 bg-sky-400/10 text-sky-300',
};

function Panel({ title, subtitle, icon: Icon, action, children, className = '' }) {
  return (
    <section className={`overflow-hidden rounded-2xl border border-[#1b3b5b] bg-[#081a2e]/90 shadow-[0_10px_35px_rgba(0,0,0,0.12)] ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#193653] px-5 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          {Icon && <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-400/10 text-sky-300"><Icon size={18} /></div>}
          <div>
            <h2 className="font-semibold text-slate-100">{title}</h2>
            {subtitle && <p className="mt-0.5 text-xs text-slate-500">{subtitle}</p>}
          </div>
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

function MiniStat({ title, value, subtitle, icon: Icon, tone }) {
  return (
    <div className="rounded-2xl border border-[#1b3b5b] bg-gradient-to-br from-[#0b2038] to-[#071629] p-5 transition duration-300 hover:-translate-y-0.5 hover:border-[#3977a8]/70">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-slate-400">{title}</p>
          <p className="mt-3 text-3xl font-semibold tracking-tight text-white">{value}</p>
          <p className="mt-2 text-xs text-slate-500">{subtitle}</p>
        </div>
        <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${tone}`}><Icon size={21} /></div>
      </div>
    </div>
  );
}

const Dashboard = () => {
  const [notifications, setNotifications] = useState(notificationsSeed);
  const [showAllNotifications, setShowAllNotifications] = useState(false);
  const [checkedOut, setCheckedOut] = useState(false);
  const [leaveNotice, setLeaveNotice] = useState('');

  const unreadCount = notifications.filter((item) => item.unread).length;
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  const markRead = (id) => setNotifications((current) => current.map((item) => item.id === id ? { ...item, unread: false } : item));
  const markAllRead = () => setNotifications((current) => current.map((item) => ({ ...item, unread: false })));

  return (
    <div className="min-h-full space-y-7 text-slate-100">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-sky-400">
            <span className="h-1.5 w-1.5 rounded-full bg-sky-400 shadow-[0_0_10px_#3b9eff]" />
            Employee Portal
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">My Overview</h1>
          <p className="mt-1.5 text-sm text-slate-400">Welcome back, {employee.name}. Here's your personal work summary.</p>
        </div>
        <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-[#244663] bg-[#0a1e33] px-3.5 py-2.5 text-sm text-slate-300">
          <CalendarDays size={16} className="text-sky-400" />
          {today}
        </div>
      </div>

      {/* Employee profile strip */}
      <div className="relative overflow-hidden rounded-2xl border border-[#244663] bg-gradient-to-r from-[#0b2540] via-[#0a1d32] to-[#071629] p-5 sm:p-6">
        <div className="pointer-events-none absolute -right-12 -top-20 h-56 w-56 rounded-full bg-sky-500/10 blur-3xl" />
        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-sky-300/20 bg-sky-400/10 text-xl font-semibold text-sky-200">AK</div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl font-semibold text-white">{employee.name}</h2>
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-xs text-emerald-300"><CheckCircle2 size={12} /> Active</span>
            </div>
            <p className="mt-1 text-sm text-slate-300">{employee.role} <span className="text-slate-600">·</span> {employee.department}</p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5"><UserRound size={14} className="text-sky-400" /> ID: {employee.employeeId}</span>
              <span className="inline-flex items-center gap-1.5"><BriefcaseBusiness size={14} className="text-sky-400" /> Manager: {employee.manager}</span>
              <span className="inline-flex items-center gap-1.5"><CalendarDays size={14} className="text-sky-400" /> Joined {employee.joinDate}</span>
            </div>
          </div>
          <div className="rounded-xl border border-[#244663] bg-[#061426]/60 px-4 py-3 sm:min-w-40">
            <p className="text-xs text-slate-500">My attendance this month</p>
            <p className="mt-1 text-2xl font-semibold text-white">{attendanceSummary.attendanceRate}%</p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#17334e]"><div className="h-full rounded-full bg-gradient-to-r from-sky-500 to-cyan-300" style={{ width: `${attendanceSummary.attendanceRate}%` }} /></div>
          </div>
        </div>
      </div>

      {/* Personal stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MiniStat title="Attendance This Month" value={`${attendanceSummary.attendanceRate}%`} subtitle={`${attendanceSummary.presentDays} days present`} icon={CalendarCheck} tone="border-emerald-400/20 bg-emerald-400/10 text-emerald-300" />
        <MiniStat title="Leave Balance" value={`${leaveSummary.annualRemaining + leaveSummary.sickRemaining} days`} subtitle={`${leaveSummary.annualRemaining} annual · ${leaveSummary.sickRemaining} sick`} icon={Coffee} tone="border-sky-400/20 bg-sky-400/10 text-sky-300" />
        <MiniStat title="Pending Requests" value={String(leaveSummary.pendingRequests)} subtitle="Waiting for manager review" icon={Clock3} tone="border-amber-400/20 bg-amber-400/10 text-amber-300" />
        <MiniStat title="Unread Notifications" value={String(unreadCount)} subtitle="Personal updates and reminders" icon={Bell} tone="border-violet-400/20 bg-violet-400/10 text-violet-300" />
      </div>

      {/* Attendance today + leave balance */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <Panel title="Today's Attendance" subtitle="Your personal check-in status" icon={CalendarClock} className="xl:col-span-2" action={<span className={`rounded-full border px-2.5 py-1 text-xs ${checkedOut ? 'border-slate-500/30 bg-slate-500/10 text-slate-300' : 'border-emerald-400/20 bg-emerald-400/10 text-emerald-300'}`}>{checkedOut ? 'Checked out' : 'Checked in'}</span>}>
          <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-3 sm:p-6">
            <div className="rounded-xl border border-[#244663] bg-[#061426]/60 p-4">
              <div className="flex items-center gap-2 text-xs text-slate-500"><Clock3 size={15} className="text-emerald-300" /> Check-in</div>
              <p className="mt-3 text-xl font-semibold text-white">08:48 AM</p>
              <p className="mt-1 text-xs text-emerald-300">On time</p>
            </div>
            <div className="rounded-xl border border-[#244663] bg-[#061426]/60 p-4">
              <div className="flex items-center gap-2 text-xs text-slate-500"><Timer size={15} className="text-sky-300" /> Check-out</div>
              <p className="mt-3 text-xl font-semibold text-white">{checkedOut ? '05:02 PM' : '--:--'}</p>
              <p className="mt-1 text-xs text-slate-500">{checkedOut ? 'Recorded today' : 'Not checked out yet'}</p>
            </div>
            <div className="rounded-xl border border-[#244663] bg-[#061426]/60 p-4">
              <div className="flex items-center gap-2 text-xs text-slate-500"><Clock3 size={15} className="text-violet-300" /> Working hours</div>
              <p className="mt-3 text-xl font-semibold text-white">{checkedOut ? '8h 14m' : 'In progress'}</p>
              <p className="mt-1 text-xs text-slate-500">{checkedOut ? 'Total for today' : 'Since 08:48 AM'}</p>
            </div>
          </div>
          <div className="flex flex-col justify-between gap-3 border-t border-[#193653] px-5 py-4 sm:flex-row sm:items-center sm:px-6">
            <p className="text-xs text-slate-500">Sample attendance data. Button is a local demo only.</p>
            <button type="button" onClick={() => setCheckedOut((value) => !value)} className="inline-flex items-center justify-center gap-2 rounded-xl border border-sky-500/30 bg-sky-500/10 px-4 py-2.5 text-sm font-medium text-sky-300 transition hover:bg-sky-500/20 focus:outline-none focus:ring-2 focus:ring-sky-500/30">
              <CheckCircle2 size={16} /> {checkedOut ? 'Undo demo check-out' : 'Check Out (Demo)'}
            </button>
          </div>
        </Panel>

        <Panel title="My Leave Balance" subtitle="Available leave days" icon={Coffee}>
          <div className="space-y-5 p-5 sm:p-6">
            <div>
              <div className="mb-2 flex items-center justify-between"><span className="text-sm text-slate-300">Annual leave</span><span className="text-sm font-semibold text-white">{leaveSummary.annualRemaining} days left</span></div>
              <div className="h-2 overflow-hidden rounded-full bg-[#102b45]"><div className="h-full w-[67%] rounded-full bg-sky-400" /></div>
              <p className="mt-1.5 text-xs text-slate-500">8 of 12 days remaining</p>
            </div>
            <div>
              <div className="mb-2 flex items-center justify-between"><span className="text-sm text-slate-300">Sick leave</span><span className="text-sm font-semibold text-white">{leaveSummary.sickRemaining} days left</span></div>
              <div className="h-2 overflow-hidden rounded-full bg-[#102b45]"><div className="h-full w-[63%] rounded-full bg-violet-400" /></div>
              <p className="mt-1.5 text-xs text-slate-500">5 of 8 days remaining</p>
            </div>
            <div className="rounded-xl border border-[#244663] bg-[#061426]/60 p-3.5">
              <div className="flex items-center justify-between gap-3"><div><p className="text-sm font-medium text-slate-200">Upcoming approved leave</p><p className="mt-1 text-xs text-slate-500">Oct 28–29 · Annual leave</p></div><span className="text-lg font-semibold text-sky-300">{leaveSummary.approvedUpcoming}d</span></div>
            </div>
            <button type="button" onClick={() => setLeaveNotice('Connect this button to your Leave Request page or route.')} className="flex w-full items-center justify-between rounded-xl border border-sky-400/20 bg-sky-400/[0.06] px-4 py-3 text-sm font-medium text-sky-300 transition hover:bg-sky-400/10">Request Leave <ChevronRight size={16} /></button>
            {leaveNotice && <p className="text-xs text-sky-200">{leaveNotice}</p>}
          </div>
        </Panel>
      </div>

      {/* Notifications and events */}
      {/* gap-6 xl:grid-cols-2 */}
      {/* <div className="grid grid-cols-1">
        <Panel title="My Notifications" subtitle={`${unreadCount} unread personal updates`} icon={Bell} action={<button type="button" onClick={markAllRead} className="text-xs font-medium text-sky-300 transition hover:text-sky-200">Mark all read</button>}>
          <div className="divide-y divide-[#18334d]">
            {(showAllNotifications ? notifications : notifications.slice(0, 3)).map((notification) => {
              const Icon = notification.type === 'leave' ? CalendarDays : notification.type === 'attendance' ? Clock3 : Bell;
              const tone = notification.type === 'leave' ? 'bg-emerald-400/10 text-emerald-300' : notification.type === 'attendance' ? 'bg-amber-400/10 text-amber-300' : 'bg-sky-400/10 text-sky-300';
              return <button key={notification.id} type="button" onClick={() => markRead(notification.id)} className={`flex w-full gap-3 px-5 py-4 text-left transition hover:bg-white/[0.025] ${notification.unread ? 'bg-sky-400/[0.025]' : ''}`}><div className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${tone}`}><Icon size={18} /></div><div className="min-w-0 flex-1"><div className="flex items-start justify-between gap-2"><p className="text-sm font-medium text-slate-200">{notification.title}</p>{notification.unread && <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-sky-400" />}</div><p className="mt-1 text-xs text-slate-400">{notification.detail}</p><p className="mt-2 text-[11px] text-slate-600">{notification.time}</p></div></button>;
            })}
          </div>
          <div className="border-t border-[#193653] px-5 py-3"><button type="button" onClick={() => setShowAllNotifications((value) => !value)} className="w-full rounded-lg py-2 text-sm font-medium text-sky-300 transition hover:bg-sky-400/5">{showAllNotifications ? 'Show fewer notifications' : 'View all notifications'}</button></div>
        </Panel>

        <Panel title="My Upcoming Events" subtitle="Your next meetings and reminders" icon={CalendarDays}>
          <div className="divide-y divide-[#18334d]">
            {upcomingEvents.map((event) => {
              const Icon = event.icon;
              const tone = { blue: 'bg-sky-400/10 text-sky-300', green: 'bg-emerald-400/10 text-emerald-300', violet: 'bg-violet-400/10 text-violet-300' }[event.tone];
              return <div key={event.id} className="flex items-center gap-3 px-5 py-4"><div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${tone}`}><Icon size={18} /></div><div className="min-w-0 flex-1"><p className="text-sm font-medium text-slate-200">{event.title}</p><p className="mt-1 text-xs text-slate-500">{event.detail}</p></div><div className="shrink-0 text-right"><p className="text-xs font-medium text-sky-300">{event.date}</p><p className="mt-1 text-[11px] text-slate-500">{event.time}</p></div></div>;
            })}
          </div>
        </Panel>
      </div> */}

      {/* Personal history and profile */}
      {/* <div className="grid grid-cols-1">
        <Panel title="My Recent Activity" subtitle="Your latest actions in the portal" icon={ClipboardCheck}>
          <div className="divide-y divide-[#18334d]">
            {recentActivity.map((activity) => {
              const Icon = activity.icon;
              const tone = { green: 'bg-emerald-400/10 text-emerald-300', blue: 'bg-sky-400/10 text-sky-300', violet: 'bg-violet-400/10 text-violet-300' }[activity.tone];
              return <div key={activity.id} className="flex items-center gap-3 px-5 py-4"><div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${tone}`}><Icon size={18} /></div><div className="min-w-0 flex-1"><p className="text-sm font-medium text-slate-200">{activity.title}</p><p className="mt-1 text-xs text-slate-500">{activity.detail}</p></div></div>;
            })}
          </div>
        </Panel>

        <Panel title="My Profile Summary" subtitle="Your current employee information" icon={UserRound} action={<button type="button" onClick={() => setLeaveNotice('Connect this action to your profile edit page.')} className="text-xs font-medium text-sky-300 hover:text-sky-200">Edit profile</button>}>
          <div className="divide-y divide-[#18334d]">
            {[
              ['Work email', employee.email],
              ['Department', employee.department],
              ['Reporting manager', employee.manager],
              ['Office location', employee.location],
              ['Employment status', 'Active'],
            ].map(([label, value]) => <div key={label} className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5"><span className="text-sm text-slate-500">{label}</span><span className="text-right text-sm text-slate-200">{value}</span></div>)}
          </div>
          {leaveNotice && <div className="mx-5 mb-4 rounded-lg border border-sky-400/20 bg-sky-400/5 px-3 py-2 text-xs text-sky-200">{leaveNotice}</div>}
        </Panel>
      </div> */}

      <div className="flex items-start gap-3 rounded-xl border border-amber-400/20 bg-amber-400/[0.06] px-4 py-3.5 text-xs text-amber-100/80">
        <CircleAlert size={17} className="mt-0.5 shrink-0 text-amber-300" />
        <p><span className="font-semibold text-amber-200">Demo data:</span> This page only shows sample information for one employee. Check-out, notification read status, and other interactions are local UI demos; they do not update your backend. Replace the sample employee, attendance, leave, and notification objects with the logged-in employee's API data before production use.</p>
      </div>
    </div>
  );
}

export default Dashboard