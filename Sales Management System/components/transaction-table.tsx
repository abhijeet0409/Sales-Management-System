"use client"

import type { Transaction } from "@/lib/types"

interface TransactionTableProps {
  data: Transaction[]
}

export default function TransactionTable({ data }: TransactionTableProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount)
  }

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-amber-100 bg-white shadow-sm">
      <table className="w-full">
        <thead className="border-b border-amber-100 bg-gradient-to-r from-orange-50 to-rose-50">
          <tr>
            <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-gray-900">Customer</th>
            <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-gray-900">Product</th>
            <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-gray-900">Qty</th>
            <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-gray-900">Price</th>
            <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-gray-900">Discount</th>
            <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-gray-900">Total</th>
            <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-gray-900">Final</th>
            <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-gray-900">Date</th>
            <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-gray-900">Method</th>
            <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-gray-900">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-amber-100">
          {data.map((row, idx) => (
            <tr key={idx} className="transition-colors hover:bg-orange-50">
              <td className="whitespace-nowrap px-6 py-4">
                <div>
                  <div className="text-sm font-semibold text-gray-900">{row.customerName}</div>
                  <div className="text-xs text-gray-600">{row.phoneNumber}</div>
                </div>
              </td>
              <td className="px-6 py-4">
                <div>
                  <div className="text-sm font-semibold text-gray-900">{row.productName}</div>
                  <div className="text-xs text-gray-600">{row.brand}</div>
                </div>
              </td>
              <td className="whitespace-nowrap px-6 py-4 text-sm font-semibold text-gray-900">{row.quantity}</td>
              <td className="whitespace-nowrap px-6 py-4 text-sm font-semibold text-gray-900">
                {formatCurrency(row.pricePerUnit)}
              </td>
              <td className="whitespace-nowrap px-6 py-4">
                <span
                  className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
                    row.discount > 0 ? "bg-rose-100 text-rose-800" : "bg-gray-100 text-gray-800"
                  }`}
                >
                  {row.discount}%
                </span>
              </td>
              <td className="whitespace-nowrap px-6 py-4 text-sm font-semibold text-gray-900">
                {formatCurrency(row.totalAmount)}
              </td>
              <td className="whitespace-nowrap px-6 py-4 text-sm font-bold text-orange-600">
                {formatCurrency(row.finalAmount)}
              </td>
              <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-700">{formatDate(row.date)}</td>
              <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-700">{row.paymentMethod}</td>
              <td className="whitespace-nowrap px-6 py-4">
                <span
                  className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
                    row.orderStatus === "Completed"
                      ? "bg-green-100 text-green-800"
                      : row.orderStatus === "Pending"
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-blue-100 text-blue-800"
                  }`}
                >
                  {row.orderStatus}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
