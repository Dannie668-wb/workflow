import { lazy } from 'react'

export default function dynamic(factory: () => Promise<{ default: any }>, _opts?: any) {
  return lazy(factory)
}
