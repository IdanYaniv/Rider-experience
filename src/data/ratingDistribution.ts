import type { RatingPeriod } from './types'

// ── By Day (up to 13-day view) ────────────────────────────────────────────────
// 13 entries cover a custom range of up to 13 days (≤13 days → daily grouping).
// Slice(-N) in getRatingDistribution / RatingDistributionWidget picks the right tail.
export const ratingByDay: RatingPeriod[] = [
  { label: 'Wed', date: '2026-03-04', total: 1960, star5: 1762, star4: 88,  star3: 41, star2: 20, star1: 49 },
  { label: 'Thu', date: '2026-03-05', total: 2100, star5: 1893, star4: 94,  star3: 47, star2: 22, star1: 44 },
  { label: 'Fri', date: '2026-03-06', total: 2044, star5: 1839, star4: 91,  star3: 46, star2: 18, star1: 50 },
  { label: 'Sat', date: '2026-03-07', total: 1087, star5:  978, star4: 49,  star3: 22, star2:  9, star1: 29 },
  { label: 'Sun', date: '2026-03-08', total:  692, star5:  624, star4: 31,  star3: 14, star2:  6, star1: 17 },
  { label: 'Mon', date: '2026-03-09', total: 1501, star5: 1358, star4: 65,  star3: 35, star2: 12, star1: 31 },
  { label: 'Tue', date: '2026-03-10', total: 2081, star5: 1915, star4: 79,  star3: 42, star2: 19, star1: 26 },
  { label: 'Wed', date: '2026-03-11', total: 2075, star5: 1870, star4: 93,  star3: 44, star2: 21, star1: 47 },
  { label: 'Thu', date: '2026-03-12', total: 1957, star5: 1752, star4: 98,  star3: 47, star2: 25, star1: 35 },
  { label: 'Fri', date: '2026-03-13', total: 2010, star5: 1811, star4: 84,  star3: 50, star2: 16, star1: 49 },
  { label: 'Sat', date: '2026-03-14', total: 1129, star5: 1016, star4: 55,  star3: 21, star2:  8, star1: 29 },
  { label: 'Sun', date: '2026-03-15', total:  711, star5:  655, star4: 25,  star3: 13, star2:  4, star1: 14 },
  { label: 'Mon', date: '2026-03-16', total: 1587, star5: 1432, star4: 68,  star3: 36, star2: 14, star1: 37 },
]

// ── By Week (30-day view) ─────────────────────────────────────────────────────
export const ratingByWeek: RatingPeriod[] = [
  { label: 'Feb 16',  date: '2026-02-16', total: 10820, star5: 9720, star4: 475, star3: 260, star2: 105, star1: 260 },
  { label: 'Feb 23',  date: '2026-02-23', total: 11450, star5: 10280, star4: 508, star3: 275, star2: 124, star1: 263 },
  { label: 'Mar 2',   date: '2026-03-02', total: 10990, star5: 9840, star4: 498, star3: 251, star2:  99, star1: 302 },
  { label: 'Mar 9',   date: '2026-03-09', total: 11463, star5: 10377, star4: 499, star3: 252, star2: 105, star1: 230 },
]

// ── By Month (6-month view) ───────────────────────────────────────────────────
export const ratingByMonth: RatingPeriod[] = [
  { label: 'Sep',  date: '2025-09-01', total: 45200, star5: 40500, star4: 2000, star3: 1050, star2: 420, star1: 1230 },
  { label: 'Oct',  date: '2025-10-01', total: 47100, star5: 42300, star4: 2150, star3: 1100, star2: 440, star1: 1110 },
  { label: 'Nov',  date: '2025-11-01', total: 44600, star5: 39900, star4: 2020, star3: 1070, star2: 435, star1: 1175 },
  { label: 'Dec',  date: '2025-12-01', total: 43800, star5: 39200, star4: 1980, star3: 1030, star2: 420, star1: 1170 },
  { label: 'Jan',  date: '2026-01-01', total: 46800, star5: 41900, star4: 2100, star3: 1100, star2: 450, star1: 1250 },
  { label: 'Feb',  date: '2026-02-01', total: 43200, star5: 38700, star4: 1950, star3: 1020, star2: 430, star1: 1100 },
  { label: 'Mar',  date: '2026-03-01', total: 44723, star5: 40213, star4: 2080, star3: 1063, star2: 433, star1:  934 },
]
