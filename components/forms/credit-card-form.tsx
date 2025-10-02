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

export function CreditCardForm() {
  const [formData, setFormData] = useState({
    name: "",
    outstandingBalance: "",
    interestRate: "",
    creditLimit: "",
  })
  const [creditCards, setCreditCards] = useState(dataStore.getCreditCards())
  const { toast } = useToast()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name || !formData.outstandingBalance || !formData.interestRate || !formData.creditLimit) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      })
      return
    }

    const newCreditCard = dataStore.addCreditCard({
      name: formData.name,
      outstandingBalance: Number.parseFloat(formData.outstandingBalance),
      interestRate: Number.parseFloat(formData.interestRate),
      creditLimit: Number.parseFloat(formData.creditLimit),
      dateAdded: new Date(),
    })

    setCreditCards(dataStore.getCreditCards())
    setFormData({ name: "", outstandingBalance: "", interestRate: "", creditLimit: "" })

    toast({
      title: "Success",
      description: "Credit card added successfully!",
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
    { key: "name", label: "Card Name" },
    {
      key: "outstandingBalance",
      label: "Outstanding Balance",
      render: (item: any) => formatCurrency(item.outstandingBalance),
    },
    { key: "creditLimit", label: "Credit Limit", render: (item: any) => formatCurrency(item.creditLimit) },
    { key: "interestRate", label: "Interest Rate", render: (item: any) => `${item.interestRate}%` },
    {
      key: "utilization",
      label: "Utilization",
      render: (item: any) => `${((item.outstandingBalance / item.creditLimit) * 100).toFixed(1)}%`,
    },
    { key: "dateAdded", label: "Date Added", render: (item: any) => formatDate(item.dateAdded) },
  ]

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Add Credit Card</CardTitle>
          <CardDescription>
            Track your credit cards including outstanding balances, interest rates, and credit limits.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Card Name *</Label>
                <Input
                  id="name"
                  placeholder="e.g., Chase Sapphire, Capital One"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="outstandingBalance">Outstanding Balance *</Label>
                <Input
                  id="outstandingBalance"
                  type="number"
                  placeholder="2500"
                  value={formData.outstandingBalance}
                  onChange={(e) => setFormData({ ...formData, outstandingBalance: e.target.value })}
                  required
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="interestRate">Interest Rate (APR) *</Label>
                <Input
                  id="interestRate"
                  type="number"
                  step="0.1"
                  placeholder="18.9"
                  value={formData.interestRate}
                  onChange={(e) => setFormData({ ...formData, interestRate: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="creditLimit">Credit Limit *</Label>
                <Input
                  id="creditLimit"
                  type="number"
                  placeholder="10000"
                  value={formData.creditLimit}
                  onChange={(e) => setFormData({ ...formData, creditLimit: e.target.value })}
                  required
                />
              </div>
            </div>
            <Button type="submit" className="w-full">
              Add Credit Card
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Your Credit Cards</CardTitle>
          <CardDescription>All your tracked credit cards and their current balances.</CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable data={creditCards} columns={columns} />
        </CardContent>
      </Card>
    </div>
  )
}
