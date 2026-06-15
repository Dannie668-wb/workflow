import { create } from 'zustand'

export const useSnippetStore = create(() => ({
  snippets: [] as any[],
  setSnippets: (_: any[]) => {},
}))

export const useSnippetDetailStore = create(() => ({
  snippetDetail: null as any,
  setSnippetDetail: (_: any) => {},
}))
