import type { AvailableNodesMetaData } from '@/app/components/workflow/hooks-store'
import type { NodeDefault } from '@/app/components/workflow/types'
import { BLOCKS } from '@/app/components/workflow/block-selector/constants'
import agentDefault from '@/app/components/workflow/nodes/agent/default'
import answerDefault from '@/app/components/workflow/nodes/answer/default'
import assignerDefault from '@/app/components/workflow/nodes/assigner/default'
import codeDefault from '@/app/components/workflow/nodes/code/default'
import docExtractorDefault from '@/app/components/workflow/nodes/document-extractor/default'
import endDefault from '@/app/components/workflow/nodes/end/default'
import httpDefault from '@/app/components/workflow/nodes/http/default'
import ifElseDefault from '@/app/components/workflow/nodes/if-else/default'
import iterationDefault from '@/app/components/workflow/nodes/iteration/default'
import knowledgeRetrievalDefault from '@/app/components/workflow/nodes/knowledge-retrieval/default'
import listOperatorDefault from '@/app/components/workflow/nodes/list-operator/default'
import llmDefault from '@/app/components/workflow/nodes/llm/default'
import loopDefault from '@/app/components/workflow/nodes/loop/default'
import loopEndDefault from '@/app/components/workflow/nodes/loop-end/default'
import parameterExtractorDefault from '@/app/components/workflow/nodes/parameter-extractor/default'
import questionClassifierDefault from '@/app/components/workflow/nodes/question-classifier/default'
import startDefault from '@/app/components/workflow/nodes/start/default'
import templateTransformDefault from '@/app/components/workflow/nodes/template-transform/default'
import variableAssignerDefault from '@/app/components/workflow/nodes/variable-assigner/default'
import { BlockEnum } from '@/app/components/workflow/types'

// Title lookup from the BLOCKS constant (English fallback titles)
const blockTitleMap: Partial<Record<BlockEnum, string>> = Object.fromEntries(
  BLOCKS.map(b => [b.type, b.title]),
)

const rawDefaults: NodeDefault[] = [
  startDefault,
  llmDefault,
  knowledgeRetrievalDefault,
  endDefault,
  answerDefault,
  questionClassifierDefault,
  ifElseDefault,
  loopEndDefault,
  iterationDefault,
  loopDefault,
  codeDefault,
  templateTransformDefault,
  variableAssignerDefault,
  docExtractorDefault,
  assignerDefault,
  parameterExtractorDefault,
  httpDefault,
  listOperatorDefault,
  agentDefault,
]

const allNodeDefaults: NodeDefault[] = rawDefaults.map(node => ({
  ...node,
  metaData: {
    ...node.metaData,
    // Prefer BLOCKS title (English); real title comes from i18n at runtime via useBlocks()
    title: blockTitleMap[node.metaData.type] ?? node.metaData.title,
  },
  defaultValue: {
    // data.type must be set so CustomNode can look up the right component
    type: node.metaData.type,
    title: blockTitleMap[node.metaData.type] ?? node.metaData.title,
    desc: '',
    ...node.defaultValue,
  },
}))

const nodesMap = Object.fromEntries(
  allNodeDefaults.map(node => [node.metaData.type, node]),
) as Record<BlockEnum, NodeDefault>

export const availableNodesMetaData: AvailableNodesMetaData = {
  nodes: allNodeDefaults,
  nodesMap,
}
