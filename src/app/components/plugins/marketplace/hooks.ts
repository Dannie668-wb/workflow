import { useQuery } from '@tanstack/react-query'

export const useMarketplacePlugins = (_: any) =>
  useQuery({ queryKey: ['marketplace-plugins'], queryFn: () => ({ plugins: [] as any[], total: 0 }) })
