import { create } from 'zustand'
import type { DashboardOverview, RevenueDatum } from '@/types'

type DashboardState = {
  overview: DashboardOverview
  chartData: RevenueDatum[]
  microfrontends: string[]
}

const chartData: RevenueDatum[] = [
  { month: 'Jan', revenue: 120 },
  { month: 'Feb', revenue: 156 },
  { month: 'Mar', revenue: 174 },
  { month: 'Apr', revenue: 210 },
  { month: 'May', revenue: 242 },
  { month: 'Jun', revenue: 296 },
]

export const useDashboardStore = create<DashboardState>(() => ({
  overview: {
    services: 6,
    sharedComponents: 18,
    projectedRevenue: 296000,
    uptimeTarget: 99.95,
    stateAdoptionRate: 0.84,
  },
  chartData,
  microfrontends: ['host shell', 'analytics remote', 'billing remote', 'design system'],
}))
