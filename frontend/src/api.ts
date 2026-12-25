const API = import.meta.env.VITE_API_BASE_URL ?? ''
export type User = { id: string; email: string; full_name: string; is_active: boolean; created_at: string }
export async function login(email: string, password: string) {
  const response = await fetch(`${API}/api/v1/auth/login`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  })
  if (!response.ok) throw new Error(response.status === 401 ? 'Invalid email or password' : 'Unable to sign in')
  return response.json() as Promise<{access_token: string; user: User}>
}
export async function getSummary(token: string) {
  const response = await fetch(`${API}/api/v1/dashboard/summary`, { headers: { Authorization: `Bearer ${token}` } })
  if (!response.ok) throw new Error('Unable to load dashboard')
  return response.json()
}
