import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ThemeProvider } from 'next-themes'
import WorkflowWithDefaultContext, { WorkflowWithInnerContext } from './app/components/workflow'
import { WorkflowContextProvider } from './app/components/workflow/context'
import { AppContext, userProfilePlaceholder, initialWorkspaceInfo, initialLangGeniusVersionInfo, useSelector } from './context/app-context'
import { EventEmitterContextProvider } from './context/event-emitter-provider'
import { ProviderContext, baseProviderContextValue } from './context/provider-context'
import { availableNodesMetaData } from './mock-data/nodes-meta'
import { mockNodes, mockEdges } from './mock-data/workflow'

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: false, staleTime: Infinity } },
})

const mockAppContextValue = {
  userProfile: { ...userProfilePlaceholder, id: 'demo-user', name: 'Demo User', email: 'demo@example.com' },
  currentWorkspace: { ...initialWorkspaceInfo, id: 'demo-workspace', name: 'Demo Workspace', role: 'owner' as const },
  isCurrentWorkspaceManager: true,
  isCurrentWorkspaceOwner: true,
  isCurrentWorkspaceEditor: true,
  isCurrentWorkspaceDatasetOperator: false,
  mutateUserProfile: () => {},
  mutateCurrentWorkspace: () => {},
  langGeniusVersionInfo: initialLangGeniusVersionInfo,
  useSelector,
  isLoadingCurrentWorkspace: false,
  isValidatingCurrentWorkspace: false,
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider attribute="data-theme" defaultTheme="light" disableTransitionOnChange>
        <AppContext.Provider value={mockAppContextValue}>
          <ProviderContext.Provider value={baseProviderContextValue}>
            <EventEmitterContextProvider>
              <div className="h-screen w-screen overflow-hidden">
                <WorkflowContextProvider>
                  <WorkflowWithDefaultContext nodes={mockNodes} edges={mockEdges}>
                    <WorkflowWithInnerContext
                      nodes={mockNodes}
                      edges={mockEdges}
                      hooksStore={{
                        doSyncWorkflowDraft: async () => {},
                        syncWorkflowDraftWhenPageClose: () => {},
                        handleRefreshWorkflowDraft: () => {},
                        availableNodesMetaData,
                        configsMap: {
                          flowId: 'demo-flow-id',
                          flowType: 'chatFlow' as any,
                          fileSettings: {} as any,
                        },
                      }}
                    />
                  </WorkflowWithDefaultContext>
                </WorkflowContextProvider>
              </div>
            </EventEmitterContextProvider>
          </ProviderContext.Provider>
        </AppContext.Provider>
      </ThemeProvider>
    </QueryClientProvider>
  )
}
