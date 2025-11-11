import { useTheme } from '../theme/ThemeProvider'

export default function ThemeToggle() {
  const { theme, toggle } = useTheme()
  return (
    <button onClick={toggle} aria-label="Toggle theme" className="inline-flex items-center justify-center h-9 w-9 rounded border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800">
      {theme === 'dark' ? (
        <span className="text-yellow-300">☀️</span>
      ) : (
        <span className="text-indigo-600">🌙</span>
      )}
    </button>
  )
}




