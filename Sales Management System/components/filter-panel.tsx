"use client"

import type React from "react"

import { useState } from "react"
import type { Filters } from "@/lib/types"
import { REGIONS, CATEGORIES, PAYMENT_METHODS, TAGS } from "@/lib/constants"

interface FilterPanelProps {
  filters: Filters
  setFilters: (filters: Filters) => void
  setCurrentPage: (page: number) => void
  onReset: () => void
}

export default function FilterPanel({ filters, setFilters, setCurrentPage, onReset }: FilterPanelProps) {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    region: true,
    gender: true,
    age: true,
    category: false,
    tags: false,
    payment: false,
    date: false,
  })

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }))
  }

  const handleFilterChange = (type: string, value: any, isChecked?: boolean) => {
    const newFilters = { ...filters }

    if (isChecked === undefined) {
      // Range or array update
      if (type === "ageRange") {
        newFilters.ageRange = value
      } else if (type === "dateRange") {
        newFilters.dateRange = value
      }
    } else if (isChecked) {
      // Add to array
      if (type === "regions") {
        if (!newFilters.regions.includes(value)) {
          newFilters.regions.push(value)
        }
      } else if (type === "genders") {
        if (!newFilters.genders.includes(value)) {
          newFilters.genders.push(value)
        }
      } else if (type === "categories") {
        if (!newFilters.categories.includes(value)) {
          newFilters.categories.push(value)
        }
      } else if (type === "tags") {
        if (!newFilters.tags.includes(value)) {
          newFilters.tags.push(value)
        }
      } else if (type === "paymentMethods") {
        if (!newFilters.paymentMethods.includes(value)) {
          newFilters.paymentMethods.push(value)
        }
      }
    } else {
      // Remove from array
      if (type === "regions") {
        newFilters.regions = newFilters.regions.filter((v) => v !== value)
      } else if (type === "genders") {
        newFilters.genders = newFilters.genders.filter((v) => v !== value)
      } else if (type === "categories") {
        newFilters.categories = newFilters.categories.filter((v) => v !== value)
      } else if (type === "tags") {
        newFilters.tags = newFilters.tags.filter((v) => v !== value)
      } else if (type === "paymentMethods") {
        newFilters.paymentMethods = newFilters.paymentMethods.filter((v) => v !== value)
      }
    }

    setFilters(newFilters)
    setCurrentPage(1)
  }

  return (
    <div className="sticky top-8 space-y-4">
      <div className="rounded-xl bg-white p-6 shadow-sm border border-amber-100">
        <div className="flex items-center justify-between gap-2 mb-4">
          <h2 className="text-lg font-bold text-gray-900">Filters</h2>
          <button
            onClick={onReset}
            className="text-xs font-medium text-orange-600 hover:text-orange-700 transition-colors"
          >
            Reset All
          </button>
        </div>

        {/* Region Filter */}
        <FilterSection title="Region" section="region" expanded={expandedSections.region} onToggle={toggleSection}>
          <div className="space-y-2">
            {REGIONS.map((region) => (
              <label key={region} className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.regions.includes(region)}
                  onChange={(e) => handleFilterChange("regions", region, e.target.checked)}
                  className="w-4 h-4 rounded border-2 border-amber-300 text-orange-600 cursor-pointer accent-orange-600"
                />
                <span className="text-sm text-gray-700">{region}</span>
              </label>
            ))}
          </div>
        </FilterSection>

        {/* Gender Filter */}
        <FilterSection title="Gender" section="gender" expanded={expandedSections.gender} onToggle={toggleSection}>
          <div className="space-y-2">
            {["Male", "Female", "Other"].map((gender) => (
              <label key={gender} className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.genders.includes(gender)}
                  onChange={(e) => handleFilterChange("genders", gender, e.target.checked)}
                  className="w-4 h-4 rounded border-2 border-amber-300 text-orange-600 cursor-pointer accent-orange-600"
                />
                <span className="text-sm text-gray-700">{gender}</span>
              </label>
            ))}
          </div>
        </FilterSection>

        {/* Age Range Filter */}
        <FilterSection title="Age Range" section="age" expanded={expandedSections.age} onToggle={toggleSection}>
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <input
                type="number"
                min="0"
                max="100"
                value={filters.ageRange[0]}
                onChange={(e) =>
                  handleFilterChange("ageRange", [Number.parseInt(e.target.value) || 0, filters.ageRange[1]])
                }
                className="w-full rounded-lg border-2 border-amber-200 px-3 py-2 text-sm focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-200"
              />
              <span className="text-sm font-medium text-gray-600">to</span>
              <input
                type="number"
                min="0"
                max="100"
                value={filters.ageRange[1]}
                onChange={(e) =>
                  handleFilterChange("ageRange", [filters.ageRange[0], Number.parseInt(e.target.value) || 100])
                }
                className="w-full rounded-lg border-2 border-amber-200 px-3 py-2 text-sm focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-200"
              />
            </div>
            <div className="text-xs text-gray-600">
              {filters.ageRange[0]} - {filters.ageRange[1]} years
            </div>
          </div>
        </FilterSection>

        {/* Category Filter */}
        <FilterSection
          title="Category"
          section="category"
          expanded={expandedSections.category}
          onToggle={toggleSection}
        >
          <div className="space-y-2">
            {CATEGORIES.map((category) => (
              <label key={category} className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.categories.includes(category)}
                  onChange={(e) => handleFilterChange("categories", category, e.target.checked)}
                  className="w-4 h-4 rounded border-2 border-amber-300 text-orange-600 cursor-pointer accent-orange-600"
                />
                <span className="text-sm text-gray-700">{category}</span>
              </label>
            ))}
          </div>
        </FilterSection>

        {/* Tags Filter */}
        <FilterSection title="Tags" section="tags" expanded={expandedSections.tags} onToggle={toggleSection}>
          <div className="flex flex-wrap gap-2">
            {TAGS.map((tag) => (
              <button
                key={tag}
                onClick={() => handleFilterChange("tags", tag, !filters.tags.includes(tag))}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-all ${
                  filters.tags.includes(tag)
                    ? "bg-orange-500 text-white"
                    : "border border-amber-300 bg-amber-50 text-gray-700 hover:bg-amber-100"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </FilterSection>

        {/* Payment Method Filter */}
        <FilterSection
          title="Payment Method"
          section="payment"
          expanded={expandedSections.payment}
          onToggle={toggleSection}
        >
          <div className="space-y-2">
            {PAYMENT_METHODS.map((method) => (
              <label key={method} className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.paymentMethods.includes(method)}
                  onChange={(e) => handleFilterChange("paymentMethods", method, e.target.checked)}
                  className="w-4 h-4 rounded border-2 border-amber-300 text-orange-600 cursor-pointer accent-orange-600"
                />
                <span className="text-sm text-gray-700">{method}</span>
              </label>
            ))}
          </div>
        </FilterSection>
      </div>
    </div>
  )
}

interface FilterSectionProps {
  title: string
  section: string
  expanded: boolean
  onToggle: (section: string) => void
  children: React.ReactNode
}

function FilterSection({ title, section, expanded, onToggle, children }: FilterSectionProps) {
  return (
    <div className="border-t border-amber-100 pt-4 first:border-t-0 first:pt-0">
      <button
        onClick={() => onToggle(section)}
        className="flex w-full items-center justify-between text-sm font-semibold text-gray-900 hover:text-orange-600 transition-colors"
      >
        {title}
        <span className={`transition-transform ${expanded ? "rotate-180" : ""}`}>▼</span>
      </button>
      {expanded && <div className="mt-3">{children}</div>}
    </div>
  )
}
