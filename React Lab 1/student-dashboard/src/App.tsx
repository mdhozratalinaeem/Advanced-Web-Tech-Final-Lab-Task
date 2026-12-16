import './App.css'
import narutoImg from './assets/naruto.png'
import tomImg from './assets/tom.png'
import sasukeImg from './assets/sasuke.png'
import jerryImg from './assets/jerry.png'
import DashboardHeader from './DashboardHEader.tsx'
import StudentCard from './StudentCard.tsx'
import StatBadge from './StatBadge.tsx'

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

function App() {
  const stuArr: Student[] = [stu1, stu2, stu3, stu4]
  const avgGpa: string = (stuArr.reduce((sum, s) => sum + s.gpa, 0) / stuArr.length).toFixed(2)

  return (
    <>
      <DashboardHeader
        title="Student Dashboard"
        tagline="Track students, courses and performance"
        navLinks={["Home", "Students", "Courses", "Reports"]}
      ></DashboardHeader>

      <div className="mySummaryBar">
        <StatBadge label="Total Students" value={stuArr.length}></StatBadge>
        <StatBadge label="Average GPA" value={avgGpa}></StatBadge>
      </div>

      <div className="myStudentGrid">
        {
          stuArr.map((s, index) => (
            <StudentCard
              key={index}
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
    </>
  )
}

export default App