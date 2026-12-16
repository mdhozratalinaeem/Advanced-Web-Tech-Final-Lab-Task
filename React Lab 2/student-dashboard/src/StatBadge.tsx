import './App.css'
import PropTypes from 'prop-types'

interface statBadgeProp {
    label: string,
    value: string | number,
}

export default function StatBadge({ label, value }: statBadgeProp) {
    return (
        <div className="myStatBadge">
            <span className="myStatLabel">{label}</span>
            <span className="myStatValue">{value}</span>
        </div>
    )
}

StatBadge.propTypes = {
    label: PropTypes.string.isRequired,
    value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
}