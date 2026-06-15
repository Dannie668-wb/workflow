import { useQuery, useMutation } from '@tanstack/react-query'

const noop = () => useQuery({ queryKey: ['noop'], queryFn: () => null })

export const useInstalledPluginList = (_?: any) =>
  useQuery({ queryKey: ['installed-plugin-list'], queryFn: () => ({ plugins: [] as any[] }) })
export const usePluginManifest = (_?: any) =>
  useQuery({ queryKey: ['plugin-manifest'], queryFn: () => null })
export const useFeaturedTriggersRecommendations = (_?: any) =>
  useQuery({ queryKey: ['featured-triggers'], queryFn: () => [] as any[] })
export const useFeaturedToolsRecommendations = (_?: any) =>
  useQuery({ queryKey: ['featured-tools'], queryFn: () => [] as any[] })
export const useInstalledPluginDetail = noop
export const usePluginTaskList = noop
export const useInstallPlugin = (_?: any) =>
  useMutation({ mutationFn: async (_: any) => ({}) })
export const useUninstallPlugin = (_?: any) =>
  useMutation({ mutationFn: async (_: any) => {} })
export const useUpdatePlugin = (_?: any) =>
  useMutation({ mutationFn: async (_: any) => ({}) })
export const useCheckInstalled = (_?: any) =>
  useQuery({ queryKey: ['check-installed'], queryFn: () => ({ installed: false }) })
export const useFetchPluginsInMarketPlaceByIds = (_?: any) =>
  useQuery({ queryKey: ['marketplace-plugins-by-ids'], queryFn: () => [] as any[] })
export const useMutationCheckDependencies = (_?: any) =>
  useMutation({ mutationFn: async (_: any) => ({}) })
export const useFetchDynamicOptions = (_?: any) =>
  useQuery({ queryKey: ['dynamic-options'], queryFn: () => [] as any[] })
export const useUpdatePackageFromMarketPlace = (_?: any) =>
  useMutation({ mutationFn: async (_: any) => ({}) })
export const useInstallPackageFromMarketPlace = (_?: any) =>
  useMutation({ mutationFn: async (_: any) => ({}) })
