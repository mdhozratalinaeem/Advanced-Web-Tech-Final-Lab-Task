import './App.css'
import PropTypes from 'prop-types'

interface dashboardHeaderProp {
    title: string,
    tagline: string,
    navLinks: string[],
}

export default function DashboardHeader({ title, tagline, navLinks }: dashboardHeaderProp) {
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
            </nav>
        </header>
    )
}

DashboardHeader.propTypes = {
    title: PropTypes.string.isRequired,
    tagline: PropTypes.string.isRequired,
    navLinks: PropTypes.arrayOf(PropTypes.string).isRequired,
}