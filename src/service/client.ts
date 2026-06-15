import { queryOptions } from '@tanstack/react-query'

export const consoleClient = {
  get: async (_url: string, _params?: any) => ({}),
  post: async (_url: string, _params?: any) => ({}),
  put: async (_url: string, _params?: any) => ({}),
  delete: async (_url: string, _params?: any) => ({}),
}

// Helper that generates a stub query-util leaf node (mirrors @orpc/tanstack-query shape)
function makeLeaf(keyBase: readonly string[], defaultData: any = null) {
  return {
    queryKey: (opts?: any) => [...keyBase, opts] as const,
    key: (opts?: any) => [...keyBase, opts] as const,
    queryOptions: (opts?: any) => queryOptions({
      queryKey: [...keyBase, opts],
      queryFn: async () => defaultData,
      ...opts,
    }),
    mutationOptions: (opts?: any) => ({ mutationFn: async (_: any) => defaultData, ...opts }),
  }
}

export const consoleQuery = {
  appDslVersion: {
    get: makeLeaf(['console', 'appDslVersion', 'get'], { app_dsl_version: '0.6.0' }),
  },
  tags: {
    list: makeLeaf(['console', 'tags', 'list'], []),
    create: makeLeaf(['console', 'tags', 'create']),
    update: makeLeaf(['console', 'tags', 'update']),
    delete: makeLeaf(['console', 'tags', 'delete']),
  },
  modelProviders: {
    models: makeLeaf(['console', 'modelProviders', 'models'], []),
  },
  snippets: {
    publishedWorkflow: makeLeaf(['console', 'snippets', 'publishedWorkflow'], null),
  },
  systemFeatures: {
    get: {
      queryKey: () => ['console', 'systemFeatures', 'get'] as const,
    },
  },
  apiBasedExtension: {
    get: {
      queryKey: () => ['console', 'apiBasedExtension', 'get'] as const,
    },
  },
}

export const marketplaceQuery = {
  get: (_url: string, _params?: any) => queryOptions({
    queryKey: ['marketplace', _url, _params],
    queryFn: () => ({}),
  }),
}
