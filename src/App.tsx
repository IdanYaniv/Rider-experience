import { DateProvider } from '@/context/DateContext'
import { SearchProvider } from '@/context/SearchContext'
import { LeftNav, NAV_WIDTH } from '@/components/layout/LeftNav'
import { PageHeader } from '@/components/layout/PageHeader'
import { FilterBar } from '@/components/layout/FilterBar'
import { InsightSummaryWidget } from '@/components/widgets/InsightSummary'
import { RatingDistributionWidget } from '@/components/widgets/RatingDistribution'
import { RiderReviewsWidget } from '@/components/widgets/RiderReviews'
import { FeedbackDonutWidget } from '@/components/widgets/FeedbackDonut'
import { TopDriversWidget } from '@/components/widgets/TopDrivers'
import { positiveFeedback, improvementFeedback } from '@/data'

export default function App() {
  return (
    <DateProvider defaultPreset="7d">
      <SearchProvider>
        <DashboardContent />
      </SearchProvider>
    </DateProvider>
  )
}

function DashboardContent() {

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--color-surface-raised)' }}>
      <LeftNav />

      {/* Main content — offset by 56px sidebar + 56px fixed top bar */}
      <div className="flex flex-col flex-1" style={{ marginLeft: NAV_WIDTH, paddingTop: 56 }}>
        <PageHeader />
        <FilterBar />

        <main style={{ padding: '16px 24px 48px' }}>
          {/* AI Summary inline banner */}
          <InsightSummaryWidget />

          {/*
            Dashboard grid — 3 columns on lg+, 2 on md, 1 on sm
            Row height: 480px fixed
            Gap: 16px
            Row 1: Rating Distribution (col-span-2) | Rider Reviews (col 3)
            Row 2: Improvement Feedback | Positive Feedback | Driver Kudos
          */}
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
            style={{ gap: 16, marginTop: 16, gridAutoRows: 480 }}
          >
            <RatingDistributionWidget />
            <RiderReviewsWidget />
            <FeedbackDonutWidget
              title="Improvement feedback"
              subtitle="Based on 1–3 star ratings"
              icon="improvement"
              categories={improvementFeedback}
            />
            <FeedbackDonutWidget
              title="Positive feedback"
              subtitle="Insights from 4 and 5 star ratings"
              icon="positive"
              categories={positiveFeedback}
            />
            <TopDriversWidget />
          </div>
        </main>
      </div>
    </div>
  )
}
