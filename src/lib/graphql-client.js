import axios from 'axios'
import { getSession, signOut } from 'next-auth/react'

let _accessToken = null

/**
 * Called on mount from a client component to prime the token for client-side requests.
 * @param {string} token
 */
export function setAccessToken(token) {
  _accessToken = token
}

const graphqlClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: { 'Content-Type': 'application/json' },
})

// Request interceptor — attach Bearer token
graphqlClient.interceptors.request.use(async (config) => {
  let token = _accessToken
  if (!token) {
    const session = await getSession()
    token = session?.accessToken
  }
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Response interceptor — 401 → sign out
graphqlClient.interceptors.response.use(
  (res) => res,
  async (err) => {
    if (err.response?.status === 401) {
      await signOut({ callbackUrl: '/login' })
    }
    return Promise.reject(err)
  }
)

/**
 * Execute a GraphQL query/mutation.
 * @param {string} query
 * @param {Record<string, unknown>} [variables]
 * @returns {Promise<unknown>}
 */
export async function execute(query, variables) {
  const { data } = await graphqlClient.post('', { query, variables })
  if (data.errors?.length) {
    const msg = data.errors.map((e) => e.message).join('; ')
    throw new Error(msg)
  }
  return data.data
}

export default graphqlClient
