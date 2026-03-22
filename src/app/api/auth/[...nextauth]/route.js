import NextAuth from 'next-auth'
import KeycloakProvider from 'next-auth/providers/keycloak'
import CredentialsProvider from 'next-auth/providers/credentials'

export const dynamic = 'force-dynamic'

const authUrl = process.env.NEXT_PUBLIC_AUTH_URL
const realm = process.env.NEXT_PUBLIC_REALM
const issuer = authUrl && realm ? `${authUrl}/realms/${realm}` : undefined
const useMockAuth = process.env.NEXT_PUBLIC_USE_MOCK_AUTH === 'true'

const providers = useMockAuth
  ? [
      CredentialsProvider({
        name: 'Mock Auth',
        credentials: {
          username: { label: 'Username', type: 'text' },
          password: { label: 'Password', type: 'password' },
        },
        async authorize(credentials) {
          if (!credentials?.username || !credentials?.password) return null
          return {
            id: 'mock-user-001',
            name: credentials.username,
            email: `${credentials.username}@palooza-2u.io`,
            accessToken: 'mock-access-token-' + Date.now(),
            refreshToken: 'mock-refresh-token',
            expiresAt: Math.floor(Date.now() / 1000) + 3600,
            idToken: 'mock-id-token',
          }
        },
      }),
    ]
  : [
      KeycloakProvider({
        clientId: process.env.NEXT_PUBLIC_CLIENT_ID ?? 'viax-ui',
        clientSecret: process.env.KEYCLOAK_CLIENT_SECRET ?? '',
        issuer,
      }),
    ]

const handler = NextAuth({
  providers,
  callbacks: {
    async jwt({ token, account, user }) {
      if (account) {
        token.accessToken = account.access_token
        token.refreshToken = account.refresh_token
        token.expiresAt = account.expires_at
        token.idToken = account.id_token
      }
      // Mock auth — tokens come from the user object
      if (user?.accessToken) {
        token.accessToken = user.accessToken
        token.refreshToken = user.refreshToken
        token.expiresAt = user.expiresAt
        token.idToken = user.idToken
      }
      return token
    },
    async session({ session, token }) {
      if (session.user) {
        session.accessToken = token.accessToken
        session.refreshToken = token.refreshToken
        session.expiresAt = token.expiresAt
        session.idToken = token.idToken
      }
      return session
    },
    async redirect({ url, baseUrl }) {
      if (url.startsWith('/')) return `${baseUrl}${url}`
      if (new URL(url).origin === baseUrl) return url
      return baseUrl + '/dashboard'
    },
  },
  pages: {
    signIn: '/login',
    error: '/login',
  },
  debug: process.env.NODE_ENV === 'development',
  events: {
    async signOut({ token }) {
      if (token?.idToken && issuer) {
        const logOutUrl = new URL(`${issuer}/protocol/openid-connect/logout`)
        logOutUrl.searchParams.set('id_token_hint', token.idToken)
        await fetch(logOutUrl.toString()).catch(() => {})
      }
    },
  },
})

export { handler as GET, handler as POST }
