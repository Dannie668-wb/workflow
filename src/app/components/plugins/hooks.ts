import { useQuery } from '@tanstack/react-query'

export const useTags = (_?: any) =>
  useQuery({ queryKey: ['plugin-tags'], queryFn: () => [] as any[] })
export const useInstalledPluginList = (_?: any) =>
  useQuery({ queryKey: ['installed-plugins'], queryFn: () => ({ plugins: [] as any[] }) })
