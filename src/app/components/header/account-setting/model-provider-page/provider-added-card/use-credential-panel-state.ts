export type CredentialPanelState = {
  isOpen: boolean
  credentialId?: string
}
export const useCredentialPanelState = () => ({
  state: { isOpen: false } as CredentialPanelState,
  open: (_id?: string) => {},
  close: () => {},
})
