export const emitWithAuthGuard = (_event: string, _data: any, _socket: any) => {}

export class WebSocketClient {
  connect(_url: string, _token: string) { return null }
  disconnect() {}
  getSocket() { return null }
  on(_event: string, _cb: any) {}
  off(_event: string, _cb: any) {}
  emit(_event: string, _data: any) {}
}

export const webSocketClient = new WebSocketClient()
export default WebSocketClient
