import { MoonStar, SunMedium } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white/70 text-slate-700 transition hover:scale-105 hover:bg-white dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
      aria-label="Toggle theme"
      title="Toggle theme"
    >
      {theme === 'dark' ? <SunMedium size={18} /> : <MoonStar size={18} />}
    </button>
  )
}

export default ThemeToggle
