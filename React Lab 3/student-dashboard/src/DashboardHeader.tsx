import { useContext } from 'react'
import './App.css'
import PropTypes from 'prop-types'
import { ThemeContext } from './ThemeContext'
import { StudentContext } from './StudentContext'

interface dashboardHeaderProp {
    title: string,
    tagline: string,
    navLinks: string[],
}

export default function DashboardHeader({ title, tagline, navLinks }: dashboardHeaderProp) {
    const { theme, toggleTheme } = useContext(ThemeContext)
    const { favoriteIds } = useContext(StudentContext)

    return (
        <header className="myHeader">
            <div>
                <h1 className="myTitle">{title}</h1>
                <p className="myTagline">{tagline}</p>
            </div>
            <nav className="myNav">
                {
                    navLinks.map((link, index) => (
                        <a key={index} href="#" className="myNavLink">{link}</a>
                    ))
                }
                <span className="myFavCount">♥ Favorites: {favoriteIds.length}</span>
                <button className="myThemeButton" onClick={toggleTheme}>
                    {theme === "light" ? "🌙 Dark" : "☀️ Light"}
                </button>
            </nav>
        </header>
    )
}

DashboardHeader.propTypes = {
    title: PropTypes.string.isRequired,
    tagline: PropTypes.string.isRequired,
    navLinks: PropTypes.arrayOf(PropTypes.string).isRequired,
}