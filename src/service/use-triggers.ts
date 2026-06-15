import { useQuery, useQueryClient } from '@tanstack/react-query'

export const useAllTriggerPlugins = (enabled = true) =>
  useQuery({ queryKey: ['trigger-plugins'], queryFn: () => [] as any[], enabled })
export const useInvalidateAllTriggerPlugins = () => {
  const qc = useQueryClient()
  return () => qc.invalidateQueries({ queryKey: ['trigger-plugins'] })
}

export const useTriggerPluginDynamicOptions = (_?: any) =>
  useQuery({ queryKey: ['trigger-dynamic-options'], queryFn: () => ({}) })
