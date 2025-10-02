"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { dataStore } from "@/lib/data-store"
import { ArrowRight, Plus } from "lucide-react"
import Link from "next/link"

export function DashboardOverview() {
  const income = dataStore.getIncome()
  const assets = dataStore.getAssets()
  const liabilities = dataStore.getLiabilities()
  const creditCards = dataStore.getCreditCards()
  const recommendations = dataStore.getRecommendations()

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(date)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Recent Income */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold">Recent Income</CardTitle>
          <Link href="/add">
            <Button variant="outline" size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Add Income
            </Button>
          </Link>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {income.slice(0, 3).map((item) => (
              <div key={item.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div>
                  <p className="font-medium text-foreground">{item.source}</p>
                  <p className="text-sm text-muted-foreground">{formatDate(item.dateAdded)}</p>
                </div>
                <p className="font-semibold text-accent">{formatCurrency(item.amount)}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Top Assets */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold">Top Assets</CardTitle>
          <Link href="/add">
            <Button variant="outline" size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Add Asset
            </Button>
          </Link>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {assets.slice(0, 3).map((item) => (
              <div key={item.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div>
                  <p className="font-medium text-foreground">{item.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {item.type} • {item.interestRate ? `${item.interestRate}% APY` : "No interest"}
                  </p>
                </div>
                <p className="font-semibold text-primary">{formatCurrency(item.amount)}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Recommendations */}
      <Card className="lg:col-span-2">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold">Recent Recommendations</CardTitle>
          <Link href="/recommendations">
            <Button variant="outline" size="sm">
              View All
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </Link>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recommendations.slice(0, 2).map((rec) => (
              <div key={rec.id} className="p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-foreground">{rec.title}</h4>
                  <span
                    className={`px-2 py-1 text-xs rounded-full ${
                      rec.status === "new"
                        ? "bg-accent/20 text-accent"
                        : rec.status === "in_progress"
                          ? "bg-primary/20 text-primary"
                          : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {rec.status.replace("_", " ")}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">{rec.description}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
