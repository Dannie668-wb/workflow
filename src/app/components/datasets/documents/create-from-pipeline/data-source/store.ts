import { create } from 'zustand'

export const useDataSourceStore = create(() => ({
  dataSource: null as any,
  setDataSource: (_: any) => {},
}))

export const useDataSourceStoreWithSelector = (selector: any) => useDataSourceStore(selector)
