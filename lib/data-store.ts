import type { IncomeItem, AssetItem, LiabilityItem, CreditCardItem, Recommendation } from "./types"

// Mock data store - in a real app, this would be connected to a database
class DataStore {
  private income: IncomeItem[] = [
    {
      id: "1",
      amount: 5000,
      source: "Salary",
      dateAdded: new Date("2024-01-01"),
    },
    {
      id: "2",
      amount: 1200,
      source: "Freelance",
      dateAdded: new Date("2024-01-15"),
    },
  ]

  private assets: AssetItem[] = [
    {
      id: "1",
      name: "Savings Account",
      amount: 25000,
      type: "Cash",
      interestRate: 2.5,
      dateAdded: new Date("2024-01-01"),
    },
    {
      id: "2",
      name: "Investment Portfolio",
      amount: 45000,
      type: "Stocks",
      interestRate: 8.2,
      dateAdded: new Date("2024-02-01"),
    },
  ]

  private liabilities: LiabilityItem[] = [
    {
      id: "1",
      name: "Home Mortgage",
      amount: 250000,
      type: "Mortgage",
      interestRate: 3.5,
      dateAdded: new Date("2023-06-01"),
    },
    {
      id: "2",
      name: "Car Loan",
      amount: 18000,
      type: "Auto Loan",
      interestRate: 4.2,
      dateAdded: new Date("2024-01-01"),
    },
  ]

  private creditCards: CreditCardItem[] = [
    {
      id: "1",
      name: "Chase Sapphire",
      outstandingBalance: 2500,
      interestRate: 18.9,
      creditLimit: 10000,
      dateAdded: new Date("2023-01-01"),
    },
    {
      id: "2",
      name: "Capital One",
      outstandingBalance: 800,
      interestRate: 22.4,
      creditLimit: 5000,
      dateAdded: new Date("2023-06-01"),
    },
  ]

  private recommendations: Recommendation[] = [
    {
      id: "1",
      title: "Pay off Capital One credit card first",
      description: "Focus on paying off your Capital One card with 22.4% interest rate to save on interest charges.",
      category: "debt_reduction",
      status: "new",
      dateCreated: new Date("2024-01-01"),
    },
    {
      id: "2",
      title: "Increase emergency fund",
      description: "Build your emergency fund to 6 months of expenses for better financial security.",
      category: "asset_growth",
      status: "in_progress",
      dateCreated: new Date("2024-01-05"),
    },
  ]

  // Income methods
  getIncome(): IncomeItem[] {
    return [...this.income]
  }

  addIncome(item: Omit<IncomeItem, "id">): IncomeItem {
    const newItem = { ...item, id: Date.now().toString() }
    this.income.push(newItem)
    return newItem
  }

  // Assets methods
  getAssets(): AssetItem[] {
    return [...this.assets]
  }

  addAsset(item: Omit<AssetItem, "id">): AssetItem {
    const newItem = { ...item, id: Date.now().toString() }
    this.assets.push(newItem)
    return newItem
  }

  // Liabilities methods
  getLiabilities(): LiabilityItem[] {
    return [...this.liabilities]
  }

  addLiability(item: Omit<LiabilityItem, "id">): LiabilityItem {
    const newItem = { ...item, id: Date.now().toString() }
    this.liabilities.push(newItem)
    return newItem
  }

  // Credit Cards methods
  getCreditCards(): CreditCardItem[] {
    return [...this.creditCards]
  }

  addCreditCard(item: Omit<CreditCardItem, "id">): CreditCardItem {
    const newItem = { ...item, id: Date.now().toString() }
    this.creditCards.push(newItem)
    return newItem
  }

  // Recommendations methods
  getRecommendations(): Recommendation[] {
    return [...this.recommendations]
  }

  addRecommendation(item: Omit<Recommendation, "id">): Recommendation {
    const newItem = { ...item, id: Date.now().toString() }
    this.recommendations.push(newItem)
    return newItem
  }

  updateRecommendationStatus(id: string, status: Recommendation["status"]): void {
    const recommendation = this.recommendations.find((r) => r.id === id)
    if (recommendation) {
      recommendation.status = status
    }
  }

  deleteRecommendation(id: string): void {
    this.recommendations = this.recommendations.filter((r) => r.id !== id)
  }

  // Summary calculations
  getTotalIncome(): number {
    return this.income.reduce((sum, item) => sum + item.amount, 0)
  }

  getTotalAssets(): number {
    return this.assets.reduce((sum, item) => sum + item.amount, 0)
  }

  getTotalLiabilities(): number {
    return this.liabilities.reduce((sum, item) => sum + item.amount, 0)
  }

  getTotalCreditCardDebt(): number {
    return this.creditCards.reduce((sum, item) => sum + item.outstandingBalance, 0)
  }

  generateRecommendations(): void {
    const recommendations = [
      {
        title: "Optimize debt repayment strategy",
        description: "Consider the avalanche method to pay off high-interest debt first and save on interest charges.",
        category: "debt_reduction" as const,
        status: "new" as const,
        dateCreated: new Date(),
      },
      {
        title: "Diversify investment portfolio",
        description: "Consider adding bonds or REITs to balance your stock-heavy portfolio for better risk management.",
        category: "investment" as const,
        status: "new" as const,
        dateCreated: new Date(),
      },
      {
        title: "Increase monthly savings rate",
        description: "Try to save 20% of your income by automating transfers to your savings account.",
        category: "asset_growth" as const,
        status: "new" as const,
        dateCreated: new Date(),
      },
    ]

    recommendations.forEach((rec) => this.addRecommendation(rec))
  }
}

export const dataStore = new DataStore()
