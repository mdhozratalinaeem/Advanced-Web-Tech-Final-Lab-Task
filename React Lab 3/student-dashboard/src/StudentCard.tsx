import { useContext } from 'react'
import './App.css'
import PropTypes from 'prop-types'
import { StudentContext } from './StudentContext'
import type { Course } from './StudentContext'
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
}

export default function StudentCard({ name, id, avatar, gpa, major, credits, courses }: studentCardProp) {
    const { favoriteIds, toggleFavorite, removeStudent } = useContext(StudentContext)
    const isFavorite = favoriteIds.includes(id)

    return (
        <div className="myStudentCard">
            <button
                className={isFavorite ? "myFavButton myFavActive" : "myFavButton"}
                onClick={() => toggleFavorite(id)}
            >
                {isFavorite ? "♥" : "♡"}
            </button>

            {
                avatar ? (
                    <img src={avatar} alt={name} className="myAvatar" />
                ) : (
                    <div className="myAvatar myInitial">{name.charAt(0).toUpperCase()}</div>
                )
            }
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

            <button className="myRemoveButton" onClick={() => removeStudent(id)}>
                Remove Student
            </button>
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
}