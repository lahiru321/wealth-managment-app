"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { dataStore } from "@/lib/data-store"
import { TrendingUp, TrendingDown, DollarSign, CreditCard } from "lucide-react"

export function SummaryCards() {
  const totalIncome = dataStore.getTotalIncome()
  const totalAssets = dataStore.getTotalAssets()
  const totalLiabilities = dataStore.getTotalLiabilities()
  const totalCreditCardDebt = dataStore.getTotalCreditCardDebt()

  const netWorth = totalAssets - totalLiabilities - totalCreditCardDebt

  const cards = [
    {
      title: "Total Income",
      value: totalIncome,
      icon: DollarSign,
      trend: "up",
      description: "Current month",
    },
    {
      title: "Total Assets",
      value: totalAssets,
      icon: TrendingUp,
      trend: "up",
      description: "Portfolio value",
    },
    {
      title: "Total Liabilities",
      value: totalLiabilities,
      icon: TrendingDown,
      trend: "down",
      description: "Outstanding debt",
    },
    {
      title: "Credit Card Debt",
      value: totalCreditCardDebt,
      icon: CreditCard,
      trend: "down",
      description: "Outstanding balance",
    },
  ]

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card) => {
        const Icon = card.icon
        return (
          <Card key={card.title} className="relative overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{card.title}</CardTitle>
              <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{formatCurrency(card.value)}</div>
              <p className="text-xs text-muted-foreground mt-1">{card.description}</p>
            </CardContent>
          </Card>
        )
      })}

      {/* Net Worth Card */}
      <Card className="md:col-span-2 lg:col-span-4 bg-primary/5 border-primary/20">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-foreground">Net Worth</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-primary">{formatCurrency(netWorth)}</div>
          <p className="text-sm text-muted-foreground mt-1">Assets minus liabilities and credit card debt</p>
        </CardContent>
      </Card>
    </div>
  )
}
