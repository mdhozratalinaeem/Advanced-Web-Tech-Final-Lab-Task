import './App.css'
import PropTypes from 'prop-types'
import type { Course } from './App'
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

function CourseTag({ courseName, color }: { courseName: string, color: string }) {
    return <span className="myCourseTag" style={{ backgroundColor: color }}>{courseName}</span>
}

export default function StudentCard({ name, id, avatar, gpa, major, credits, courses }: studentCardProp) {
    return (
        <div className="myStudentCard">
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
}