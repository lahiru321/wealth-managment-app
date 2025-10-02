"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { IncomeForm } from "./forms/income-form"
import { AssetForm } from "./forms/asset-form"
import { LiabilityForm } from "./forms/liability-form"
import { CreditCardForm } from "./forms/credit-card-form"
import { DollarSign, TrendingUp, TrendingDown, CreditCard } from "lucide-react"

export function AddDataTabs() {
  return (
    <Tabs defaultValue="income" className="w-full">
      <TabsList className="grid w-full grid-cols-4">
        <TabsTrigger value="income" className="flex items-center gap-2">
          <DollarSign className="h-4 w-4" />
          Income
        </TabsTrigger>
        <TabsTrigger value="assets" className="flex items-center gap-2">
          <TrendingUp className="h-4 w-4" />
          Assets
        </TabsTrigger>
        <TabsTrigger value="liabilities" className="flex items-center gap-2">
          <TrendingDown className="h-4 w-4" />
          Liabilities
        </TabsTrigger>
        <TabsTrigger value="credit-cards" className="flex items-center gap-2">
          <CreditCard className="h-4 w-4" />
          Credit Cards
        </TabsTrigger>
      </TabsList>

      <TabsContent value="income" className="mt-6">
        <IncomeForm />
      </TabsContent>

      <TabsContent value="assets" className="mt-6">
        <AssetForm />
      </TabsContent>

      <TabsContent value="liabilities" className="mt-6">
        <LiabilityForm />
      </TabsContent>

      <TabsContent value="credit-cards" className="mt-6">
        <CreditCardForm />
      </TabsContent>
    </Tabs>
  )
}
