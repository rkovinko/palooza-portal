import { create } from 'zustand'

/**
 * Derived user info synced from NextAuth session.
 * Never stores raw tokens — NextAuth owns those via httpOnly cookies.
 */
export const useAuthStore = create((set) => ({
  /** @type {string|null} */
  name: null,
  /** @type {string|null} */
  email: null,
  /** @type {string|null} */
  image: null,
  /** @type {string|null} */
  firstName: null,

  /** @param {{ name?: string, email?: string, image?: string }} user */
  syncFromSession(user) {
    if (!user) return
    const firstName = user.name ? user.name.split(' ')[0] : null
    set({ name: user.name ?? null, email: user.email ?? null, image: user.image ?? null, firstName })
  },

  clear() {
    set({ name: null, email: null, image: null, firstName: null })
  },
}))
