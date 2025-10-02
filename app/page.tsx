import { Navigation } from "@/components/navigation"
import { DashboardOverview } from "@/components/dashboard-overview"
import { FinancialCharts } from "@/components/financial-charts"
import { SummaryCards } from "@/components/summary-cards"
import { WelcomeBanner } from "@/components/welcome-banner"
import { Footer } from "@/components/footer"
import { ErrorBoundary } from "@/components/error-boundary"

export default function DashboardPage() {
  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-background">
        <Navigation />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground text-balance">Financial Dashboard</h1>
            <p className="text-muted-foreground mt-2 text-pretty">
              Get a comprehensive view of your financial health and track your progress.
            </p>
          </div>

          <WelcomeBanner />

          <div className="space-y-8">
            <SummaryCards />
            <FinancialCharts />
            <DashboardOverview />
          </div>
        </main>
        <Footer />
      </div>
    </ErrorBoundary>
  )
}
