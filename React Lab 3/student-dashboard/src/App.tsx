import { useContext, useEffect } from 'react'
import './App.css'
import DashboardHeader from './DashboardHeader'
import StudentCard from './StudentCard'
import StatBadge from './StatBadge'
import SearchBar from './SearchBar'
import SortControls from './SortControls'
import AddStudentForm from './AddStudentForm'
import { StudentContext } from './StudentContext'

function App() {
  const { students, loading, query, sortBy } = useContext(StudentContext)

  // Live search by name or major
  const searchText = query.toLowerCase()
  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(searchText) ||
    s.major.toLowerCase().includes(searchText)
  )

  // Sort before rendering
  const sortedStudents = [...filteredStudents]
  if (sortBy === "name") {
    sortedStudents.sort((a, b) => a.name.localeCompare(b.name))
  } else if (sortBy === "gpa") {
    sortedStudents.sort((a, b) => b.gpa - a.gpa)
  }

  // Dynamic document title
  useEffect(() => {
    document.title = `Dashboard — ${sortedStudents.length} Students`
  }, [sortedStudents.length])

  const avgGpa: string = students.length > 0
    ? (students.reduce((sum, s) => sum + s.gpa, 0) / students.length).toFixed(2)
    : "0.00"

  return (
    <>
      <DashboardHeader
        title="Student Dashboard"
        tagline="Track students, courses and performance"
        navLinks={["Home", "Students", "Courses", "Reports"]}
      ></DashboardHeader>

      {
        loading ? (
          <div className="myLoading">
            <div className="mySpinner"></div>
            <p>Loading students...</p>
          </div>
        ) : (
          <>
            <div className="mySummaryBar">
              <StatBadge label="Total Students" value={students.length}></StatBadge>
              <StatBadge label="Showing" value={sortedStudents.length}></StatBadge>
              <StatBadge label="Average GPA" value={avgGpa}></StatBadge>
            </div>

            <AddStudentForm></AddStudentForm>

            <div className="myToolbar">
              <SearchBar></SearchBar>
              <SortControls></SortControls>
            </div>

            {
              sortedStudents.length === 0 ? (
                <p className="myEmpty">No students found.</p>
              ) : (
                <div className="myStudentGrid">
                  {
                    sortedStudents.map((s) => (
                      <StudentCard
                        key={s.id}
                        name={s.name}
                        id={s.id}
                        avatar={s.avatar}
                        gpa={s.gpa}
                        major={s.major}
                        credits={s.credits}
                        courses={s.courses}
                      ></StudentCard>
                    ))
                  }
                </div>
              )
            }
          </>
        )
      }
    </>
  )
}

export default App