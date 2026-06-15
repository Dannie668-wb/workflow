export type IOtherOptions = {
  silent?: boolean
  isPublicAPI?: boolean
  bodyStringify?: boolean
  needAllResponseContent?: boolean
  deleteContentType?: boolean
  onData?: (data: string, done: boolean, rest?: any) => void
  onCompleted?: (hasError?: boolean) => void
  onError?: (msg: string, code?: string) => void
  getAbortController?: (controller: AbortController) => void
  signal?: AbortSignal
  token?: string | null
}

const noop = async <T = any>(): Promise<T> => ({} as T)

export const get = async <T = any>(_url: string, _params?: any, _opts?: any): Promise<T> => ({} as T)
export const post = async <T = any>(_url: string, _params?: any, _opts?: any): Promise<T> => ({} as T)
export const put = async <T = any>(_url: string, _params?: any, _opts?: any): Promise<T> => ({} as T)
export const del = async <T = any>(_url: string, _params?: any, _opts?: any): Promise<T> => ({} as T)
export const patch = async <T = any>(_url: string, _params?: any, _opts?: any): Promise<T> => ({} as T)

export const upload = async (_url: string, _data: any, _opts?: any): Promise<any> => ({})

export const ssePost = (_url: string, _params: any, opts: IOtherOptions = {}) => {
  opts.onCompleted?.()
  return { cancel: () => {} }
}

export default { get, post, put, del, patch, upload, ssePost }
