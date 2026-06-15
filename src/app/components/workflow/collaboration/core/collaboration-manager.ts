const noop = () => {}
const noopUnsubscribe = (_cb: any) => () => {}
const noopAsync = async (..._args: any[]) => {}

class StubCollaborationManager {
  // connection
  connect(_appId: any, _store: any) { return Promise.resolve('stub-id') }
  disconnect(_id?: any) {}
  isConnected() { return false }

  // subscriptions
  onStateChange(_cb: any) { return noop }
  onCursorUpdate(_cb: any) { return noop }
  onOnlineUsersUpdate(_cb: any) { return noop }
  onNodePanelPresenceUpdate(_cb: any) { return noop }
  onLeaderChange(_cb: any) { return noop }
  onGraphImport(_cb: any) { return noop }
  onHistoryAction(_cb: any) { return noop }
  onRestoreIntent(_cb: any) { return noop }
  onCommentsUpdate(_cb: any) { return noop }
  on(_event: string, _cb: any) { return noop }
  off(_event: string, _cb: any) {}

  // graph mutations (called by use-collaborative-workflow.ts)
  setNodes(_oldNodes: any, _newNodes: any, _source?: string) {}
  setEdges(_oldEdges: any, _newEdges: any) {}

  // cursor / presence
  moveCursor(_pos: any) {}
  emitCursorMove(_pos: any) {}
  openNodePanel(_: any) {}
  closeNodePanel(_: any) {}
  emitNodePanelPresence(_id: any, _open: boolean, _presence: any) {}

  // graph change events
  emitGraphChange(_: any) {}
  emitNodeAdd(_: any) {}
  emitNodeDelete(_: any) {}
  emitEdgeAdd(_: any) {}
  emitEdgeDelete(_: any) {}

  // history / restore
  emitHistoryAction(_action: string) {}
  emitRestoreIntent(_data: any) {}
  emitRestoreComplete(_data: any) {}
  emitWorkflowUpdate(_appId: string) {}

  // comments
  emitCommentsUpdate(_appId: string) {}

  // misc
  downloadGraphImportLog() {}
  initialize(_: any) {}
  destroy() {}
}

export const collaborationManager = new StubCollaborationManager()
export default StubCollaborationManager
