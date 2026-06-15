export class CRDTProvider {
  constructor(_socket: any, _doc: any, _onUnauthorized?: any) {}
  applyUpdates(_updates: any) {}
  getUpdates() { return new Uint8Array() }
  destroy() {}
}
