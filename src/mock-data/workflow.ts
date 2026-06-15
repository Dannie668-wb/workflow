import { BlockEnum } from '@/app/components/workflow/types'

export const mockNodes: any[] = [
  {
    id: 'start-node',
    type: 'custom',
    position: { x: 80, y: 200 },
    data: {
      type: BlockEnum.Start,
      title: 'Start',
      variables: [
        { variable: 'user_input', label: 'User Input', type: 'textInput', required: true, options: [] },
      ],
      selected: false,
      _isSingleRun: false,
    },
  },
  {
    id: 'llm-node',
    type: 'custom',
    position: { x: 420, y: 200 },
    data: {
      type: BlockEnum.LLM,
      title: 'LLM',
      model: {
        provider: 'openai',
        name: 'gpt-4o',
        mode: 'chat',
        completion_params: { temperature: 0.7 },
      },
      prompt_template: [{ role: 'system', text: 'You are a helpful assistant. User says: {{#start-node.user_input#}}' }],
      context: { enabled: false, variable_selector: [] },
      vision: { enabled: false },
      selected: false,
      _isSingleRun: false,
    },
  },
  {
    id: 'end-node',
    type: 'custom',
    position: { x: 760, y: 200 },
    data: {
      type: BlockEnum.End,
      title: 'End',
      outputs: [{ variable: 'result', value_selector: ['llm-node', 'text'] }],
      selected: false,
      _isSingleRun: false,
    },
  },
]

export const mockEdges: any[] = [
  {
    id: 'edge-start-llm',
    type: 'custom',
    source: 'start-node',
    target: 'llm-node',
    sourceHandle: 'source',
    targetHandle: 'target',
    data: {
      _hovering: false,
      _connectedNodeIsHovering: false,
      sourceType: BlockEnum.Start,
      targetType: BlockEnum.LLM,
    },
  },
  {
    id: 'edge-llm-end',
    type: 'custom',
    source: 'llm-node',
    target: 'end-node',
    sourceHandle: 'source',
    targetHandle: 'target',
    data: {
      _hovering: false,
      _connectedNodeIsHovering: false,
      sourceType: BlockEnum.LLM,
      targetType: BlockEnum.End,
    },
  },
]

export const mockWorkflowDraft = {
  id: 'demo-draft',
  graph: {
    nodes: mockNodes,
    edges: mockEdges,
    viewport: { x: 0, y: 0, zoom: 1 },
  },
  features: {},
  environment_variables: [],
  conversation_variables: [],
  hash: 'mock-hash',
  updated_at: Date.now(),
}
