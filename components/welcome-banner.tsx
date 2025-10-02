"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { X, Sparkles, TrendingUp, Shield } from "lucide-react"
import Link from "next/link"

export function WelcomeBanner() {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  return (
    <Card className="mb-8 bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="h-5 w-5 text-primary" />
              <h3 className="text-lg font-semibold text-foreground">Welcome to WealthTracker!</h3>
            </div>
            <p className="text-muted-foreground mb-4 text-pretty">
              Get started by adding your financial data to receive personalized AI-powered recommendations for
              optimizing your wealth.
            </p>
            <div className="flex flex-wrap gap-4 mb-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <TrendingUp className="h-4 w-4 text-accent" />
                Track income & assets
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Shield className="h-4 w-4 text-primary" />
                Secure & private
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Sparkles className="h-4 w-4 text-accent" />
                AI recommendations
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/add">
                <Button size="sm">Add Your Data</Button>
              </Link>
              <Link href="/recommendations">
                <Button variant="outline" size="sm">
                  View Recommendations
                </Button>
              </Link>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={() => setIsVisible(false)} className="ml-4 h-8 w-8 p-0">
            <X className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
