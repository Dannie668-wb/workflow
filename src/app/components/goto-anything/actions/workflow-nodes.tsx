import type { ActionItem } from './types'

export const workflowNodesAction: ActionItem = {
  key: '@node',
  shortcut: '@node',
  title: 'Search Workflow Nodes',
  description: 'Find and jump to nodes in the current workflow by name or type',
  searchFn: undefined,
  search: async (_ctx, searchTerm = '', _locale) => {
    try {
      if (workflowNodesAction.searchFn)
        return workflowNodesAction.searchFn(searchTerm)
      return []
    }
    catch (error) {
      return []
    }
  },
}
