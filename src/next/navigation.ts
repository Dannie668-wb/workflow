export const useParams = () => ({} as Record<string, string>)
export const usePathname = () => '/'
export const useRouter = () => ({
  push: (_url: string) => {},
  replace: (_url: string) => {},
  back: () => {},
  forward: () => {},
  prefetch: (_url: string) => {},
  refresh: () => {},
})
export const useSearchParams = () => new URLSearchParams()
export const redirect = (url: string) => { window.location.href = url }
export const notFound = () => {}
export const useSelectedLayoutSegment = () => null
export const useSelectedLayoutSegments = () => []
export type ReadonlyURLSearchParams = URLSearchParams
