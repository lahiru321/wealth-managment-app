export interface IncomeItem {
  id: string
  amount: number
  source: string
  interestRate?: number
  dateAdded: Date
}

export interface AssetItem {
  id: string
  name: string
  amount: number
  type: string
  interestRate?: number
  dateAdded: Date
}

export interface LiabilityItem {
  id: string
  name: string
  amount: number
  type: string
  interestRate: number
  dateAdded: Date
}

export interface CreditCardItem {
  id: string
  name: string
  outstandingBalance: number
  interestRate: number
  creditLimit: number
  dateAdded: Date
}

export interface Recommendation {
  id: string
  title: string
  description: string
  category: "debt_reduction" | "asset_growth" | "investment"
  status: "new" | "in_progress" | "completed"
  dateCreated: Date
}

export type RecommendationFilter = "all" | "new" | "in_progress" | "completed"
