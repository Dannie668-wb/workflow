import { useQuery, useQueryClient } from '@tanstack/react-query'

export const useWorkflowRunHistory = (_: any) =>
  useQuery({ queryKey: ['run-history'], queryFn: () => ({ data: [] as any[] }) })
export const useResetWorkflowVersionHistory = () => () => {}
export const useRestoreWorkflow = () => ({ mutate: () => {}, isPending: false })
export const useInvalidAllLastRun = () => {
  const qc = useQueryClient()
  return () => qc.invalidateQueries({ queryKey: ['last-run'] })
}
export const useLastRun = (_: any) =>
  useQuery({ queryKey: ['last-run'], queryFn: () => null })
export const useInvalidLastRun = () => {
  const qc = useQueryClient()
  return () => qc.invalidateQueries({ queryKey: ['last-run'] })
}
export const useTestEmailSender = () => ({ mutate: () => {}, isPending: false })
export const useInvalidateSysVarValues = () => () => {}
export const useInvalidateConversationVarValues = () => () => {}

export const fetchInspectVarValue = async (..._: any[]) => null
export const editInspectVarValue = async (..._: any[]) => {}
export const renameInspectVarName = async (..._: any[]) => {}
export const appendNodeInspectVars = async (..._: any[]) => {}
export const deleteInspectVar = async (..._: any[]) => {}
export const deleteNodeInspectorVars = async (..._: any[]) => {}
export const deleteAllInspectorVars = async (..._: any[]) => {}
export const resetToLastRunVar = async (..._: any[]) => {}
export const resetConversationVar = async (..._: any[]) => {}

export const useConversationVarValues = (_?: any) =>
  useQuery({ queryKey: ['conversation-var-values'], queryFn: () => [] as any[] })
export const useSysVarValues = (_?: any) =>
  useQuery({ queryKey: ['sys-var-values'], queryFn: () => [] as any[] })
