import './App.css'
import PropTypes from 'prop-types'

interface sortControlsProp {
    sortBy: string,
    onSortChange: (value: string) => void,
}

export default function SortControls({ sortBy, onSortChange }: sortControlsProp) {
    return (
        <div className="mySortControls">
            <button
                className={sortBy === "name" ? "mySortButton myActive" : "mySortButton"}
                onClick={() => onSortChange("name")}
            >Name (A–Z)</button>

            <button
                className={sortBy === "gpa" ? "mySortButton myActive" : "mySortButton"}
                onClick={() => onSortChange("gpa")}
            >GPA (High–Low)</button>

            <button
                className={sortBy === "default" ? "mySortButton myActive" : "mySortButton"}
                onClick={() => onSortChange("default")}
            >Default</button>
        </div>
    )
}

SortControls.propTypes = {
    sortBy: PropTypes.string.isRequired,
    onSortChange: PropTypes.func.isRequired,
}