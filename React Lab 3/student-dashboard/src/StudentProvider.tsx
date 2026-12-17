import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { StudentContext } from './StudentContext'
import type { Student } from './StudentContext'
import tomImg from './assets/tom.png'
import jerryImg from './assets/jerry.png'
import narutoImg from './assets/naruto.png'
import sasukeImg from './assets/sasuke.png'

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

interface studentProviderProp {
    children: ReactNode,
}

export default function StudentProvider({ children }: studentProviderProp) {
    const [students, setStudents] = useState<Student[]>([])
    const [loading, setLoading] = useState<boolean>(true)
    const [query, setQuery] = useState<string>("")
    const [sortBy, setSortBy] = useState<string>("default")
    const [favoriteIds, setFavoriteIds] = useState<string[]>([])

    useEffect(() => {
        const timer = setTimeout(() => {
            const saved = localStorage.getItem("students")
            if (saved) {
                setStudents(JSON.parse(saved))
            } else {
                setStudents(studentData)
            }
            setLoading(false)
        }, 1500)

        return () => clearTimeout(timer)
    }, [])

    useEffect(() => {
        if (!loading) {
            localStorage.setItem("students", JSON.stringify(students))
        }
    }, [students, loading])

    function toggleFavorite(id: string) {
        if (favoriteIds.includes(id)) {
            setFavoriteIds(favoriteIds.filter((favId) => favId !== id))
        } else {
            setFavoriteIds([...favoriteIds, id])
        }
    }

    function addStudent(student: Student) {
        setStudents([...students, student])
    }

    function removeStudent(id: string) {
        setStudents(students.filter((s) => s.id !== id))
        setFavoriteIds(favoriteIds.filter((favId) => favId !== id))
    }

    return (
        <StudentContext.Provider value={{
            students, loading,
            query, setQuery,
            sortBy, setSortBy,
            favoriteIds, toggleFavorite,
            addStudent, removeStudent,
        }}>
            {children}
        </StudentContext.Provider>
    )
}