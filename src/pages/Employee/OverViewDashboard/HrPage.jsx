import { useMemo, useState } from 'react';
import {
  Users,
  UserCheck,
  UserX,
  Bell,
  Clock3,
  CalendarDays,
  UserPlus,
  BriefcaseBusiness,
  ClipboardList,
  Search,
  CheckCircle2,
  XCircle,
  Coffee,
  ArrowUpRight,
  ArrowDownRight,
  CalendarClock,
  FileText,
  RefreshCw,
  CircleAlert,
  Building2,
  Cake,
  ShieldCheck,
  ListTodo,
  TrendingUp,
  BadgeCheck,
  CalendarCheck,
  ChevronRight,
  Check,
  X,
  Megaphone,
  Timer,
  UserRoundCheck,
} from 'lucide-react';

const attendanceData = [
  { id: 1, name: 'Ayesha Khan', initials: 'AK', department: 'Human Resources', role: 'HR Executive', checkIn: '08:48 AM', checkOut: '05:02 PM', status: 'Present' },
  { id: 2, name: 'Hamza Ali', initials: 'HA', department: 'Engineering', role: 'Software Engineer', checkIn: '09:12 AM', checkOut: '—', status: 'Late' },
  { id: 3, name: 'Sara Ahmed', initials: 'SA', department: 'Finance', role: 'Accountant', checkIn: '08:55 AM', checkOut: '05:10 PM', status: 'Present' },
  { id: 4, name: 'Usman Tariq', initials: 'UT', department: 'Engineering', role: 'Frontend Developer', checkIn: '—', checkOut: '—', status: 'Absent' },
  { id: 5, name: 'Maham Raza', initials: 'MR', department: 'Marketing', role: 'Marketing Officer', checkIn: '—', checkOut: '—', status: 'On Leave' },
  { id: 6, name: 'Bilal Siddiqui', initials: 'BS', department: 'Operations', role: 'Operations Associate', checkIn: '09:03 AM', checkOut: '—', status: 'Present' },
  { id: 7, name: 'Hira Malik', initials: 'HM', department: 'Human Resources', role: 'Recruiter', checkIn: '09:21 AM', checkOut: '—', status: 'Late' },
  { id: 8, name: 'Danish Iqbal', initials: 'DI', department: 'Engineering', role: 'Backend Developer', checkIn: '—', checkOut: '—', status: 'Absent' },
];

const notificationsSeed = [
  { id: 1, icon: CalendarClock, tone: 'blue', title: 'Leave request pending', detail: 'Maham Raza · Marketing', time: '12 min ago', unread: true },
  { id: 2, icon: UserPlus, tone: 'green', title: 'New employee added', detail: 'Zainab Noor · Finance', time: '38 min ago', unread: true },
  { id: 3, icon: CircleAlert, tone: 'orange', title: 'Late arrival recorded', detail: 'Hamza Ali · Engineering', time: '1 hour ago', unread: true },
  { id: 4, icon: FileText, tone: 'purple', title: 'Document awaiting review', detail: 'Employee contract · Operations', time: '2 hours ago', unread: false },
];

const departmentData = [
  { name: 'Engineering', employees: 18, present: 15, color: 'bg-sky-400' },
  { name: 'Human Resources', employees: 7, present: 6, color: 'bg-violet-400' },
  { name: 'Finance', employees: 9, present: 8, color: 'bg-emerald-400' },
  { name: 'Marketing', employees: 6, present: 4, color: 'bg-amber-400' },
  { name: 'Operations', employees: 12, present: 10, color: 'bg-cyan-400' },
];

const attendanceTrend = [
  { day: 'Fri', present: 42, absent: 5, late: 3 },
  { day: 'Sat', present: 39, absent: 7, late: 4 },
  { day: 'Sun', present: 8, absent: 2, late: 0 },
  { day: 'Mon', present: 44, absent: 4, late: 4 },
  { day: 'Tue', present: 41, absent: 6, late: 5 },
  { day: 'Wed', present: 45, absent: 3, late: 4 },
  { day: 'Thu', present: 43, absent: 5, late: 4 },
];

