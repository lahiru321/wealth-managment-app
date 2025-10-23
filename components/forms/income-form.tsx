"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { apiService, type IncomeApiData } from "@/lib/api"
import { useToast } from "@/hooks/use-toast"
import { DataTable } from "@/components/data-table"

export function IncomeForm() {
  const [formData, setFormData] = useState({
    amount: "",
    source: "",
    interestRate: "",
  })
  const [income, setIncome] = useState<IncomeApiData[]>([])
  const [loading, setLoading] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const { toast } = useToast()

  // Load income data on component mount
  useEffect(() => {
    loadIncomeData()
  }, [])

  const loadIncomeData = async () => {
    setLoading(true)
    try {
      const response = await apiService.getIncomes()
      if (response.success && response.data) {
        setIncome(response.data)
      } else {
        toast({
          title: "Error",
          description: "Failed to load income data",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Error loading income data:", error)
      toast({
        title: "Error",
        description: "Failed to load income data. Please check if the backend is running.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.amount || !formData.source) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      })
      return
    }

    setSubmitting(true)
    try {
      const response = await apiService.createIncome({
        incomeSource: formData.source,
        amount: Number.parseFloat(formData.amount),
        interestRate: formData.interestRate ? Number.parseFloat(formData.interestRate) : 0,
      })

      if (response.success && response.data) {
        // Reload income data to get the updated list
        await loadIncomeData()
        setFormData({ amount: "", source: "", interestRate: "" })
        
        toast({
          title: "Success",
          description: "Income source added successfully!",
        })
      } else {
        toast({
          title: "Error",
          description: response.message || "Failed to add income source",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Error creating income:", error)
      toast({
        title: "Error",
        description: "Failed to add income source. Please check if the backend is running.",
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
    { key: "incomeSource", label: "Source" },
    { key: "amount", label: "Amount", render: (item: IncomeApiData) => formatCurrency(item.amount) },
    {
      key: "interestRate",
      label: "Interest Rate",
      render: (item: IncomeApiData) => (item.interestRate ? `${item.interestRate}%` : "N/A"),
    },
    { key: "createdAt", label: "Date Added", render: (item: IncomeApiData) => formatDate(new Date(item.createdAt)) },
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
            <Button type="submit" className="w-full" disabled={submitting}>
              {submitting ? "Adding..." : "Add Income Source"}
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
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <div className="text-muted-foreground">Loading income data...</div>
            </div>
          ) : (
            <DataTable data={income} columns={columns} />
          )}
        </CardContent>
      </Card>
    </div>
  )
}
