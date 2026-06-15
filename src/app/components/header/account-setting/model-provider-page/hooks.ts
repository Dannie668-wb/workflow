import { useQuery } from '@tanstack/react-query'
import { ModelTypeEnum } from './declarations'

export const useTextGenerationCurrentProviderAndModelAndModelList = (_?: any) => ({
  currentModel: null,
  currentProvider: null,
  modelList: [] as any[],
})

export const useModelList = (modelType: ModelTypeEnum, _?: any) =>
  useQuery({ queryKey: ['model-list', modelType], queryFn: () => [] as any[] })

export const useCurrentProviderAndModel = (_?: any) => ({
  currentModel: null,
  currentProvider: null,
})

export const useLanguage = () => 'en-US'

export const useModelListAndDefaultModelAndCurrentProviderAndModel = (_?: any) => ({
  modelList: [] as any[],
  defaultModel: null,
  currentModel: null,
  currentProvider: null,
})

export const useDefaultModel = (_modelType?: any) => ({
  data: null,
  isLoading: false,
})

export const useModelListAndDefaultModel = (_modelType?: any) => ({
  modelList: [] as any[],
  defaultModel: null,
  isLoading: false,
})
