import { createContext } from 'react'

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

export type StudentContextType = {
    students: Student[],
    loading: boolean,
    query: string,
    setQuery: (value: string) => void,
    sortBy: string,
    setSortBy: (value: string) => void,
    favoriteIds: string[],
    toggleFavorite: (id: string) => void,
    addStudent: (student: Student) => void,
    removeStudent: (id: string) => void,
}

export const StudentContext = createContext<StudentContextType>({} as StudentContextType)