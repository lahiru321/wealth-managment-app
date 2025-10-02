import { Navigation } from "@/components/navigation"
import { AddDataTabs } from "@/components/add-data-tabs"
import { Footer } from "@/components/footer"
import { ErrorBoundary } from "@/components/error-boundary"

export default function AddDataPage() {
  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-background">
        <Navigation />
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground text-balance">Add Financial Data</h1>
            <p className="text-muted-foreground mt-2 text-pretty">
              Track your income, assets, liabilities, and credit cards to get personalized recommendations.
            </p>
          </div>

          <AddDataTabs />
        </main>
        <Footer />
      </div>
    </ErrorBoundary>
  )
}
