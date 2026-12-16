import './App.css'
import PropTypes from 'prop-types'

interface searchBarProp {
    query: string,
    onQueryChange: (value: string) => void,
}

export default function SearchBar({ query, onQueryChange }: searchBarProp) {
    return (
        <input
            type="text"
            className="mySearchBar"
            placeholder="Search by name or major..."
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
        />
    )
}

SearchBar.propTypes = {
    query: PropTypes.string.isRequired,
    onQueryChange: PropTypes.func.isRequired,
}