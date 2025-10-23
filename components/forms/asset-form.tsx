"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { apiService, type AssetApiData } from "@/lib/api"
import { useToast } from "@/hooks/use-toast"
import { DataTable } from "@/components/data-table"

const assetTypes = [
  "Real Estate",
  "Stocks",
  "Bonds",
  "Mutual Funds",
  "Savings Account",
  "Checking Account",
  "CD",
  "Crypto",
  "Precious Metals",
  "Other",
]

export function AssetForm() {
  const [formData, setFormData] = useState({
    name: "",
    amount: "",
    type: "",
    interestRate: "",
  })
  const [assets, setAssets] = useState<AssetApiData[]>([])
  const [loading, setLoading] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const { toast } = useToast()

  // Load asset data on component mount
  useEffect(() => {
    loadAssetData()
  }, [])

  const loadAssetData = async () => {
    setLoading(true)
    try {
      const response = await apiService.getAssets()
      if (response.success && response.data) {
        setAssets(response.data)
      } else {
        toast({
          title: "Error",
          description: "Failed to load asset data",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Error loading asset data:", error)
      toast({
        title: "Error",
        description: "Failed to load asset data. Please check if the backend is running.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name || !formData.amount || !formData.type) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      })
      return
    }

    setSubmitting(true)
    try {
      const response = await apiService.createAsset({
        name: formData.name,
        assetType: formData.type,
        currentValue: Number.parseFloat(formData.amount),
        interestRate: formData.interestRate ? Number.parseFloat(formData.interestRate) : 0,
      })

      if (response.success && response.data) {
        // Reload asset data to get the updated list
        await loadAssetData()
        setFormData({ name: "", amount: "", type: "", interestRate: "" })
        
        toast({
          title: "Success",
          description: "Asset added successfully!",
        })
      } else {
        toast({
          title: "Error",
          description: response.message || "Failed to add asset",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Error creating asset:", error)
      toast({
        title: "Error",
        description: "Failed to add asset. Please check if the backend is running.",
        variant: "destructive",
      })
    } finally {
      setSubmitting(false)
    }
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
    { key: "assetType", label: "Type" },
    { key: "currentValue", label: "Value", render: (item: AssetApiData) => formatCurrency(item.currentValue) },
    {
      key: "interestRate",
      label: "Interest Rate",
      render: (item: AssetApiData) => (item.interestRate ? `${item.interestRate}%` : "N/A"),
    },
    { key: "createdAt", label: "Date Added", render: (item: AssetApiData) => formatDate(new Date(item.createdAt)) },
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
            <Button type="submit" className="w-full" disabled={submitting}>
              {submitting ? "Adding..." : "Add Asset"}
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
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <div className="text-muted-foreground">Loading asset data...</div>
            </div>
          ) : (
            <DataTable data={assets} columns={columns} />
          )}
        </CardContent>
      </Card>
    </div>
  )
}
