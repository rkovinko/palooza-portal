'use client'

import { useThemeStore } from '@/stores/theme-store'
import { toast } from 'sonner'

const GOOGLE_FONTS = [
  "'Inter', system-ui, sans-serif",
  "'Roboto', system-ui, sans-serif",
  "'Open Sans', system-ui, sans-serif",
  "'Lato', system-ui, sans-serif",
  "'Poppins', system-ui, sans-serif",
  "'Nunito', system-ui, sans-serif",
  "system-ui, sans-serif",
]

const BORDER_RADII = [
  { label: 'None', value: '0px' },
  { label: 'Small', value: '4px' },
  { label: 'Medium', value: '8px' },
  { label: 'Large', value: '12px' },
  { label: 'Extra Large', value: '16px' },
  { label: 'Full', value: '9999px' },
]

function ColorField({ label, themeKey }) {
  const theme = useThemeStore((s) => s.theme)
  const updateTheme = useThemeStore((s) => s.updateTheme)

  return (
    <div className="flex items-center justify-between">
      <label className="text-sm text-gray-700">{label}</label>
      <div className="flex items-center gap-2">
        <input
          type="color"
          value={theme[themeKey]}
          onChange={(e) => updateTheme({ [themeKey]: e.target.value })}
          className="w-8 h-8 rounded cursor-pointer border border-gray-200"
        />
        <span className="text-xs font-mono text-gray-400 w-16">{theme[themeKey]}</span>
      </div>
    </div>
  )
}

export default function ThemePage() {
  const theme = useThemeStore((s) => s.theme)
  const updateTheme = useThemeStore((s) => s.updateTheme)
  const resetTheme = useThemeStore((s) => s.resetTheme)

  function handleSave() {
    toast.success('Theme saved successfully')
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-900">Theme Configuration</h1>
          <p className="mt-1 text-sm text-gray-500">Changes apply instantly — no reload required</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={resetTheme}
            className="px-3 py-1.5 text-sm border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
          >
            Reset
          </button>
          <button
            onClick={handleSave}
            className="px-3 py-1.5 text-sm rounded-lg text-white transition-opacity"
            style={{ backgroundColor: 'var(--primary-default)' }}
          >
            Save
          </button>
        </div>
      </div>

      {/* Colors */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
        <h2 className="text-sm font-semibold text-gray-700">Colors</h2>
        <div className="space-y-3">
          <ColorField label="Primary Color" themeKey="primaryColor" />
          <ColorField label="Secondary Color" themeKey="secondaryColor" />
          <ColorField label="Accent Color" themeKey="accentColor" />
          <ColorField label="Success Color" themeKey="successColor" />
          <ColorField label="Warning Color" themeKey="warningColor" />
          <ColorField label="Error Color" themeKey="errorColor" />
        </div>
      </div>

      {/* Typography */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
        <h2 className="text-sm font-semibold text-gray-700">Typography</h2>
        <div className="space-y-2">
          <label className="text-sm text-gray-700">Font Family</label>
          <select
            value={theme.fontFamily}
            onChange={(e) => updateTheme({ fontFamily: e.target.value })}
            className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {GOOGLE_FONTS.map((f) => (
              <option key={f} value={f} style={{ fontFamily: f }}>
                {f.split(',')[0].replace(/['"]/g, '')}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Layout */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
        <h2 className="text-sm font-semibold text-gray-700">Layout</h2>
        <div className="space-y-2">
          <label className="text-sm text-gray-700">Border Radius</label>
          <div className="flex flex-wrap gap-2">
            {BORDER_RADII.map(({ label, value }) => (
              <button
                key={value}
                onClick={() => updateTheme({ borderRadius: value })}
                className={`px-3 py-1.5 text-xs rounded-lg border transition-colors ${
                  theme.borderRadius === value
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Branding */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
        <h2 className="text-sm font-semibold text-gray-700">Branding</h2>
        <div className="space-y-3">
          <div className="space-y-1">
            <label className="text-sm text-gray-700">Portal Name</label>
            <input
              type="text"
              value={theme.portalName}
              onChange={(e) => updateTheme({ portalName: e.target.value })}
              className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm text-gray-700">Logo URL</label>
            <input
              type="text"
              value={theme.logoUrl}
              onChange={(e) => updateTheme({ logoUrl: e.target.value })}
              placeholder="https://..."
              className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Dark mode */}
      <div className="bg-white rounded-xl border border-gray-200 p-5 flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-gray-700">Dark Mode</p>
          <p className="text-xs text-gray-400">Toggle dark color scheme</p>
        </div>
        <button
          role="switch"
          aria-checked={theme.darkMode}
          onClick={() => updateTheme({ darkMode: !theme.darkMode })}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
            theme.darkMode ? 'bg-blue-600' : 'bg-gray-200'
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
              theme.darkMode ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>
      </div>
    </div>
  )
}
