import { useQuery } from '@tanstack/react-query'

export const useSnippetPublishedWorkflow = (_?: any) =>
  useQuery({ queryKey: ['snippet-published-workflow'], queryFn: () => null })
export const useSnippetWorkflows = (_?: any) =>
  useQuery({ queryKey: ['snippet-workflows'], queryFn: () => [] as any[] })
