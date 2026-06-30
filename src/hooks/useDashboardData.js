import { useMemo } from 'react'
import { getDashboardData } from '../data/mockData'

export function useDashboardData(rangeDays) {
  return useMemo(() => getDashboardData(rangeDays), [rangeDays])
}
