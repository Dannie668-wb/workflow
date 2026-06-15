import { useQuery } from '@tanstack/react-query'

export const useDataSourceList = (_: any) =>
  useQuery({ queryKey: ['datasource-list'], queryFn: () => [] as any[] })
