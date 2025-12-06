export interface Transaction {
  customerId: string
  customerName: string
  phoneNumber: string
  gender: string
  age: number
  region: string
  productId: string
  productName: string
  brand: string
  category: string
  tags: string[]
  quantity: number
  pricePerUnit: number
  discount: number
  totalAmount: number
  finalAmount: number
  date: string
  paymentMethod: string
  orderStatus: string
  deliveryType: string
  storeId: string
  storeLocation: string
  salespersonId: string
  employeeName: string
}

export interface Filters {
  regions: string[]
  genders: string[]
  ageRange: [number, number]
  categories: string[]
  tags: string[]
  paymentMethods: string[]
  dateRange: [Date, Date]
}

export type SortOption = "date-newest" | "date-oldest" | "quantity-high" | "quantity-low" | "name-asc" | "name-desc"
