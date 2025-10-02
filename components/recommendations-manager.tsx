"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { dataStore } from "@/lib/data-store"
import { useToast } from "@/hooks/use-toast"
import type { RecommendationFilter } from "@/lib/types"
import { Sparkles, Play, Check, Trash2, Filter } from "lucide-react"
import { cn } from "@/lib/utils"

export function RecommendationsManager() {
  const [recommendations, setRecommendations] = useState(dataStore.getRecommendations())
  const [filter, setFilter] = useState<RecommendationFilter>("all")
  const { toast } = useToast()

  const handleGenerateRecommendations = () => {
    dataStore.generateRecommendations()
    setRecommendations(dataStore.getRecommendations())
    toast({
      title: "Success",
      description: "New recommendations generated based on your financial data!",
    })
  }

  const handleStartRecommendation = (id: string) => {
    dataStore.updateRecommendationStatus(id, "in_progress")
    setRecommendations(dataStore.getRecommendations())
    toast({
      title: "Started",
      description: "Recommendation marked as in progress.",
    })
  }

  const handleCompleteRecommendation = (id: string) => {
    dataStore.updateRecommendationStatus(id, "completed")
    setRecommendations(dataStore.getRecommendations())
    toast({
      title: "Completed",
      description: "Recommendation marked as completed!",
    })
  }

  const handleDeleteRecommendation = (id: string) => {
    dataStore.deleteRecommendation(id)
    setRecommendations(dataStore.getRecommendations())
    toast({
      title: "Deleted",
      description: "Recommendation removed.",
    })
  }

  const filteredRecommendations = recommendations.filter((rec) => {
    if (filter === "all") return true
    return rec.status === filter
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "new":
        return "bg-accent/20 text-accent hover:bg-accent/30"
      case "in_progress":
        return "bg-primary/20 text-primary hover:bg-primary/30"
      case "completed":
        return "bg-muted text-muted-foreground hover:bg-muted/80"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "debt_reduction":
        return "💳"
      case "asset_growth":
        return "📈"
      case "investment":
        return "💰"
      default:
        return "💡"
    }
  }

  const filters: { key: RecommendationFilter; label: string; count: number }[] = [
    { key: "all", label: "All", count: recommendations.length },
    { key: "new", label: "New", count: recommendations.filter((r) => r.status === "new").length },
    {
      key: "in_progress",
      label: "In Progress",
      count: recommendations.filter((r) => r.status === "in_progress").length,
    },
    { key: "completed", label: "Completed", count: recommendations.filter((r) => r.status === "completed").length },
  ]

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            Generate New Recommendations
          </CardTitle>
          <CardDescription>Get AI-powered recommendations based on your current financial situation.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={handleGenerateRecommendations} className="w-full sm:w-auto">
            <Sparkles className="h-4 w-4 mr-2" />
            Get Recommendations
          </Button>
        </CardContent>
      </Card>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filter Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {filters.map((filterOption) => (
              <Button
                key={filterOption.key}
                variant={filter === filterOption.key ? "default" : "outline"}
                size="sm"
                onClick={() => setFilter(filterOption.key)}
                className="flex items-center gap-2"
              >
                {filterOption.label}
                <Badge variant="secondary" className="ml-1">
                  {filterOption.count}
                </Badge>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recommendations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredRecommendations.length === 0 ? (
          <Card className="md:col-span-2">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Sparkles className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">No recommendations found</h3>
              <p className="text-muted-foreground text-center mb-4">
                {filter === "all"
                  ? "Generate your first recommendations to get started with AI-powered financial advice."
                  : `No recommendations with status "${filter.replace("_", " ")}" found.`}
              </p>
              {filter === "all" && (
                <Button onClick={handleGenerateRecommendations}>
                  <Sparkles className="h-4 w-4 mr-2" />
                  Generate Recommendations
                </Button>
              )}
            </CardContent>
          </Card>
        ) : (
          filteredRecommendations.map((recommendation) => (
            <Card key={recommendation.id} className="relative">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{getCategoryIcon(recommendation.category)}</span>
                    <CardTitle className="text-lg">{recommendation.title}</CardTitle>
                  </div>
                  <Badge className={cn("capitalize", getStatusColor(recommendation.status))}>
                    {recommendation.status.replace("_", " ")}
                  </Badge>
                </div>
                <CardDescription>{recommendation.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="text-sm text-muted-foreground">
                    {recommendation.category.replace("_", " ").toUpperCase()} •{" "}
                    {new Intl.DateTimeFormat("en-US", {
                      month: "short",
                      day: "numeric",
                    }).format(recommendation.dateCreated)}
                  </div>
                  <div className="flex items-center gap-2">
                    {recommendation.status === "new" && (
                      <Button size="sm" onClick={() => handleStartRecommendation(recommendation.id)}>
                        <Play className="h-4 w-4 mr-1" />
                        Start
                      </Button>
                    )}
                    {recommendation.status === "in_progress" && (
                      <Button size="sm" onClick={() => handleCompleteRecommendation(recommendation.id)}>
                        <Check className="h-4 w-4 mr-1" />
                        Complete
                      </Button>
                    )}
                    <Button size="sm" variant="outline" onClick={() => handleDeleteRecommendation(recommendation.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Summary Stats */}
      {recommendations.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Recommendation Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-accent/10 rounded-lg">
                <div className="text-2xl font-bold text-accent">
                  {recommendations.filter((r) => r.status === "new").length}
                </div>
                <div className="text-sm text-muted-foreground">New Recommendations</div>
              </div>
              <div className="text-center p-4 bg-primary/10 rounded-lg">
                <div className="text-2xl font-bold text-primary">
                  {recommendations.filter((r) => r.status === "in_progress").length}
                </div>
                <div className="text-sm text-muted-foreground">In Progress</div>
              </div>
              <div className="text-center p-4 bg-muted/50 rounded-lg">
                <div className="text-2xl font-bold text-foreground">
                  {recommendations.filter((r) => r.status === "completed").length}
                </div>
                <div className="text-sm text-muted-foreground">Completed</div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
