"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { apiService, type CreditCardApiData } from "@/lib/api"
import { useToast } from "@/hooks/use-toast"
import { DataTable } from "@/components/data-table"

export function CreditCardForm() {
  const [formData, setFormData] = useState({
    name: "",
    outstandingBalance: "",
    interestRate: "",
    creditLimit: "",
  })
  const [creditCards, setCreditCards] = useState<CreditCardApiData[]>([])
  const [loading, setLoading] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const { toast } = useToast()

  // Load credit card data on component mount
  useEffect(() => {
    loadCreditCardData()
  }, [])

  const loadCreditCardData = async () => {
    setLoading(true)
    try {
      const response = await apiService.getCreditCards()
      if (response.success && response.data) {
        setCreditCards(response.data)
      } else {
        toast({
          title: "Error",
          description: "Failed to load credit card data",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Error loading credit card data:", error)
      toast({
        title: "Error",
        description: "Failed to load credit card data. Please check if the backend is running.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name || !formData.outstandingBalance || !formData.interestRate || !formData.creditLimit) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      })
      return
    }

    setSubmitting(true)
    try {
      const response = await apiService.createCreditCard({
        name: formData.name,
        balance: Number.parseFloat(formData.outstandingBalance),
        apr: Number.parseFloat(formData.interestRate),
        creditLimit: Number.parseFloat(formData.creditLimit),
      })

      if (response.success && response.data) {
        // Reload credit card data to get the updated list
        await loadCreditCardData()
        setFormData({ name: "", outstandingBalance: "", interestRate: "", creditLimit: "" })
        
        toast({
          title: "Success",
          description: "Credit card added successfully!",
        })
      } else {
        toast({
          title: "Error",
          description: response.message || "Failed to add credit card",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Error creating credit card:", error)
      toast({
        title: "Error",
        description: "Failed to add credit card. Please check if the backend is running.",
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
    { key: "name", label: "Card Name" },
    {
      key: "balance",
      label: "Outstanding Balance",
      render: (item: CreditCardApiData) => formatCurrency(item.balance),
    },
    { key: "creditLimit", label: "Credit Limit", render: (item: CreditCardApiData) => formatCurrency(item.creditLimit) },
    { key: "apr", label: "Interest Rate", render: (item: CreditCardApiData) => `${item.apr}%` },
    {
      key: "creditUtilization",
      label: "Utilization",
      render: (item: CreditCardApiData) => `${item.creditUtilization}%`,
    },
    { key: "createdAt", label: "Date Added", render: (item: CreditCardApiData) => formatDate(new Date(item.createdAt)) },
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
            <Button type="submit" className="w-full" disabled={submitting}>
              {submitting ? "Adding..." : "Add Credit Card"}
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
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <div className="text-muted-foreground">Loading credit card data...</div>
            </div>
          ) : (
            <DataTable data={creditCards} columns={columns} />
          )}
        </CardContent>
      </Card>
    </div>
  )
}
