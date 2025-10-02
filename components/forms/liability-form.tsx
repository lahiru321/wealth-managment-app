"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { dataStore } from "@/lib/data-store"
import { useToast } from "@/hooks/use-toast"
import { DataTable } from "@/components/data-table"

const liabilityTypes = [
  "Mortgage",
  "Auto Loan",
  "Personal Loan",
  "Student Loan",
  "Business Loan",
  "Home Equity Loan",
  "Payday Loan",
  "Other",
]

export function LiabilityForm() {
  const [formData, setFormData] = useState({
    name: "",
    amount: "",
    type: "",
    interestRate: "",
  })
  const [liabilities, setLiabilities] = useState(dataStore.getLiabilities())
  const { toast } = useToast()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name || !formData.amount || !formData.type || !formData.interestRate) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      })
      return
    }

    const newLiability = dataStore.addLiability({
      name: formData.name,
      amount: Number.parseFloat(formData.amount),
      type: formData.type,
      interestRate: Number.parseFloat(formData.interestRate),
      dateAdded: new Date(),
    })

    setLiabilities(dataStore.getLiabilities())
    setFormData({ name: "", amount: "", type: "", interestRate: "" })

    toast({
      title: "Success",
      description: "Liability added successfully!",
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
    { key: "name", label: "Liability Name" },
    { key: "type", label: "Type" },
    { key: "amount", label: "Outstanding Balance", render: (item: any) => formatCurrency(item.amount) },
    { key: "interestRate", label: "Interest Rate", render: (item: any) => `${item.interestRate}%` },
    { key: "dateAdded", label: "Date Added", render: (item: any) => formatDate(item.dateAdded) },
  ]

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Add Liability</CardTitle>
          <CardDescription>
            Track your debts including mortgages, loans, and other financial obligations.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Liability Name *</Label>
                <Input
                  id="name"
                  placeholder="e.g., Home Mortgage, Car Loan"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Liability Type *</Label>
                <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select liability type" />
                  </SelectTrigger>
                  <SelectContent>
                    {liabilityTypes.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="amount">Outstanding Balance *</Label>
                <Input
                  id="amount"
                  type="number"
                  placeholder="250000"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="interestRate">Interest Rate *</Label>
                <Input
                  id="interestRate"
                  type="number"
                  step="0.1"
                  placeholder="3.5"
                  value={formData.interestRate}
                  onChange={(e) => setFormData({ ...formData, interestRate: e.target.value })}
                  required
                />
              </div>
            </div>
            <Button type="submit" className="w-full">
              Add Liability
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Your Liabilities</CardTitle>
          <CardDescription>All your tracked debts and their outstanding balances.</CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable data={liabilities} columns={columns} />
        </CardContent>
      </Card>
    </div>
  )
}
