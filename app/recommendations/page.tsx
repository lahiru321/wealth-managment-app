import { Navigation } from "@/components/navigation"
import { RecommendationsManager } from "@/components/recommendations-manager"
import { Footer } from "@/components/footer"
import { ErrorBoundary } from "@/components/error-boundary"

export default function RecommendationsPage() {
  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-background">
        <Navigation />
        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground text-balance">AI Recommendations</h1>
            <p className="text-muted-foreground mt-2 text-pretty">
              Get personalized financial advice to optimize your wealth management strategy.
            </p>
          </div>

          <RecommendationsManager />
        </main>
        <Footer />
      </div>
    </ErrorBoundary>
  )
}
