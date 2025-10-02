"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { dataStore } from "@/lib/data-store"
import { useToast } from "@/hooks/use-toast"
import { DataTable } from "@/components/data-table"

export function IncomeForm() {
  const [formData, setFormData] = useState({
    amount: "",
    source: "",
    interestRate: "",
  })
  const [income, setIncome] = useState(dataStore.getIncome())
  const { toast } = useToast()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.amount || !formData.source) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      })
      return
    }

    const newIncome = dataStore.addIncome({
      amount: Number.parseFloat(formData.amount),
      source: formData.source,
      interestRate: formData.interestRate ? Number.parseFloat(formData.interestRate) : undefined,
      dateAdded: new Date(),
    })

    setIncome(dataStore.getIncome())
    setFormData({ amount: "", source: "", interestRate: "" })

    toast({
      title: "Success",
      description: "Income source added successfully!",
    })
  }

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

  const columns = [
    { key: "source", label: "Source" },
    { key: "amount", label: "Amount", render: (item: any) => formatCurrency(item.amount) },
    {
      key: "interestRate",
      label: "Interest Rate",
      render: (item: any) => (item.interestRate ? `${item.interestRate}%` : "N/A"),
    },
    { key: "dateAdded", label: "Date Added", render: (item: any) => formatDate(item.dateAdded) },
  ]

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Add Income Source</CardTitle>
          <CardDescription>
            Track your various income sources including salary, freelance work, investments, and more.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="source">Income Source *</Label>
                <Input
                  id="source"
                  placeholder="e.g., Salary, Freelance, Dividends"
                  value={formData.source}
                  onChange={(e) => setFormData({ ...formData, source: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="amount">Monthly Amount *</Label>
                <Input
                  id="amount"
                  type="number"
                  placeholder="5000"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="interestRate">Interest Rate (optional)</Label>
              <Input
                id="interestRate"
                type="number"
                step="0.1"
                placeholder="2.5"
                value={formData.interestRate}
                onChange={(e) => setFormData({ ...formData, interestRate: e.target.value })}
              />
            </div>
            <Button type="submit" className="w-full">
              Add Income Source
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Your Income Sources</CardTitle>
          <CardDescription>All your tracked income sources and their details.</CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable data={income} columns={columns} />
        </CardContent>
      </Card>
    </div>
  )
}
