// import React from 'react'

// const MiniStat = ({ title, value, subtitle, icon: Icon, tone }) => {
// return (
//     <div className="rounded-2xl border border-[#1b3b5b] bg-gradient-to-br from-[#0b2038] to-[#071629] p-5 transition duration-300 hover:-translate-y-0.5 hover:border-[#3977a8]/70">
//       <div className="flex items-start justify-between gap-3">
//         <div>
//           <p className="text-sm text-slate-400">{title}</p>
//           <p className="mt-3 text-3xl font-semibold tracking-tight text-white">{value}</p>
//           <p className="mt-2 text-xs text-slate-500">{subtitle}</p>
//         </div>
//         <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${tone}`}><Icon size={21} /></div>
//       </div>
//     </div>
//   );
// }

// export default MiniStat


import React from 'react'

const MiniStat = ({ title, value, subtitle, icon: Icon, tone }) => {
  return (
    <div className="rounded-2xl border border-[#1b3b5b] bg-gradient-to-br from-[#0b2038] to-[#071629] p-4 sm:p-5 transition duration-300 hover:-translate-y-0.5 hover:border-[#3977a8]/70">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm text-slate-400">{title}</p>
          <p className="mt-3 text-2xl font-semibold tracking-tight text-white break-words">{value}</p>
          <p className="mt-2 text-xs text-slate-500 break-words">{subtitle}</p>
        </div>
        <div className={`flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl border ${tone}`}>
          <Icon size={21} />
        </div>
      </div>
    </div>
  );
}

export default MiniStat
