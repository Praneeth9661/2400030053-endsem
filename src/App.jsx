import { useState } from 'react'
import BirthdayReminder from './components/BirthdayReminder'
import AddStudent from './components/AddStudent'
import StudentList from './components/StudentList'
import MonthSelector from './components/MonthSelector'
import './App.css'

function App() {
  const [students, setStudents] = useState([
    { name: 'Alice Johnson', dateOfBirth: '2010-11-28' },
    { name: 'Bob Smith', dateOfBirth: '2009-03-15' },
    { name: 'Charlie Brown', dateOfBirth: '2011-07-22' },
    { name: 'Diana Prince', dateOfBirth: '2010-11-29' },
    { name: 'Eve Davis', dateOfBirth: '2008-11-28' },
    { name: 'Praneeth', dateOfBirth: '2007-11-28' },
  ])

  const [selectedMonth, setSelectedMonth] = useState('11') // November (current month)

  const handleAddStudent = (newStudent) => {
    setStudents([...students, newStudent])
  }

  const handleDeleteStudent = (index) => {
    setStudents(students.filter((_, i) => i !== index))
  }

  // Filter students by selected month
  const filteredStudents = students.filter(student => {
    const dob = new Date(student.dateOfBirth)
    const month = (dob.getMonth() + 1).toString().padStart(2, '0')
    return month === selectedMonth
  })

  return (
    <>
      <BirthdayReminder students={students} />
      <div className="app-container">
        <h1>🎂 Student Birthday Reminder</h1>
        <p className="subtitle">
          Manage student birthdays and receive notifications for special days
        </p>
        
        <div className="main-layout">
          <aside className="sidebar">
            <AddStudent onAddStudent={handleAddStudent} />
          </aside>

          <main className="content">
            <MonthSelector selectedMonth={selectedMonth} onMonthChange={setSelectedMonth} />
            
            <StudentList 
              students={filteredStudents} 
              selectedMonth={selectedMonth}
              onDeleteStudent={handleDeleteStudent} 
            />
          </main>
        </div>
      </div>
    </>
  )
}

export default App
