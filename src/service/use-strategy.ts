import { useQuery } from '@tanstack/react-query'

export const useStrategyList = (_?: any) =>
  useQuery({ queryKey: ['strategy-list'], queryFn: () => [] as any[] })
export const useStrategy = (_?: any) =>
  useQuery({ queryKey: ['strategy'], queryFn: () => null })
export const useStrategyProviders = (_?: any) =>
  useQuery({ queryKey: ['strategy-providers'], queryFn: () => [] as any[] })
export const useStrategyProviderDetail = (_?: any) =>
  useQuery({ queryKey: ['strategy-provider-detail'], queryFn: () => null })
