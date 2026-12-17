import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { ThemeContext } from './ThemeContext'

interface themeProviderProp {
    children: ReactNode,
}

export default function ThemeProvider({ children }: themeProviderProp) {
    const [theme, setTheme] = useState<string>("light")

    function toggleTheme() {
        setTheme(theme === "light" ? "dark" : "light")
    }

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme)
    }, [theme])

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    )
}