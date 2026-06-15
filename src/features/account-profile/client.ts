import { queryOptions, useQuery } from '@tanstack/react-query'

export const accountProfileData = { id: 'demo', name: 'Demo User', email: 'demo@example.com', avatar: '', avatar_url: '', is_password_set: true }

export const userProfileQueryOptions = queryOptions({
  queryKey: ['account-profile'],
  queryFn: () => accountProfileData,
  staleTime: Infinity,
})

export const useAccountProfile = () => useQuery(userProfileQueryOptions)
