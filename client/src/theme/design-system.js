/**
 * Job Seeker Portal - Unified Design System
 * Consistent indigo-based color palette with full dark mode support
 */

// Primary Color Palette - Indigo (Main Brand Color)
export const colors = {
  // Primary - Indigo brand color
  primary: {
    50: '#eef2ff',
    100: '#e0e7ff',
    200: '#c7d2fe',
    300: '#a5b4fc',
    400: '#818cf8',
    500: '#6366f1', // Main primary
    600: '#4f46e5',
    700: '#4338ca',
    800: '#3730a3',
    900: '#312e81',
    950: '#1e1b4b',
  },

  // Gray - For text, backgrounds, borders
  gray: {
    0: '#ffffff',
    50: '#f9fafb',
    100: '#f3f4f6',
    200: '#e5e7eb',
    300: '#d1d5db',
    400: '#9ca3af',
    500: '#6b7280',
    600: '#4b5563',
    700: '#374151',
    800: '#1f2937',
    900: '#111827',
    950: '#030712',
  },

  // Semantic Colors - Status indicators
  semantic: {
    success: '#10b981',
    successDark: '#059669',
    warning: '#f59e0b',
    warningDark: '#d97706',
    error: '#ef4444',
    errorDark: '#dc2626',
    info: '#3b82f6',
    infoDark: '#2563eb',
  },

  // Backgrounds
  bg: {
    light: '#ffffff',
    lightAlt: '#f9fafb',
    lightSurface: '#f3f4f6',
    dark: '#111827',
    darkAlt: '#1f2937',
    darkSurface: '#374151',
  },

  // Text
  text: {
    light: {
      primary: '#111827',
      secondary: '#4b5563',
      tertiary: '#9ca3af',
      disabled: '#d1d5db',
    },
    dark: {
      primary: '#f9fafb',
      secondary: '#d1d5db',
      tertiary: '#9ca3af',
      disabled: '#6b7280',
    },
  },
}

// Typography System
export const typography = {
  // Headings
  h1: 'text-3xl font-bold tracking-tight',
  h2: 'text-2xl font-bold tracking-tight',
  h3: 'text-xl font-semibold tracking-tight',
  h4: 'text-lg font-semibold',
  h5: 'text-base font-semibold',

  // Body
  body: {
    lg: 'text-base leading-relaxed',
    base: 'text-sm leading-relaxed',
    sm: 'text-xs leading-relaxed',
  },

  // Special
  label: 'text-xs font-medium uppercase tracking-wider',
  button: 'text-sm font-medium',
}

// Spacing System
export const spacing = {
  xs: '0.25rem',
  sm: '0.5rem',
  md: '1rem',
  lg: '1.5rem',
  xl: '2rem',
  '2xl': '2.5rem',
  '3xl': '3rem',
}

// Component Styles

// Button Styles - Unified indigo theme
export const buttonStyles = {
  primary: `
    px-4 py-2.5 
    bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800
    dark:bg-indigo-500 dark:hover:bg-indigo-600 dark:active:bg-indigo-700
    text-white font-medium
    rounded-xl transition-all duration-200
    shadow-sm hover:shadow-md
    disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-sm
  `,
  secondary: `
    px-4 py-2.5 
    bg-gray-100 hover:bg-gray-200 active:bg-gray-300
    dark:bg-gray-800 dark:hover:bg-gray-700 dark:active:bg-gray-600
    text-gray-900 dark:text-gray-100 font-medium
    rounded-xl transition-all duration-200
    border border-gray-200 dark:border-gray-700
    disabled:opacity-50 disabled:cursor-not-allowed
  `,
  ghost: `
    px-4 py-2.5 
    hover:bg-gray-100 active:bg-gray-200
    dark:hover:bg-gray-800 dark:active:bg-gray-700
    text-gray-700 dark:text-gray-300 font-medium
    rounded-xl transition-all duration-200
    disabled:opacity-50 disabled:cursor-not-allowed
  `,
  outline: `
    px-4 py-2.5 
    border-2 border-indigo-600 dark:border-indigo-500
    text-indigo-600 dark:text-indigo-400
    hover:bg-indigo-50 dark:hover:bg-indigo-950
    font-medium rounded-xl transition-all duration-200
    disabled:opacity-50 disabled:cursor-not-allowed
  `,
  danger: `
    px-4 py-2.5 
    bg-red-600 hover:bg-red-700 active:bg-red-800
    dark:bg-red-500 dark:hover:bg-red-600 dark:active:bg-red-700
    text-white font-medium
    rounded-xl transition-all duration-200
    shadow-sm hover:shadow-md
    disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-sm
  `,
}

// Card Styles - Enhanced with better dark mode
export const cardStyles = `
  bg-white dark:bg-gray-800
  border border-gray-200 dark:border-gray-700
  rounded-xl
  shadow-sm hover:shadow-md 
  transition-all duration-200
`

// Input Styles - Improved focus states
export const inputStyles = `
  w-full px-4 py-2.5
  bg-white dark:bg-gray-800
  border border-gray-300 dark:border-gray-600
  text-gray-900 dark:text-gray-100
  placeholder-gray-400 dark:placeholder-gray-500
  rounded-xl
  focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent
  dark:focus:ring-indigo-400
  transition-all duration-200
  disabled:opacity-50 disabled:cursor-not-allowed
`

// Badge Styles - Unified with indigo theme
export const badgeStyles = {
  primary: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300',
  success: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
  warning: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300',
  error: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300',
  info: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
  default: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
}

// Avatar Styles - Unified indigo gradient
export const avatarStyles = {
  primary: 'bg-gradient-to-br from-indigo-500 to-indigo-700',
  secondary: 'bg-gradient-to-br from-gray-400 to-gray-600',
}

export default {
  colors,
  typography,
  spacing,
  buttonStyles,
  cardStyles,
  inputStyles,
  badgeStyles,
}
