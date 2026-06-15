import type { Plan } from './type'

export const defaultPlan = {
  type: 'sandbox' as Plan,
  usage: { size: 0, limit: 0 },
  total: { size: 0, limit: 0 },
  reset: { timestamp: 0 },
}