const tasksSeed = [
  { id: 1, title: 'Review pending leave requests', detail: '4 requests need a decision', due: 'Due today', priority: 'High', done: false },
  { id: 2, title: 'Complete probation review', detail: 'Ali Raza · QA Engineer', due: 'Due today', priority: 'Medium', done: false },
  { id: 3, title: 'Verify employee documents', detail: '3 employee files incomplete', due: 'Tomorrow', priority: 'Medium', done: false },
  { id: 4, title: 'Prepare monthly attendance report', detail: 'September attendance summary', due: 'Oct 26', priority: 'Low', done: true },
];

const upcomingEvents = [
  { id: 1, title: 'Noor Fatima', detail: 'Interview · HR Coordinator', date: 'Today', time: '12:00 PM', icon: BriefcaseBusiness, tone: 'violet' },
  { id: 2, title: 'Ali Raza', detail: 'Probation review', date: 'Tomorrow', time: '11:00 AM', icon: ShieldCheck, tone: 'blue' },
  { id: 3, title: 'Mehwish Khan', detail: 'Work anniversary', date: 'Oct 28', time: 'All day', icon: Cake, tone: 'amber' },
  { id: 4, title: 'Monthly HR town hall', detail: 'Company event', date: 'Oct 30', time: '03:00 PM', icon: Megaphone, tone: 'green' },
];

const newEmployees = [
  { id: 1, name: 'Zainab Noor', role: 'Finance Associate', date: 'Joined today', initials: 'ZN' },
  { id: 2, name: 'Ali Raza', role: 'QA Engineer', date: 'Joined 2 days ago', initials: 'AR' },
  { id: 3, name: 'Mehwish Khan', role: 'Project Coordinator', date: 'Joined 5 days ago', initials: 'MK' },
];

const leaveRequestsSeed = [
  { id: 1, name: 'Maham Raza', initials: 'MR', department: 'Marketing', type: 'Annual leave', dates: 'Oct 26–28', days: 3 },
  { id: 2, name: 'Danish Iqbal', initials: 'DI', department: 'Engineering', type: 'Sick leave', dates: 'Oct 24', days: 1 },
  { id: 3, name: 'Sana Javed', initials: 'SJ', department: 'Finance', type: 'Casual leave', dates: 'Oct 29–30', days: 2 },
  { id: 4, name: 'Omar Shah', initials: 'OS', department: 'Operations', type: 'Annual leave', dates: 'Nov 2–4', days: 3 },
];

const initialDocs = [
  { id: 1, name: 'Employment contract', employee: 'Hassan Raza', due: 'Expires in 5 days', type: 'Contract' },
  { id: 2, name: 'Identity document', employee: 'Sana Javed', due: 'Missing document', type: 'Employee file' },
  { id: 3, name: 'Probation review', employee: 'Ali Raza', due: 'Due in 3 days', type: 'Review' },
];

const statusStyles = {
  Present: 'bg-emerald-400/10 text-emerald-300 border-emerald-400/20',
  Late: 'bg-amber-400/10 text-amber-300 border-amber-400/20',
  Absent: 'bg-rose-400/10 text-rose-300 border-rose-400/20',
  'On Leave': 'bg-sky-400/10 text-sky-300 border-sky-400/20',
};

function StatusBadge({ status }) {
  const Icon = status === 'Present' ? CheckCircle2 : status === 'Late' ? Clock3 : status === 'Absent' ? XCircle : Coffee;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${statusStyles[status] || 'border-slate-700 bg-slate-800 text-slate-300'}`}>
      <Icon size={12} /> {status}
    </span>
  );
}

function StatCard({ title, value, subtitle, icon: Icon, accent, trend, trendUp = true }) {
  return (
    <div className="group rounded-2xl border border-[#1b3b5b] bg-gradient-to-br from-[#0b2038] to-[#071629] p-5 shadow-[0_10px_35px_rgba(0,0,0,0.12)] transition duration-300 hover:-translate-y-1 hover:border-[#3977a8]/70 hover:shadow-[0_12px_35px_rgba(15,76,138,0.14)]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-400">{title}</p>
          <p className="mt-3 text-3xl font-semibold tracking-tight text-white">{value}</p>
          <p className="mt-2 text-xs text-slate-500">{subtitle}</p>
        </div>
        <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${accent}`}><Icon size={21} /></div>
      </div>
      {trend && <div className="mt-4 flex items-center gap-1.5 text-xs">{trendUp ? <ArrowUpRight size={14} className="text-emerald-400" /> : <ArrowDownRight size={14} className="text-rose-400" />}<span className={trendUp ? 'text-emerald-400' : 'text-rose-400'}>{trend}</span><span className="text-slate-500">vs. last month</span></div>}
    </div>
  );
}

