"use client"

interface PaginationControlsProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}

export default function PaginationControls({ currentPage, totalPages, onPageChange }: PaginationControlsProps) {
  if (totalPages <= 1) return null

  return (
    <div className="flex items-center justify-center gap-4 rounded-xl bg-white p-4 shadow-sm border border-amber-100">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="rounded-lg border-2 border-amber-200 bg-white px-4 py-2 font-semibold text-gray-900 transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:bg-orange-50 hover:border-orange-300 active:bg-orange-100"
      >
        ← Previous
      </button>

      <div className="flex items-center gap-2">
        {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
          const pageNum =
            totalPages <= 5
              ? i + 1
              : Math.max(1, currentPage - 2) + i <= totalPages
                ? Math.max(1, currentPage - 2) + i
                : totalPages - (4 - i)

          if (pageNum > totalPages) return null

          return (
            <button
              key={pageNum}
              onClick={() => onPageChange(pageNum)}
              className={`h-10 w-10 rounded-lg font-semibold transition-all ${
                currentPage === pageNum
                  ? "bg-gradient-to-r from-orange-500 to-rose-500 text-white shadow-md"
                  : "border-2 border-amber-200 bg-white text-gray-900 hover:bg-orange-50 hover:border-orange-300"
              }`}
            >
              {pageNum}
            </button>
          )
        })}
      </div>

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="rounded-lg border-2 border-amber-200 bg-white px-4 py-2 font-semibold text-gray-900 transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:bg-orange-50 hover:border-orange-300 active:bg-orange-100"
      >
        Next →
      </button>

      <div className="text-sm font-medium text-gray-700">
        Page <span className="font-bold text-orange-600">{currentPage}</span> of{" "}
        <span className="font-bold text-orange-600">{totalPages}</span>
      </div>
    </div>
  )
}
