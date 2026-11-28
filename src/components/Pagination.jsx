import { ChevronLeft, ChevronRight } from 'lucide-react'
import React from 'react'

const Pagination = ({pagination, onClick, currentPage, totalPages, totalDocs}) => {
  return (
    <div className="flex items-center justify-between px-4 py-4">
          <div className="text-sm text-slate-400">
            Showing <span className="font-medium text-slate-50">{pagination.currentDataRange}</span> of {totalDocs} employees
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onClick(currentPage - 1)}
              disabled={currentPage === 1}
              className="cursor-pointer rounded-2xl border border-sky-300/10 bg-white/[0.025] p-3 text-slate-300 transition-colors hover:border-sky-300/20 hover:bg-sky-400/[0.08] hover:text-sky-100 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <ChevronLeft size={20} />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => onClick(page)}
                className={`h-10 w-10 cursor-pointer rounded-2xl border font-medium transition-all ${
                  currentPage === page
                    ? 'border-sky-300/30 bg-sky-400/20 text-sky-100 shadow-[0_0_18px_rgba(56,189,248,0.12)]'
                    : 'border-transparent text-slate-400 hover:border-sky-300/15 hover:bg-sky-400/[0.07] hover:text-sky-100'
                }`}
              >
                {page}
              </button>
            ))}

            <button
              onClick={() => onClick(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="cursor-pointer rounded-2xl border border-sky-300/10 bg-white/[0.025] p-3 text-slate-300 transition-colors hover:border-sky-300/20 hover:bg-sky-400/[0.08] hover:text-sky-100 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          <div className="text-sm text-slate-400">
            Page <span className="font-medium text-slate-100">{currentPage}</span> of <span className="font-medium text-slate-100">{totalPages}</span>
          </div>
        </div>
  )
}

export default Pagination
