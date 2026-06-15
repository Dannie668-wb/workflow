import { useQuery } from '@tanstack/react-query'

export const useInstalledPluginStatus = (_?: any) =>
  useQuery({ queryKey: ['installed-plugin-status'], queryFn: () => ({}) })
export const useInstallPluginInPipeline = () => ({ mutate: () => {}, isPending: false })
export const useDatasourceSingleRun = (_?: any) => ({ mutate: () => {}, isPending: false, data: null })
export const useInvalidDataSourceList = (_?: any) => () => {}
export const useCheckPipelineDependencies = (_?: any) =>
  useQuery({ queryKey: ['pipeline-dependencies'], queryFn: () => ({ all_installed: true, dependencies: [] }) })
