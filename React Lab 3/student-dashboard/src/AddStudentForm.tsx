import { useContext, useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import './App.css'
import { StudentContext } from './StudentContext'
import type { Student } from './StudentContext'

type FormErrors = {
    name?: string,
    id?: string,
    major?: string,
    gpa?: string,
}

const tagColors = ["#6366f1", "#10b981", "#f59e0b", "#ef4444", "#3b82f6", "#ec4899"]

export default function AddStudentForm() {
    const { students, addStudent } = useContext(StudentContext)

    const [name, setName] = useState<string>("")
    const [id, setId] = useState<string>("")
    const [major, setMajor] = useState<string>("")
    const [gpa, setGpa] = useState<string>("")
    const [courses, setCourses] = useState<string>("")
    const [errors, setErrors] = useState<FormErrors>({})
    const [successMessage, setSuccessMessage] = useState<string>("")

    useEffect(() => {
        if (successMessage === "") return

        const timer = setTimeout(() => {
            setSuccessMessage("")
        }, 3000)

        return () => clearTimeout(timer)
    }, [successMessage])

    function validate(): FormErrors {
        const newErrors: FormErrors = {}

        if (name.trim() === "") {
            newErrors.name = "Full name is required."
        }

        if (id.trim() === "") {
            newErrors.id = "Student ID is required."
        } else if (!/^[0-9]+(-[0-9]+)*$/.test(id.trim())) {
            newErrors.id = "Student ID must contain only numbers and dashes (e.g. 23-54595-2)."
        } else if (students.some((s) => s.id === id.trim())) {
            newErrors.id = "This Student ID already exists."
        }

        if (major.trim() === "") {
            newErrors.major = "Major is required."
        }

        const gpaNumber = Number(gpa)
        if (gpa.trim() === "") {
            newErrors.gpa = "GPA is required."
        } else if (isNaN(gpaNumber) || gpaNumber < 0 || gpaNumber > 4) {
            newErrors.gpa = "GPA must be between 0 and 4.0."
        }

        return newErrors
    }

    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault()

        const newErrors = validate()
        setErrors(newErrors)
        if (Object.keys(newErrors).length > 0) return

        const newStudent: Student = {
            name: name.trim(),
            id: id.trim(),
            avatar: "",
            gpa: Number(gpa),
            major: major.trim(),
            credits: 0,
            courses: courses
                .split(",")
                .map((c) => c.trim())
                .filter((c) => c !== "")
                .map((c, index) => ({ courseName: c, color: tagColors[index % tagColors.length] })),
        }

        addStudent(newStudent)
        setSuccessMessage(`${newStudent.name} was added successfully!`)

        setName("")
        setId("")
        setMajor("")
        setGpa("")
        setCourses("")
    }

    return (
        <div className="myFormCard">
            <h2 className="myFormTitle">Add New Student</h2>

            {
                successMessage !== "" && (
                    <div className="mySuccess">{successMessage}</div>
                )
            }

            <form onSubmit={handleSubmit} noValidate>
                <div className="myFormGrid">
                    <div className="myField">
                        <label>Full Name</label>
                        <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
                        {errors.name && <p className="myError">{errors.name}</p>}
                    </div>

                    <div className="myField">
                        <label>Student ID</label>
                        <input type="text" value={id} onChange={(e) => setId(e.target.value)} />
                        {errors.id && <p className="myError">{errors.id}</p>}
                    </div>

                    <div className="myField">
                        <label>Major</label>
                        <input type="text" value={major} onChange={(e) => setMajor(e.target.value)} />
                        {errors.major && <p className="myError">{errors.major}</p>}
                    </div>

                    <div className="myField">
                        <label>GPA</label>
                        <input type="text" value={gpa} onChange={(e) => setGpa(e.target.value)} />
                        {errors.gpa && <p className="myError">{errors.gpa}</p>}
                    </div>

                    <div className="myField myFieldWide">
                        <label>Courses (comma-separated)</label>
                        <input type="text" placeholder="e.g. AWT, DS, OOP" value={courses} onChange={(e) => setCourses(e.target.value)} />
                    </div>
                </div>

                <button type="submit" className="mySubmitButton">Add Student</button>
            </form>
        </div>
    )
}