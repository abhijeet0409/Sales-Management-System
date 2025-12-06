"use client"

import { useState, useMemo } from "react"
import SalesHeader from "@/components/sales-header"
import FilterPanel from "@/components/filter-panel"
import SortingDropdown from "@/components/sorting-dropdown"
import TransactionTable from "@/components/transaction-table"
import PaginationControls from "@/components/pagination-controls"
import { salesData } from "@/lib/sample-data"
import type { Transaction, Filters, SortOption } from "@/lib/types"

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filters, setFilters] = useState<Filters>({
    regions: [],
    genders: [],
    ageRange: [0, 100],
    categories: [],
    tags: [],
    paymentMethods: [],
    dateRange: [new Date(2024, 0, 1), new Date(2024, 11, 31)],
  })
  const [sortOption, setSortOption] = useState<SortOption>("date-newest")
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  // Filter and search logic
  const filteredData = useMemo(() => {
    return salesData.filter((item: Transaction) => {
      // Search filter
      const searchLower = searchTerm.toLowerCase()
      const matchesSearch =
        item.customerName.toLowerCase().includes(searchLower) || item.phoneNumber.includes(searchTerm)

      // Region filter
      if (filters.regions.length > 0 && !filters.regions.includes(item.region)) {
        return false
      }

      // Gender filter
      if (filters.genders.length > 0 && !filters.genders.includes(item.gender)) {
        return false
      }

      // Age range filter
      if (item.age < filters.ageRange[0] || item.age > filters.ageRange[1]) {
        return false
      }

      // Product category filter
      if (filters.categories.length > 0 && !filters.categories.includes(item.category)) {
        return false
      }

      // Tags filter
      if (filters.tags.length > 0) {
        const hasMatchingTag = item.tags.some((tag) => filters.tags.includes(tag))
        if (!hasMatchingTag) return false
      }

      // Payment method filter
      if (filters.paymentMethods.length > 0 && !filters.paymentMethods.includes(item.paymentMethod)) {
        return false
      }

      // Date range filter
      const itemDate = new Date(item.date)
      if (itemDate < filters.dateRange[0] || itemDate > filters.dateRange[1]) {
        return false
      }

      return matchesSearch
    })
  }, [searchTerm, filters])

  // Sorting logic
  const sortedData = useMemo(() => {
    const sorted = [...filteredData]
    switch (sortOption) {
      case "date-newest":
        return sorted.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      case "date-oldest":
        return sorted.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      case "quantity-high":
        return sorted.sort((a, b) => b.quantity - a.quantity)
      case "quantity-low":
        return sorted.sort((a, b) => a.quantity - b.quantity)
      case "name-asc":
        return sorted.sort((a, b) => a.customerName.localeCompare(b.customerName))
      case "name-desc":
        return sorted.sort((a, b) => b.customerName.localeCompare(a.customerName))
      default:
        return sorted
    }
  }, [filteredData, sortOption])

  // Pagination logic
  const totalPages = Math.ceil(sortedData.length / itemsPerPage)
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage
    const end = start + itemsPerPage
    return sortedData.slice(start, end)
  }, [sortedData, currentPage])

  const handleReset = () => {
    setSearchTerm("")
    setFilters({
      regions: [],
      genders: [],
      ageRange: [0, 100],
      categories: [],
      tags: [],
      paymentMethods: [],
      dateRange: [new Date(2024, 0, 1), new Date(2024, 11, 31)],
    })
    setSortOption("date-newest")
    setCurrentPage(1)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <SalesHeader
          title="Sales Management Dashboard"
          description="Track and analyze your retail sales transactions with advanced filtering and sorting"
        />

        {/* Search Bar */}
        <div className="mb-8">
          <input
            type="text"
            placeholder="Search by customer name or phone number..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value)
              setCurrentPage(1)
            }}
            className="w-full rounded-xl border-2 border-amber-200 bg-white px-6 py-4 text-gray-900 placeholder-gray-400 shadow-sm transition-all duration-200 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-200"
          />
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
          {/* Filter Panel */}
          <div className="lg:col-span-1">
            <FilterPanel
              filters={filters}
              setFilters={setFilters}
              setCurrentPage={setCurrentPage}
              onReset={handleReset}
            />
          </div>

          {/* Main Content */}
          <div className="space-y-6 lg:col-span-3">
            {/* Sorting and Controls */}
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <SortingDropdown sortOption={sortOption} setSortOption={setSortOption} />
              <div className="text-sm font-medium text-amber-900">
                Showing <span className="font-bold">{paginatedData.length}</span> of{" "}
                <span className="font-bold">{sortedData.length}</span> results
              </div>
            </div>

            {/* Transaction Table */}
            {paginatedData.length > 0 ? (
              <div className="space-y-4">
                <TransactionTable data={paginatedData} />
                {/* Pagination */}
                <PaginationControls currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
              </div>
            ) : (
              <div className="rounded-xl border-2 border-dashed border-amber-300 bg-white p-12 text-center">
                <div className="mb-2 text-4xl">🔍</div>
                <h3 className="mb-2 text-lg font-semibold text-gray-900">No results found</h3>
                <p className="text-gray-600">Try adjusting your search or filter criteria</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
