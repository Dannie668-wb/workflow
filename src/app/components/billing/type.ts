export type Plan = 'sandbox' | 'professional' | 'team' | 'enterprise' | 'education'

export type UsagePlanInfo = {
  size: number
  limit: number
}

export type UsageResetInfo = {
  timestamp: number
}
