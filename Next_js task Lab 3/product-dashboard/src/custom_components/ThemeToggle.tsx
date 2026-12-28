"use client"

import Button from "./Button"

export default function ThemeToggle() {
    function toggleTheme() {
        const isDark = document.documentElement.classList.toggle("dark")
        localStorage.setItem("theme", (isDark == true) ? ("dark") : ("light"))
    }

    return (
        <Button variant="secondary" onClick={toggleTheme} className="px-3">
            <span className="dark:hidden">🌙 Dark</span>
            <span className="hidden dark:inline">☀️ Light</span>
        </Button>
    )
}