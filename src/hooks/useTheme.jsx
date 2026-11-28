import { createContext, useContext, useState, useEffect } from 'react'

const ThemeContext = createContext()

function applyTheme(dark) {
  document.documentElement.classList.toggle('dark', dark)
}

export function ThemeProvider({ children }) {
  // Always start light so the server HTML and the first client render match
  // (required for hydration). The saved choice is applied right after mount;
  // an inline script in index.html sets the `dark` class earlier to avoid a flash.
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    try {
      const saved = localStorage.getItem('darkMode')
      if (saved && JSON.parse(saved) === true) {
        setDarkMode(true)
        applyTheme(true)
      }
    } catch {
      // localStorage unavailable or corrupted: stay on light theme
    }
  }, [])

  const toggleTheme = () => {
    const next = !darkMode
    setDarkMode(next)
    applyTheme(next)
    try {
      localStorage.setItem('darkMode', JSON.stringify(next))
    } catch {
      // ignore storage errors
    }
  }

  return (
    <ThemeContext.Provider value={{ darkMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)
