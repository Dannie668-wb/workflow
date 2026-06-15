import type { ReactNode } from 'react'

export type ActionItem = {
  key: string
  shortcut?: string
  title: string
  description?: string
  searchFn?: (term: string) => Promise<any[]>
  search?: (ctx: any, searchTerm?: string, locale?: string) => Promise<any[]>
  icon?: ReactNode
}
