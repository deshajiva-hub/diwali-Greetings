// Central API helper so base URL and fetch behavior is consistent across the app
export const API_BASE = import.meta.env.VITE_API_BASE || 'http://169.149.227.181:5000'

export function apiUrl(path) {
  return `${API_BASE.replace(/\/$/, '')}${path.startsWith('/') ? path : '/' + path}`
}

export async function apiFetch(path, opts) {
  const url = apiUrl(path)
  const res = await fetch(url, opts)
  return res
}

export default { API_BASE, apiUrl, apiFetch }