function Panel({ title, subtitle, icon: Icon, action, children, className = '' }) {
  return (
    <section className={`overflow-hidden rounded-2xl border border-[#1b3b5b] bg-[#081a2e]/90 shadow-[0_10px_35px_rgba(0,0,0,0.12)] ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#193653] px-5 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          {Icon && <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-400/10 text-sky-300"><Icon size={18} /></div>}
          <div><h2 className="font-semibold text-slate-100">{title}</h2>{subtitle && <p className="mt-0.5 text-xs text-slate-500">{subtitle}</p>}</div>
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

function TrendChart({ range }) {
  const data = range === '7 days' ? attendanceTrend : range === '30 days'
    ? [
        { day: 'W1', present: 40, absent: 7, late: 4 }, { day: 'W2', present: 44, absent: 4, late: 3 },
        { day: 'W3', present: 42, absent: 6, late: 4 }, { day: 'W4', present: 46, absent: 3, late: 2 },
      ]
    : [
        { day: 'Jan', present: 39, absent: 8, late: 5 }, { day: 'Feb', present: 41, absent: 6, late: 4 },
        { day: 'Mar', present: 43, absent: 5, late: 3 }, { day: 'Apr', present: 45, absent: 4, late: 3 },
        { day: 'May', present: 44, absent: 5, late: 4 }, { day: 'Jun', present: 46, absent: 3, late: 2 },
      ];
  const max = Math.max(...data.map((item) => item.present + item.absent + item.late));
  return (
    <div className="px-5 pb-5 pt-3 sm:px-6">
      <div className="mb-4 flex flex-wrap gap-4 text-xs text-slate-400">
        <span className="flex items-center gap-2"><i className="h-2 w-2 rounded-full bg-sky-400" /> Present</span>
        <span className="flex items-center gap-2"><i className="h-2 w-2 rounded-full bg-rose-400" /> Absent</span>
        <span className="flex items-center gap-2"><i className="h-2 w-2 rounded-full bg-amber-400" /> Late</span>
      </div>
      <div className="flex h-44 items-end justify-around gap-3 border-b border-l border-[#244663] px-3">
        {data.map((item) => (
          <div key={item.day} className="group flex h-full flex-1 flex-col items-center justify-end gap-2">
            <div className="flex w-full max-w-10 flex-col justify-end overflow-hidden rounded-t-md" style={{ height: `${((item.present + item.absent + item.late) / max) * 82}%` }} title={`${item.present} present, ${item.absent} absent, ${item.late} late`}>
              <div className="bg-sky-400 transition-opacity group-hover:opacity-80" style={{ height: `${(item.present / (item.present + item.absent + item.late)) * 100}%` }} />
              <div className="bg-rose-400" style={{ height: `${(item.absent / (item.present + item.absent + item.late)) * 100}%` }} />
              <div className="bg-amber-400" style={{ height: `${(item.late / (item.present + item.absent + item.late)) * 100}%` }} />
            </div>
            <span className="mb-2 text-[11px] text-slate-500">{item.day}</span>
          </div>
        ))}
      </div>
      <p className="mt-3 text-xs text-slate-500">Illustrative attendance counts · Replace with attendance API data.</p>
    </div>
  );
}

export default function HrPage() {
  const [attendanceFilter, setAttendanceFilter] = useState('All');
  const [attendanceSearch, setAttendanceSearch] = useState('');
  const [notifications, setNotifications] = useState(notificationsSeed);
  const [showAllNotifications, setShowAllNotifications] = useState(false);
  const [trendRange, setTrendRange] = useState('7 days');
  const [leaveRequests, setLeaveRequests] = useState(leaveRequestsSeed);
  const [tasks, setTasks] = useState(tasksSeed);
  const [documents, setDocuments] = useState(initialDocs);
  const [leaveFeedback, setLeaveFeedback] = useState('');
  const [taskFilter, setTaskFilter] = useState('All');

  const filteredAttendance = useMemo(() => {
    const search = attendanceSearch.trim().toLowerCase();
    return attendanceData.filter((employee) => {
      const matchesStatus = attendanceFilter === 'All' || employee.status === attendanceFilter;
      const matchesSearch = !search || `${employee.name} ${employee.department} ${employee.role}`.toLowerCase().includes(search);
      return matchesStatus && matchesSearch;
    });
  }, [attendanceFilter, attendanceSearch]);

  const presentCount = attendanceData.filter((employee) => employee.status === 'Present').length;
  const lateCount = attendanceData.filter((employee) => employee.status === 'Late').length;
  const absentCount = attendanceData.filter((employee) => employee.status === 'Absent').length;
  const leaveCount = attendanceData.filter((employee) => employee.status === 'On Leave').length;
  const unreadCount = notifications.filter((notification) => notification.unread).length;
  const attendanceRate = Math.round(((presentCount + lateCount) / attendanceData.length) * 100);
  const pendingTasks = tasks.filter((task) => !task.done).length;
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });

  const markAllRead = () => setNotifications((current) => current.map((item) => ({ ...item, unread: false })));
  const markRead = (id) => setNotifications((current) => current.map((item) => item.id === id ? { ...item, unread: false } : item));
  const updateLeave = (id, action) => {
    const request = leaveRequests.find((item) => item.id === id);
    setLeaveRequests((current) => current.filter((item) => item.id !== id));
    setLeaveFeedback(`${request?.name ?? 'Request'} ${action === 'approve' ? 'approved' : 'declined'} (demo only).`);
  };
  const toggleTask = (id) => setTasks((current) => current.map((task) => task.id === id ? { ...task, done: !task.done } : task));
  const removeDocument = (id) => setDocuments((current) => current.filter((doc) => doc.id !== id));

  return (
    <div className="min-h-full space-y-7 text-slate-100">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center" data-aos="fade-down" data-aos-offset="40" data-aos-delay="50" data-aos-duration="700">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-sky-400"><span className="h-1.5 w-1.5 rounded-full bg-sky-400 shadow-[0_0_10px_#3b9eff]" /> Human Resources</div>
          <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">HR Overview</h1>
          <p className="mt-1.5 text-sm text-slate-400">Your workforce, attendance, and HR activities at a glance.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 rounded-xl border border-[#244663] bg-[#0a1e33] px-3.5 py-2.5 text-sm text-slate-300"><CalendarDays size={16} className="text-sky-400" />{today}</div>
          <button type="button" onClick={() => window.location.reload()} className="inline-flex items-center gap-2 rounded-xl border border-sky-500/30 bg-sky-500/10 px-3.5 py-2.5 text-sm font-medium text-sky-300 transition hover:bg-sky-500/20 focus:outline-none focus:ring-2 focus:ring-sky-500/50"><RefreshCw size={15} /> Refresh</button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4" data-aos="fade-down" data-aos-offset="40" data-aos-delay="100" data-aos-duration="700">
        <StatCard title="Total Employees" value="52" subtitle="Across 5 departments" icon={Users} accent="border-sky-400/20 bg-sky-400/10 text-sky-300" trend="8.3%" />
        <StatCard title="Present Today" value={String(presentCount + lateCount)} subtitle={`${attendanceRate}% of sample staff checked in`} icon={UserCheck} accent="border-emerald-400/20 bg-emerald-400/10 text-emerald-300" trend="4.2%" />
        <StatCard title="Absent Today" value={String(absentCount)} subtitle={`${leaveCount} employee${leaveCount === 1 ? '' : 's'} on approved leave`} icon={UserX} accent="border-rose-400/20 bg-rose-400/10 text-rose-300" trend="1.5%" trendUp={false} />
        <StatCard title="Unread Notifications" value={String(unreadCount)} subtitle="Updates that may need attention" icon={Bell} accent="border-amber-400/20 bg-amber-400/10 text-amber-300" />
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4" data-aos="fade-right" data-aos-offset="40" data-aos-delay="100" data-aos-duration="700">
        {[
          { label: 'Late Arrivals', value: String(lateCount), icon: Clock3, color: 'text-amber-300', bg: 'bg-amber-400/10' },
          { label: 'On Leave', value: String(leaveCount), icon: Coffee, color: 'text-sky-300', bg: 'bg-sky-400/10' },
          { label: 'Pending Leave Requests', value: String(leaveRequests.length), icon: ClipboardList, color: 'text-violet-300', bg: 'bg-violet-400/10' },
          { label: 'Open HR Tasks', value: String(pendingTasks), icon: ListTodo, color: 'text-emerald-300', bg: 'bg-emerald-400/10' },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-3 rounded-xl border border-[#1b3b5b] bg-[#091b2f] p-4 transition hover:border-[#3977a8]/70">
            <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.bg} ${item.color}`}><item.icon size={19} /></div>
            <div className="min-w-0"><p className="truncate text-xs text-slate-400">{item.label}</p><p className="mt-1 text-xl font-semibold text-white">{item.value}</p></div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3" data-aos="fade-up" data-aos-offset="40" data-aos-delay="100" data-aos-duration="700">
        <Panel title="Today's Attendance" subtitle="Employee check-in and check-out status" icon={CalendarClock} className="xl:col-span-2" action={<span className="rounded-full border border-sky-400/20 bg-sky-400/10 px-2.5 py-1 text-xs text-sky-300">{attendanceData.length} sample records</span>}>
          <div className="flex flex-col gap-3 border-b border-[#193653] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="relative w-full sm:max-w-xs"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" /><input value={attendanceSearch} onChange={(event) => setAttendanceSearch(event.target.value)} placeholder="Search employee or department..." className="w-full rounded-xl border border-[#244663] bg-[#061426] py-2.5 pl-9 pr-3 text-sm text-slate-200 outline-none placeholder:text-slate-600 focus:border-sky-500/70 focus:ring-2 focus:ring-sky-500/10" /></div>
            <div className="flex flex-wrap gap-1.5">{['All', 'Present', 'Late', 'Absent', 'On Leave'].map((status) => <button key={status} type="button" onClick={() => setAttendanceFilter(status)} className={`rounded-lg px-2.5 py-2 text-xs font-medium transition ${attendanceFilter === status ? 'bg-sky-500/20 text-sky-300 ring-1 ring-sky-400/30' : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'}`}>{status}</button>)}</div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[740px] text-left">
              <thead className="bg-[#0a2037] text-xs uppercase tracking-wider text-slate-500"><tr><th className="px-6 py-3.5 font-medium">Employee</th><th className="px-4 py-3.5 font-medium">Department</th><th className="px-4 py-3.5 font-medium">Check-in</th><th className="px-4 py-3.5 font-medium">Check-out</th><th className="px-6 py-3.5 font-medium">Status</th></tr></thead>
              <tbody className="divide-y divide-[#18334d]">
                {filteredAttendance.map((employee) => <tr key={employee.id} className="transition hover:bg-sky-400/[0.035]">
                  <td className="px-6 py-3.5"><div className="flex items-center gap-3"><div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-sky-400/15 bg-gradient-to-br from-sky-400/15 to-blue-700/10 text-xs font-semibold text-sky-200">{employee.initials}</div><div><p className="whitespace-nowrap text-sm font-medium text-slate-200">{employee.name}</p><p className="mt-0.5 whitespace-nowrap text-xs text-slate-500">{employee.role}</p></div></div></td>
                  <td className="px-4 py-3.5 text-sm text-slate-400">{employee.department}</td><td className="px-4 py-3.5 text-sm text-slate-400">{employee.checkIn}</td><td className="px-4 py-3.5 text-sm text-slate-400">{employee.checkOut}</td><td className="px-6 py-3.5"><StatusBadge status={employee.status} /></td>
                </tr>)}
                {filteredAttendance.length === 0 && <tr><td colSpan="5" className="px-6 py-10 text-center text-sm text-slate-500">No employees match your search.</td></tr>}
              </tbody>
            </table>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#193653] px-6 py-3 text-xs text-slate-500"><span>Showing {filteredAttendance.length} of {attendanceData.length} sample employees</span><span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-amber-400" />{lateCount} late arrivals</span></div>
        </Panel>

        <Panel title="Recent Notifications" subtitle={`${unreadCount} unread updates`} icon={Bell} action={<button type="button" onClick={markAllRead} className="text-xs font-medium text-sky-300 transition hover:text-sky-200">Mark all read</button>}>
          <div className="divide-y divide-[#18334d]">
            {(showAllNotifications ? notifications : notifications.slice(0, 4)).map((notification) => {
              const Icon = notification.icon;
              const toneClass = { blue: 'bg-sky-400/10 text-sky-300', green: 'bg-emerald-400/10 text-emerald-300', orange: 'bg-amber-400/10 text-amber-300', purple: 'bg-violet-400/10 text-violet-300' }[notification.tone];
              return <button key={notification.id} type="button" onClick={() => markRead(notification.id)} className={`flex w-full gap-3 px-5 py-4 text-left transition hover:bg-white/[0.025] ${notification.unread ? 'bg-sky-400/[0.025]' : ''}`}><div className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${toneClass}`}><Icon size={18} /></div><div className="min-w-0 flex-1"><div className="flex items-start justify-between gap-2"><p className="text-sm font-medium text-slate-200">{notification.title}</p>{notification.unread && <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-sky-400" />}</div><p className="mt-1 text-xs text-slate-400">{notification.detail}</p><p className="mt-2 text-[11px] text-slate-600">{notification.time}</p></div></button>;
            })}
          </div>
          <div className="border-t border-[#193653] px-5 py-3"><button type="button" onClick={() => setShowAllNotifications((value) => !value)} className="w-full rounded-lg py-2 text-sm font-medium text-sky-300 transition hover:bg-sky-400/5">{showAllNotifications ? 'Show fewer notifications' : 'View all notifications'}</button></div>
        </Panel>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2" data-aos="fade-up" data-aos-offset="40" data-aos-delay="100" data-aos-duration="700">
        <Panel title="Attendance Trends" subtitle="Presence, absences, and late arrivals" icon={TrendingUp} action={<select value={trendRange} onChange={(event) => setTrendRange(event.target.value)} className="rounded-lg border border-[#244663] bg-[#061426] px-2.5 py-2 text-xs text-slate-300 outline-none focus:border-sky-500/70"><option>7 days</option><option>30 days</option><option>6 months</option></select>}>
          <TrendChart range={trendRange} />
        </Panel>

        <Panel title="Department Overview" subtitle="Attendance by department" icon={Building2}>
          <div className="space-y-5 p-5 sm:p-6">
            {departmentData.map((department) => {
              const rate = Math.round((department.present / department.employees) * 100);
              return <div key={department.name}><div className="mb-2 flex items-center justify-between gap-3"><div className="flex min-w-0 items-center gap-2.5"><span className={`h-2.5 w-2.5 shrink-0 rounded-full ${department.color}`} /><span className="truncate text-sm font-medium text-slate-200">{department.name}</span><span className="text-xs text-slate-600">{department.employees} staff</span></div><div className="shrink-0 text-right"><span className="text-sm font-semibold text-slate-200">{rate}%</span><span className="ml-2 text-xs text-slate-500">{department.present}/{department.employees}</span></div></div><div className="h-2 overflow-hidden rounded-full bg-[#102b45]"><div className={`h-full rounded-full ${department.color} transition-all duration-700`} style={{ width: `${rate}%` }} /></div></div>;
            })}
          </div>
          <div className="grid grid-cols-3 border-t border-[#193653] bg-[#061426]/60"><div className="p-4 text-center"><p className="text-lg font-semibold text-white">52</p><p className="mt-1 text-[11px] text-slate-500">Total employees</p></div><div className="border-x border-[#193653] p-4 text-center"><p className="text-lg font-semibold text-emerald-300">43</p><p className="mt-1 text-[11px] text-slate-500">Present / late</p></div><div className="p-4 text-center"><p className="text-lg font-semibold text-rose-300">5</p><p className="mt-1 text-[11px] text-slate-500">Not checked in</p></div></div>
        </Panel>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2" data-aos="fade-up" data-aos-offset="40" data-aos-delay="100" data-aos-duration="700">
        <Panel title="Pending Leave Requests" subtitle="Review employee requests" icon={ClipboardList} action={<span className="rounded-full border border-amber-400/20 bg-amber-400/10 px-2.5 py-1 text-xs text-amber-300">{leaveRequests.length} pending</span>}>
          {leaveFeedback && <div className="mx-5 mt-4 flex items-center justify-between gap-3 rounded-lg border border-sky-400/20 bg-sky-400/5 px-3 py-2 text-xs text-sky-200"><span>{leaveFeedback}</span><button type="button" onClick={() => setLeaveFeedback('')} aria-label="Dismiss message"><X size={14} /></button></div>}
          <div className="divide-y divide-[#18334d]">
            {leaveRequests.map((request) => <div key={request.id} className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-400/15 bg-violet-400/10 text-xs font-semibold text-violet-200">{request.initials}</div>
              <div className="min-w-0 flex-1"><p className="text-sm font-medium text-slate-200">{request.name}</p><p className="mt-1 text-xs text-slate-500">{request.department} · {request.type}</p><p className="mt-1 text-xs text-sky-300">{request.dates} · {request.days} day{request.days > 1 ? 's' : ''}</p></div>
              <div className="flex gap-2 sm:shrink-0"><button type="button" onClick={() => updateLeave(request.id, 'decline')} className="inline-flex items-center gap-1.5 rounded-lg border border-rose-400/20 px-3 py-2 text-xs font-medium text-rose-300 transition hover:bg-rose-400/10"><X size={14} /> Decline</button><button type="button" onClick={() => updateLeave(request.id, 'approve')} className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/20 bg-emerald-400/10 px-3 py-2 text-xs font-medium text-emerald-300 transition hover:bg-emerald-400/20"><Check size={14} /> Approve</button></div>
            </div>)}
            {leaveRequests.length === 0 && <div className="px-5 py-10 text-center text-sm text-slate-500">No pending leave requests in this demo.</div>}
          </div>
          <div className="border-t border-[#193653] px-5 py-3 text-xs text-slate-500">Actions only change this page's demo state; no request is sent to a server.</div>
        </Panel>

        <Panel title="HR Task Center" subtitle="Track pending and completed HR work" icon={ListTodo} action={<select value={taskFilter} onChange={(event) => setTaskFilter(event.target.value)} className="rounded-lg border border-[#244663] bg-[#061426] px-2.5 py-2 text-xs text-slate-300 outline-none focus:border-sky-500/70"><option>All</option><option>Open</option><option>Completed</option></select>}>
          <div className="divide-y divide-[#18334d]">
            {tasks.filter((task) => taskFilter === 'All' || (taskFilter === 'Open' ? !task.done : task.done)).map((task) => <div key={task.id} className="flex items-start gap-3 px-5 py-4">
              <button type="button" onClick={() => toggleTask(task.id)} aria-label={task.done ? 'Mark task as open' : 'Mark task as completed'} className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition ${task.done ? 'border-emerald-400 bg-emerald-400 text-[#061426]' : 'border-slate-600 hover:border-sky-400'}`}>{task.done && <Check size={13} />}</button>
              <div className="min-w-0 flex-1"><p className={`text-sm font-medium ${task.done ? 'text-slate-500 line-through' : 'text-slate-200'}`}>{task.title}</p><p className="mt-1 text-xs text-slate-500">{task.detail}</p><div className="mt-2 flex flex-wrap items-center gap-2"><span className={`rounded-md px-2 py-1 text-[10px] ${task.priority === 'High' ? 'bg-rose-400/10 text-rose-300' : task.priority === 'Medium' ? 'bg-amber-400/10 text-amber-300' : 'bg-slate-700/60 text-slate-400'}`}>{task.priority} priority</span><span className="text-[11px] text-slate-500">{task.due}</span></div></div>
              <span className={`mt-1 h-2 w-2 shrink-0 rounded-full ${task.done ? 'bg-emerald-400' : 'bg-amber-400'}`} />
            </div>)}
          </div>
          <div className="border-t border-[#193653] px-5 py-3 text-xs text-slate-500">Click the checkbox to mark a task complete or reopen it.</div>
        </Panel>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2" data-aos="fade-up" data-aos-offset="40" data-aos-delay="100" data-aos-duration="700">
        <Panel title="Upcoming HR Events" subtitle="Interviews, reviews, and company milestones" icon={CalendarDays}>
          <div className="divide-y divide-[#18334d]">
            {upcomingEvents.map((event) => {
              const Icon = event.icon;
              const toneClass = { violet: 'bg-violet-400/10 text-violet-300', blue: 'bg-sky-400/10 text-sky-300', amber: 'bg-amber-400/10 text-amber-300', green: 'bg-emerald-400/10 text-emerald-300' }[event.tone];
              return <div key={event.id} className="flex items-center gap-3 px-5 py-4"><div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${toneClass}`}><Icon size={18} /></div><div className="min-w-0 flex-1"><p className="text-sm font-medium text-slate-200">{event.title}</p><p className="mt-1 text-xs text-slate-500">{event.detail}</p></div><div className="shrink-0 text-right"><p className="text-xs font-medium text-sky-300">{event.date}</p><p className="mt-1 text-[11px] text-slate-500">{event.time}</p></div></div>;
            })}
          </div>
        </Panel>

        <Panel title="Employee Documents & Reviews" subtitle="Items that need HR follow-up" icon={ShieldCheck} action={<span className="rounded-full border border-rose-400/20 bg-rose-400/10 px-2.5 py-1 text-xs text-rose-300">{documents.length} alerts</span>}>
          <div className="divide-y divide-[#18334d]">
            {documents.map((doc) => <div key={doc.id} className="flex items-center gap-3 px-5 py-4"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-400/10 text-rose-300"><FileText size={18} /></div><div className="min-w-0 flex-1"><p className="text-sm font-medium text-slate-200">{doc.name}</p><p className="mt-1 text-xs text-slate-500">{doc.employee} · {doc.type}</p><p className="mt-1 text-xs text-amber-300">{doc.due}</p></div><button type="button" onClick={() => removeDocument(doc.id)} className="rounded-lg p-2 text-slate-500 transition hover:bg-emerald-400/10 hover:text-emerald-300" aria-label={`Dismiss ${doc.name} demo alert`} title="Dismiss demo alert"><CheckCircle2 size={17} /></button></div>)}
            {documents.length === 0 && <div className="px-5 py-10 text-center text-sm text-slate-500">No document alerts in this demo.</div>}
          </div>
          <div className="border-t border-[#193653] px-5 py-3 text-xs text-slate-500">Dismiss only hides the sample alert locally.</div>
        </Panel>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2" data-aos="fade-up" data-aos-offset="40" data-aos-delay="100" data-aos-duration="700">
        <Panel title="Recently Joined Employees" subtitle="Latest additions to your team" icon={UserRoundCheck} action={<span className="text-xs text-slate-500">This month</span>}>
          <div className="divide-y divide-[#18334d]">{newEmployees.map((employee) => <div key={employee.id} className="flex items-center gap-3 px-5 py-3.5"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-400/15 bg-emerald-400/10 text-xs font-semibold text-emerald-200">{employee.initials}</div><div className="min-w-0 flex-1"><p className="truncate text-sm font-medium text-slate-200">{employee.name}</p><p className="mt-1 truncate text-xs text-slate-500">{employee.role}</p></div><span className="shrink-0 text-xs text-slate-400">{employee.date}</span></div>)}</div>
        </Panel>
        <Panel title="Quick Actions" subtitle="Common HR workflows" icon={ZapIcon} >
          <div className="grid grid-cols-2 gap-3 p-5">
            {[
              { label: 'Add Employee', description: 'Create a staff record', icon: UserPlus },
              { label: 'Record Attendance', description: 'Open attendance workflow', icon: CalendarCheck },
              { label: 'Review Leaves', description: 'Manage leave requests', icon: ClipboardList },
              { label: 'Send Announcement', description: 'Notify the organization', icon: Megaphone },
            ].map((action) => <button key={action.label} type="button" onClick={() => setLeaveFeedback(`${action.label}: connect this button to your app route.`)} className="group rounded-xl border border-[#244663] bg-[#0a2037]/70 p-4 text-left transition hover:border-sky-400/40 hover:bg-sky-400/[0.06]"><div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-sky-400/10 text-sky-300"><action.icon size={18} /></div><p className="text-sm font-medium text-slate-200">{action.label}</p><p className="mt-1 text-xs leading-5 text-slate-500">{action.description}</p><div className="mt-3 flex items-center gap-1 text-xs text-sky-300 opacity-0 transition group-hover:opacity-100">Connect route <ChevronRight size={13} /></div></button>)}
          </div>
          {leaveFeedback && <div className="mx-5 mb-4 rounded-lg border border-sky-400/20 bg-sky-400/5 px-3 py-2 text-xs text-sky-200">{leaveFeedback}</div>}
        </Panel>
      </div>

      <div className="flex items-start gap-3 rounded-xl border border-amber-400/20 bg-amber-400/[0.06] px-4 py-3.5 text-xs text-amber-100/80">
        <CircleAlert size={17} className="mt-0.5 shrink-0 text-amber-300" />
        <p><span className="font-semibold text-amber-200">Demo data:</span> Employee counts, attendance records, trends, notifications, leave requests, tasks, events, and document alerts are static placeholders. Approve/decline, task completion, notification read status, and dismiss actions only update this page's local state. Connect your APIs before using this for real HR decisions.</p>
      </div>
    </div>
  );
}

function ZapIcon(props) {
  return <TrendingUp {...props} />;
}
