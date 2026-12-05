import { ChevronLeft, ChevronRight } from 'lucide-react'

const Pagination = ({
  pagination,
  onClick,
  currentPage,
  totalPages,
  totalDocs,
}) => {
  const getVisiblePages = () => {
    const pages = []
    const delta = 1

    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, i) => i + 1)
    }

    pages.push(1)

    const left = Math.max(2, currentPage - delta)
    const right = Math.min(totalPages - 1, currentPage + delta)

    if (left > 2) {
      pages.push('...')
    }

    for (let page = left; page <= right; page++) {
      pages.push(page)
    }

    if (right < totalPages - 1) {
      pages.push('...')
    }

    pages.push(totalPages)

    return pages
  }

  const visiblePages = getVisiblePages()

  return (
    <div className="flex flex-col gap-4 px-4 sm:flex-row sm:items-center sm:justify-between">
      {/* Showing Records */}
      <div className="text-center text-xs text-slate-400 sm:text-left sm:text-sm">
        Showing{' '}
        <span className="font-medium text-slate-50">
          {pagination.currentDataRange}
        </span>{' '}
        of {totalDocs} employees
      </div>

      {/* Pagination Controls */}
      <div className="flex items-center justify-center gap-1.5 sm:gap-2">
        {/* Previous */}
        <button
          onClick={() => onClick(currentPage - 1)}
          disabled={currentPage === 1}
          className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-sky-300/10 bg-white/[0.025] text-slate-300 transition-colors hover:border-sky-300/20 hover:bg-sky-400/[0.08] hover:text-sky-100 disabled:cursor-not-allowed disabled:opacity-40 sm:h-10 sm:w-10 sm:rounded-2xl"
        >
          <ChevronLeft size={18} />
        </button>

        {/* Page Numbers */}
        {visiblePages.map((page, index) =>
          page === '...' ? (
            <span
              key={`dots-${index}`}
              className="flex h-9 min-w-6 items-center justify-center text-sm text-slate-500 sm:h-10 sm:min-w-8"
            >
              ...
            </span>
          ) : (
            <button
              key={page}
              onClick={() => onClick(page)}
              className={`h-9 min-w-9 shrink-0 cursor-pointer rounded-xl border px-2 text-sm font-medium transition-all sm:h-10 sm:w-10 sm:rounded-2xl sm:px-0 ${currentPage === page
                  ? 'border-sky-300/30 bg-sky-400/20 text-sky-100 shadow-[0_0_18px_rgba(56,189,248,0.12)]'
                  : 'border-transparent text-slate-400 hover:border-sky-300/15 hover:bg-sky-400/[0.07] hover:text-sky-100'
                }`}
            >
              {page}
            </button>
          )
        )}

        {/* Next */}
        <button
          onClick={() => onClick(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-sky-300/10 bg-white/[0.025] text-slate-300 transition-colors hover:border-sky-300/20 hover:bg-sky-400/[0.08] hover:text-sky-100 disabled:cursor-not-allowed disabled:opacity-40 sm:h-10 sm:w-10 sm:rounded-2xl"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Current Page */}
      <div className="text-center text-xs text-slate-400 sm:text-right sm:text-sm">
        Page{' '}
        <span className="font-medium text-slate-100">
          {currentPage}
        </span>{' '}
        of{' '}
        <span className="font-medium text-slate-100">
          {totalPages}
        </span>
      </div>
    </div>
  )
}

export default Pagination