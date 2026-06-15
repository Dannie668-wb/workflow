export class CustomTextNode {
  static getType() { return 'custom-text' }
  static clone(node: any) { return node }
  static importJSON(serializedNode: any) { return new CustomTextNode(serializedNode.text) }
  constructor(private text: string = '') {}
  createDOM() { return document.createElement('span') }
  updateDOM() { return false }
  exportJSON() { return { type: 'custom-text', text: this.text, version: 1 } }
}
export default {}
