import { useQuery, useMutation, useInfiniteQuery } from '@tanstack/react-query'

export const useSnippets = (_?: any) =>
  useQuery({ queryKey: ['snippets'], queryFn: () => [] as any[] })
export const useSnippetDetail = (_?: any) =>
  useQuery({ queryKey: ['snippet-detail'], queryFn: () => null })
export const useIncrementSnippetUseCountMutation = (_?: any) =>
  useMutation({ mutationFn: async (_: any) => {} })
export const useCreateSnippetMutation = (_?: any) =>
  useMutation({ mutationFn: async (_: any) => ({}) })
export const useUpdateSnippetMutation = (_?: any) =>
  useMutation({ mutationFn: async (_: any) => ({}) })
export const useDeleteSnippetMutation = (_?: any) =>
  useMutation({ mutationFn: async (_: any) => {} })
export const useInfiniteSnippetList = (_?: any) =>
  useInfiniteQuery({ queryKey: ['infinite-snippets'], queryFn: () => ({ pages: [], pageParams: [] } as any), initialPageParam: 1, getNextPageParam: () => undefined })
