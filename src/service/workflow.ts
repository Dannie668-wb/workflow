import type { FlowType } from '@/types/common'
import type { VarInInspect } from '@/types/workflow'

export type WorkflowDraftFeaturesPayload = any

export const fetchWorkflowDraft = async (_url: string): Promise<any> => {
  const { mockWorkflowDraft } = await import('@/mock-data/workflow')
  return mockWorkflowDraft
}

export const syncWorkflowDraft = async (_: any) => ({
  result: 'success', updated_at: Date.now(), hash: 'mock-hash',
})

export const fetchNodesDefaultConfigs = async (_url: string): Promise<any> => ({})
export const singleNodeRun = async (..._: any[]) => ({})
export const fetchPublishedWorkflow = async (_url: string) => null
export const stopWorkflowRun = async (_url: string) => ({ result: 'success' })
export const fetchNodeDefault = async (..._: any[]) => ({})
export const fetchCurrentValueOfConversationVariable = async (..._: any[]) => ({ value: null })
export const fetchAllInspectVars = async (_flowType: FlowType, _flowId: string): Promise<VarInInspect[]> => []
export const fetchNodeInspectVars = async (..._: any[]): Promise<VarInInspect[]> => []
export const getIterationSingleNodeRunUrl = (..._: any[]) => ''
export const getLoopSingleNodeRunUrl = (..._: any[]) => ''
export const getWorkflowRunUrl = (..._: any[]) => ''
export const updateFeatures = async (_: any) => ({})
export const submitHumanInputForm = async (_: any) => ({})
export const fetchHumanInputNodeStepRunForm = async (..._: any[]) => ({ inputs: [] })
export const submitHumanInputNodeStepRunForm = async (_: any) => ({})
export const fetchPipelineNodeDefault = async (..._: any[]) => ({})
export const updateConversationVariables = async (_: any) => ({})
