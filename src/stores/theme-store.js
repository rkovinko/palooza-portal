import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const defaultTheme = {
  primaryColor: '#5F859C',
  secondaryColor: '#212121',
  accentColor: '#90E9B8',
  accentHoverColor: '#78D4A3',
  successColor: '#458246',
  warningColor: '#ffde59',
  errorColor: '#c23e55',
  fontFamily: "'Inter', system-ui, sans-serif",
  borderRadius: '0.5rem',
  logoUrl: '',
  faviconUrl: '',
  portalName: 'Palooza 2U',
  darkMode: false,
}

/**
 * @param {typeof defaultTheme} theme
 */
function applyThemeToDom(theme) {
  const root = document.documentElement
  root.style.setProperty('--primary-default', theme.primaryColor)
  root.style.setProperty('--secondary-default', theme.secondaryColor)
  root.style.setProperty('--accent-color', theme.accentColor)
  root.style.setProperty('--accent-hover-color', theme.accentHoverColor)
  root.style.setProperty('--feedback-success-default', theme.successColor)
  root.style.setProperty('--feedback-warning', theme.warningColor)
  root.style.setProperty('--feedback-danger-default', theme.errorColor)
  root.style.setProperty('--font-family', theme.fontFamily)
  root.style.setProperty('--radius', theme.borderRadius)
  if (theme.darkMode) {
    root.classList.add('dark')
  } else {
    root.classList.remove('dark')
  }
}

export const useThemeStore = create(
  persist(
    (set, get) => ({
      theme: { ...defaultTheme },

      /** @param {Partial<typeof defaultTheme>} updates */
      updateTheme(updates) {
        const next = { ...get().theme, ...updates }
        set({ theme: next })
        applyThemeToDom(next)
      },

      resetTheme() {
        set({ theme: { ...defaultTheme } })
        applyThemeToDom(defaultTheme)
      },

      applyTheme() {
        applyThemeToDom(get().theme)
      },
    }),
    { name: 'palooza-2u-theme' }
  )
)
