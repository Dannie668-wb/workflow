import { useQuery } from '@tanstack/react-query'

export type SchemaTypeDefinition = any

export const useSchemaTypeDefinitions = () => useQuery({ queryKey: ['schema-type-definitions'], queryFn: () => [] as SchemaTypeDefinition[] })
export const useMembers = () => useQuery({ queryKey: ['members'], queryFn: () => ({ accounts: [] as any[] }) })
export const useFileSupportTypes = () => useQuery({ queryKey: ['file-support-types'], queryFn: () => ({}) })
export const useGenerateStructuredOutputRules = () => ({ data: null, isLoading: false })
export const useInvalidateMembers = () => () => {}
