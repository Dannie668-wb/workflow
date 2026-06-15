import { useQuery, useQueryClient } from '@tanstack/react-query'

const emptyList = { data: [] as any[] }

export const useAllBuiltInTools = (enabled = true) =>
  useQuery({ queryKey: ['tools', 'builtin'], queryFn: () => [], enabled })
export const useAllCustomTools = (enabled = true) =>
  useQuery({ queryKey: ['tools', 'custom'], queryFn: () => [], enabled })
export const useAllWorkflowTools = (enabled = true) =>
  useQuery({ queryKey: ['tools', 'workflow'], queryFn: () => [], enabled })
export const useAllMCPTools = (enabled = true) =>
  useQuery({ queryKey: ['tools', 'mcp'], queryFn: () => [], enabled })
export const useAllToolProviders = (enabled = true) =>
  useQuery({ queryKey: ['tools', 'providers'], queryFn: () => [], enabled })

export const useInvalidateAllBuiltInTools = () => {
  const qc = useQueryClient()
  return () => qc.invalidateQueries({ queryKey: ['tools', 'builtin'] })
}
export const useInvalidateAllCustomTools = () => {
  const qc = useQueryClient()
  return () => qc.invalidateQueries({ queryKey: ['tools', 'custom'] })
}
export const useInvalidateAllWorkflowTools = () => {
  const qc = useQueryClient()
  return () => qc.invalidateQueries({ queryKey: ['tools', 'workflow'] })
}
export const useInvalidateAllMCPTools = () => {
  const qc = useQueryClient()
  return () => qc.invalidateQueries({ queryKey: ['tools', 'mcp'] })
}
export const useInvalidateAllToolProviders = () => {
  const qc = useQueryClient()
  return () => qc.invalidateQueries({ queryKey: ['tools', 'providers'] })
}

export const useRAGRecommendedPlugins = (_?: any) =>
  useQuery({ queryKey: ['rag-recommended-plugins'], queryFn: () => [] as any[] })

export const useInvalidToolsByType = () => {
  const qc = useQueryClient()
  return (_type: string) => qc.invalidateQueries({ queryKey: ['tools', _type] })
}
