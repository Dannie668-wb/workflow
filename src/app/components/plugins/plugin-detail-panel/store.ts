import { create } from 'zustand'
export const usePluginStore = create(() => ({
  currentPluginId: null as string | null,
  setCurrentPluginId: (_id: string | null) => {},
}))
