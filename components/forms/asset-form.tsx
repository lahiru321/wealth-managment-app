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

const assetTypes = [
  "Cash",
  "Savings Account",
  "Checking Account",
  "Stocks",
  "Bonds",
  "Mutual Funds",
  "ETFs",
  "Real Estate",
  "Cryptocurrency",
  "Other",
]

export function AssetForm() {
  const [formData, setFormData] = useState({
    name: "",
    amount: "",
    type: "",
    interestRate: "",
  })
  const [assets, setAssets] = useState(dataStore.getAssets())
  const { toast } = useToast()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name || !formData.amount || !formData.type) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      })
      return
    }

    const newAsset = dataStore.addAsset({
      name: formData.name,
      amount: Number.parseFloat(formData.amount),
      type: formData.type,
      interestRate: formData.interestRate ? Number.parseFloat(formData.interestRate) : undefined,
      dateAdded: new Date(),
    })

    setAssets(dataStore.getAssets())
    setFormData({ name: "", amount: "", type: "", interestRate: "" })

    toast({
      title: "Success",
      description: "Asset added successfully!",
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
    { key: "name", label: "Asset Name" },
    { key: "type", label: "Type" },
    { key: "amount", label: "Value", render: (item: any) => formatCurrency(item.amount) },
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
          <CardTitle>Add Asset</CardTitle>
          <CardDescription>
            Track your assets including savings accounts, investments, real estate, and other valuable holdings.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Asset Name *</Label>
                <Input
                  id="name"
                  placeholder="e.g., Emergency Fund, Investment Portfolio"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Asset Type *</Label>
                <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select asset type" />
                  </SelectTrigger>
                  <SelectContent>
                    {assetTypes.map((type) => (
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
                <Label htmlFor="amount">Current Value *</Label>
                <Input
                  id="amount"
                  type="number"
                  placeholder="25000"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="interestRate">Interest Rate / APY (optional)</Label>
                <Input
                  id="interestRate"
                  type="number"
                  step="0.1"
                  placeholder="2.5"
                  value={formData.interestRate}
                  onChange={(e) => setFormData({ ...formData, interestRate: e.target.value })}
                />
              </div>
            </div>
            <Button type="submit" className="w-full">
              Add Asset
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Your Assets</CardTitle>
          <CardDescription>All your tracked assets and their current values.</CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable data={assets} columns={columns} />
        </CardContent>
      </Card>
    </div>
  )
}
