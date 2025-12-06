"use client"

import type { SortOption } from "@/lib/types"

interface SortingDropdownProps {
  sortOption: SortOption
  setSortOption: (option: SortOption) => void
}

const sortOptions: { value: SortOption; label: string }[] = [
  { value: "date-newest", label: "Date (Newest First)" },
  { value: "date-oldest", label: "Date (Oldest First)" },
  { value: "quantity-high", label: "Quantity (High to Low)" },
  { value: "quantity-low", label: "Quantity (Low to High)" },
  { value: "name-asc", label: "Customer Name (A-Z)" },
  { value: "name-desc", label: "Customer Name (Z-A)" },
]

export default function SortingDropdown({ sortOption, setSortOption }: SortingDropdownProps) {
  return (
    <div className="flex items-center gap-3">
      <label htmlFor="sort" className="text-sm font-medium text-gray-700">
        Sort by:
      </label>
      <select
        id="sort"
        value={sortOption}
        onChange={(e) => setSortOption(e.target.value as SortOption)}
        className="rounded-lg border-2 border-amber-200 bg-white px-4 py-2 text-sm font-medium text-gray-900 shadow-sm transition-all duration-200 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-200 cursor-pointer"
      >
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  )
}
