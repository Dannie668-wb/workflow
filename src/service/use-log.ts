import { useQuery } from '@tanstack/react-query'

export const useWorkflowPausedDetails = (_?: any) =>
  useQuery({ queryKey: ['workflow-paused-details'], queryFn: () => null })
export const useWorkflowRunList = (_?: any) =>
  useQuery({ queryKey: ['workflow-run-list'], queryFn: () => ({ data: [], total: 0 }) })
export const useWorkflowRunDetail = (_?: any) =>
  useQuery({ queryKey: ['workflow-run-detail'], queryFn: () => null })
export const useNodeRunList = (_?: any) =>
  useQuery({ queryKey: ['node-run-list'], queryFn: () => ({ data: [], total: 0 }) })
