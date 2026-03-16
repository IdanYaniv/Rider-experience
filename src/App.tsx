import { useState } from 'react'
import { DateProvider, useDateContext } from '@/context/DateContext'
import { PageHeader } from '@/components/layout/PageHeader'
import { TabBar, type DashboardTab } from '@/components/layout/TabBar'
import { FilterBar } from '@/components/layout/FilterBar'
import { ComingSoon } from '@/components/layout/ComingSoon'
import { InsightSummaryWidget } from '@/components/widgets/InsightSummary'
import { RatingDistributionWidget } from '@/components/widgets/RatingDistribution'
import { RiderReviewsWidget } from '@/components/widgets/RiderReviews'
import { FeedbackDonutWidget } from '@/components/widgets/FeedbackDonut'
import { TopDriversWidget } from '@/components/widgets/TopDrivers'
import { positiveFeedback, improvementFeedback } from '@/data'
import { exportDashboard } from '@/lib/exportDashboard'

export default function App() {
  return (
    <DateProvider defaultPreset="30d">
      <DashboardContent />
    </DateProvider>
  )
}

function DashboardContent() {
  const [activeTab, setActiveTab] = useState<DashboardTab>('sentiment')
  const { dateRange, grouping, label } = useDateContext()

  function handleExport() {
    exportDashboard(dateRange.from, dateRange.to, grouping, label)
  }

  return (
    <div className="min-h-screen bg-surface-raised">
      <PageHeader />
      <TabBar activeTab={activeTab} onTabChange={setActiveTab} />

      {activeTab === 'sentiment' ? (
        <>
          <FilterBar onExport={handleExport} />
          <main className="px-2xl pb-2xl">
            <InsightSummaryWidget />
            <div className="grid grid-cols-3 gap-lg">
              <RatingDistributionWidget />
              <RiderReviewsWidget />
              <FeedbackDonutWidget
                title="Positive feedback"
                subtitle="Insights from 5★ ratings"
                categories={positiveFeedback}
              />
              <FeedbackDonutWidget
                title="Improvement feedback"
                subtitle="Insights from 1–3★ ratings"
                categories={improvementFeedback}
              />
              <TopDriversWidget />
            </div>
          </main>
        </>
      ) : (
        <ComingSoon label="Rider complaint cases" />
      )}
    </div>
  )
}
