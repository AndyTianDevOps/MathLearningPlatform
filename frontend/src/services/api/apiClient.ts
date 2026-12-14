import { apiConfig } from './apiConfig'

export async function apiGet<T>(
  path: string,
  signal?: AbortSignal,
): Promise<T> {
  if (!apiConfig.baseUrl) throw new Error('尚未配置 API 地址。')
  const response = await fetch(new URL(path, apiConfig.baseUrl), { signal })
  if (!response.ok) throw new Error(`请求失败：${response.status}`)
  return response.json() as Promise<T>
}
