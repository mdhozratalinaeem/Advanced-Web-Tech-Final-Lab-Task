import { useState } from 'react'
import './App.css'
import PropTypes from 'prop-types'
import type { Course } from './App'
import CourseTag from './CourseTag'
import StatBadge from './StatBadge'

interface studentCardProp {
    name: string,
    id: string,
    avatar: string,
    gpa: number,
    major: string,
    credits: number,
    courses: Course[],
    initialFavorite: boolean,
    onToggleFavorite: (id: string, isFavorite: boolean) => void,
}

export default function StudentCard({ name, id, avatar, gpa, major, credits, courses, initialFavorite, onToggleFavorite }: studentCardProp) {
    const [isFavorite, setIsFavorite] = useState<boolean>(initialFavorite)

    function toggleFavorite() {
        const newValue = !isFavorite
        setIsFavorite(newValue)
        onToggleFavorite(id, newValue)
    }

    return (
        <div className="myStudentCard">
            <button
                className={isFavorite ? "myFavButton myFavActive" : "myFavButton"}
                onClick={toggleFavorite}
            >
                {isFavorite ? "♥" : "♡"}
            </button>

            <img src={avatar} alt={name} className="myAvatar" />
            <h3>{name}</h3>
            <p className="myMutedText">ID: {id}</p>
            <p className="myMutedText">{major}</p>

            <div className="myCardStats">
                <StatBadge label="GPA" value={gpa}></StatBadge>
                <StatBadge label="Credits" value={credits}></StatBadge>
            </div>

            <div className="myCourseList">
                {
                    courses.map((c, index) => (
                        <CourseTag key={index} courseName={c.courseName} color={c.color}></CourseTag>
                    ))
                }
            </div>
        </div>
    )
}

StudentCard.propTypes = {
    name: PropTypes.string.isRequired,
    id: PropTypes.string.isRequired,
    avatar: PropTypes.string.isRequired,
    gpa: PropTypes.number.isRequired,
    major: PropTypes.string.isRequired,
    credits: PropTypes.number.isRequired,
    courses: PropTypes.arrayOf(
        PropTypes.shape({
            courseName: PropTypes.string.isRequired,
            color: PropTypes.string.isRequired,
        })
    ).isRequired,
    initialFavorite: PropTypes.bool.isRequired,
    onToggleFavorite: PropTypes.func.isRequired,
}