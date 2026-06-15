'use client'
import { noop } from 'es-toolkit/function'
import { createContext, useContext, useContextSelector } from 'use-context-selector'

export type ModalState<T> = {
  payload: T
  onCancelCallback?: () => void
  onSaveCallback?: (newPayload?: T, formValues?: Record<string, unknown>) => void
  onRemoveCallback?: (newPayload?: T, formValues?: Record<string, unknown>) => void
  onEditCallback?: (newPayload: T) => void
  onValidateBeforeSaveCallback?: (newPayload: T) => boolean
  isEditMode?: boolean
  datasetBindings?: { id: string, name: string }[]
}

export type ModalContextState = {
  setShowAccountSettingModal: (...args: any[]) => void
  setShowModerationSettingModal: (...args: any[]) => void
  setShowExternalDataToolModal: (...args: any[]) => void
  setShowPricingModal: () => void
  setShowAnnotationFullModal: () => void
  setShowModelModal: (...args: any[]) => void
  setShowExternalKnowledgeAPIModal: (...args: any[]) => void
  setShowModelLoadBalancingModal: (...args: any[]) => void
  setShowOpeningModal: (...args: any[]) => void
  setShowUpdatePluginModal: (...args: any[]) => void
  setShowEducationExpireNoticeModal: (...args: any[]) => void
  setShowTriggerEventsLimitModal: (...args: any[]) => void
}

export const ModalContext = createContext<ModalContextState>({
  setShowAccountSettingModal: noop,
  setShowModerationSettingModal: noop,
  setShowExternalDataToolModal: noop,
  setShowPricingModal: noop,
  setShowAnnotationFullModal: noop,
  setShowModelModal: noop,
  setShowExternalKnowledgeAPIModal: noop,
  setShowModelLoadBalancingModal: noop,
  setShowOpeningModal: noop,
  setShowUpdatePluginModal: noop,
  setShowEducationExpireNoticeModal: noop,
  setShowTriggerEventsLimitModal: noop,
})

export const useModalContext = () => useContext(ModalContext)

export const useModalContextSelector = <T,>(selector: (state: ModalContextState) => T): T =>
  useContextSelector(ModalContext, selector)
