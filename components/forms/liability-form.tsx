"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { apiService, type LiabilityApiData } from "@/lib/api"
import { useToast } from "@/hooks/use-toast"
import { DataTable } from "@/components/data-table"

const liabilityTypes = [
  "Mortgage",
  "Auto Loan",
  "Personal Loan",
  "Student Loan",
  "Business Loan",
  "Home Equity Loan",
  "Line of Credit",
  "Other",
]

export function LiabilityForm() {
  const [formData, setFormData] = useState({
    name: "",
    amount: "",
    type: "",
    interestRate: "",
  })
  const [liabilities, setLiabilities] = useState<LiabilityApiData[]>([])
  const [loading, setLoading] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const { toast } = useToast()

  // Load liability data on component mount
  useEffect(() => {
    loadLiabilityData()
  }, [])

  const loadLiabilityData = async () => {
    setLoading(true)
    try {
      const response = await apiService.getLiabilities()
      if (response.success && response.data) {
        setLiabilities(response.data)
      } else {
        toast({
          title: "Error",
          description: "Failed to load liability data",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Error loading liability data:", error)
      toast({
        title: "Error",
        description: "Failed to load liability data. Please check if the backend is running.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name || !formData.amount || !formData.type || !formData.interestRate) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      })
      return
    }

    setSubmitting(true)
    try {
      const response = await apiService.createLiability({
        name: formData.name,
        type: formData.type,
        balance: Number.parseFloat(formData.amount),
        rate: Number.parseFloat(formData.interestRate),
      })

      if (response.success && response.data) {
        // Reload liability data to get the updated list
        await loadLiabilityData()
        setFormData({ name: "", amount: "", type: "", interestRate: "" })
        
        toast({
          title: "Success",
          description: "Liability added successfully!",
        })
      } else {
        toast({
          title: "Error",
          description: response.message || "Failed to add liability",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Error creating liability:", error)
      toast({
        title: "Error",
        description: "Failed to add liability. Please check if the backend is running.",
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
    { key: "name", label: "Liability Name" },
    { key: "type", label: "Type" },
    { key: "balance", label: "Outstanding Balance", render: (item: LiabilityApiData) => formatCurrency(item.balance) },
    { key: "rate", label: "Interest Rate", render: (item: LiabilityApiData) => `${item.rate}%` },
    { key: "createdAt", label: "Date Added", render: (item: LiabilityApiData) => formatDate(new Date(item.createdAt)) },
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
            <Button type="submit" className="w-full" disabled={submitting}>
              {submitting ? "Adding..." : "Add Liability"}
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
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <div className="text-muted-foreground">Loading liability data...</div>
            </div>
          ) : (
            <DataTable data={liabilities} columns={columns} />
          )}
        </CardContent>
      </Card>
    </div>
  )
}
