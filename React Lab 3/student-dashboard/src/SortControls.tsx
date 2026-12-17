import { useContext } from 'react'
import './App.css'
import { StudentContext } from './StudentContext'

export default function SortControls() {
    const { sortBy, setSortBy } = useContext(StudentContext)

    return (
        <div className="mySortControls">
            <button
                className={sortBy === "name" ? "mySortButton myActive" : "mySortButton"}
                onClick={() => setSortBy("name")}
            >Name (A–Z)</button>

            <button
                className={sortBy === "gpa" ? "mySortButton myActive" : "mySortButton"}
                onClick={() => setSortBy("gpa")}
            >GPA (High–Low)</button>

            <button
                className={sortBy === "default" ? "mySortButton myActive" : "mySortButton"}
                onClick={() => setSortBy("default")}
            >Default</button>
        </div>
    )
}