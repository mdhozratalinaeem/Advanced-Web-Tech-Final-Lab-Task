import { useEffect, useState } from 'react'
import './App.css'
import DashboardHeader from './DashboardHeader'
import StudentCard from './StudentCard'
import StatBadge from './StatBadge'
import SearchBar from './SearchBar'
import SortControls from './SortControls'
import tomImg from './assets/tom.png'
import jerryImg from './assets/jerry.png'
import narutoImg from './assets/naruto.png'
import sasukeImg from './assets/sasuke.png'

export type Course = {
  courseName: string,
  color: string,
}

export type Student = {
  name: string,
  id: string,
  avatar: string,
  gpa: number,
  major: string,
  credits: number,
  courses: Course[],
}

const stu1: Student = {
  name: "Mr. Tom",
  id: "23-54595-3",
  avatar: tomImg,
  gpa: 3.90,
  major: "Software",
  credits: 127,
  courses: [
    { courseName: "AWT", color: "#6366f1" },
    { courseName: "DS", color: "#10b981" },
  ],
}

const stu2: Student = {
  name: "Mr. Jerry",
  id: "23-98765-3",
  avatar: jerryImg,
  gpa: 3.20,
  major: "Power",
  credits: 75,
  courses: [
    { courseName: "DLC", color: "#f59e0b" },
  ],
}

const stu3: Student = {
  name: "Naruto",
  id: "23-55555-3",
  avatar: narutoImg,
  gpa: 3.95,
  major: "Computational Theory",
  credits: 100,
  courses: [
    { courseName: "Calculus", color: "#ef4444" },
    { courseName: "Statistics", color: "#3b82f6" },
  ],
}

const stu4: Student = {
  name: "Sasuke",
  id: "24-11223-1",
  avatar: sasukeImg,
  gpa: 3.50,
  major: "BBA",
  credits: 60,
  courses: [
    { courseName: "Marketing", color: "#ec4899" },
  ],
}

const studentData: Student[] = [stu1, stu2, stu3, stu4]

function App() {
  const [students, setStudents] = useState<Student[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [query, setQuery] = useState<string>("")
  const [sortBy, setSortBy] = useState<string>("default")
  const [favoriteIds, setFavoriteIds] = useState<string[]>([])

  useEffect(() => {
    const timer = setTimeout(() => {
      setStudents(studentData)
      setLoading(false)
    }, 1500)

    return () => clearTimeout(timer)
  }, [])

  const searchText = query.toLowerCase()
  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(searchText) ||
    s.major.toLowerCase().includes(searchText)
  )

  const sortedStudents = [...filteredStudents]
  if (sortBy === "name") {
    sortedStudents.sort((a, b) => a.name.localeCompare(b.name))
  } else if (sortBy === "gpa") {
    sortedStudents.sort((a, b) => b.gpa - a.gpa)
  }

  useEffect(() => {
    document.title = `Dashboard — ${sortedStudents.length} Students`
  }, [sortedStudents.length])

  function handleToggleFavorite(id: string, isFavorite: boolean) {
    if (isFavorite) {
      setFavoriteIds((prev) => [...prev, id])
    } else {
      setFavoriteIds((prev) => prev.filter((favId) => favId !== id))
    }
  }

  const avgGpa: string = students.length > 0
    ? (students.reduce((sum, s) => sum + s.gpa, 0) / students.length).toFixed(2)
    : "0.00"

  return (
    <>
      <DashboardHeader
        title="Student Dashboard"
        tagline="Track students, courses and performance"
        navLinks={["Home", "Students", "Courses", "Reports"]}
        favoriteCount={favoriteIds.length}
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

            <div className="myToolbar">
              <SearchBar query={query} onQueryChange={setQuery}></SearchBar>
              <SortControls sortBy={sortBy} onSortChange={setSortBy}></SortControls>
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
                        initialFavorite={favoriteIds.includes(s.id)}
                        onToggleFavorite={handleToggleFavorite}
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