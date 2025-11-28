import { useState } from 'react'
import './AddStudent.css'

function AddStudent({ onAddStudent }) {
  const [name, setName] = useState('')
  const [month, setMonth] = useState('01')
  const [day, setDay] = useState('01')
  const [year, setYear] = useState(new Date().getFullYear() - 15)
  const [error, setError] = useState('')

  const months = [
    { value: '01', label: 'January' },
    { value: '02', label: 'February' },
    { value: '03', label: 'March' },
    { value: '04', label: 'April' },
    { value: '05', label: 'May' },
    { value: '06', label: 'June' },
    { value: '07', label: 'July' },
    { value: '08', label: 'August' },
    { value: '09', label: 'September' },
    { value: '10', label: 'October' },
    { value: '11', label: 'November' },
    { value: '12', label: 'December' },
  ]

  const getDaysInMonth = (monthVal, yearVal) => {
    return new Date(yearVal, parseInt(monthVal), 0).getDate()
  }

  const daysInCurrentMonth = getDaysInMonth(month, year)
  const dayOptions = Array.from({ length: daysInCurrentMonth }, (_, i) => i + 1)

  const yearOptions = Array.from({ length: 80 }, (_, i) => new Date().getFullYear() - i)

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (!name.trim()) {
      setError('Please enter a student name')
      return
    }

    const dateOfBirth = `${year}-${month}-${day.padStart(2, '0')}`
    const dateObj = new Date(dateOfBirth)

    if (isNaN(dateObj.getTime())) {
      setError('Invalid date')
      return
    }

    onAddStudent({
      name: name.trim(),
      dateOfBirth,
    })

    // Reset form
    setName('')
    setMonth('01')
    setDay('01')
    setYear(new Date().getFullYear() - 15)
  }

  return (
    <div className="add-student-container">
      <h2>Add New Student</h2>
      <form onSubmit={handleSubmit} className="add-student-form">
        <div className="form-group">
          <label htmlFor="name">Student Name</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter student name"
            className="input-field"
          />
        </div>

        <div className="date-inputs">
          <div className="form-group">
            <label htmlFor="month">Month</label>
            <select
              id="month"
              value={month}
              onChange={(e) => {
                setMonth(e.target.value)
                // Reset day if it exceeds days in new month
                if (parseInt(day) > getDaysInMonth(e.target.value, year)) {
                  setDay(getDaysInMonth(e.target.value, year).toString())
                }
              }}
              className="select-field"
            >
              {months.map((m) => (
                <option key={m.value} value={m.value}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="day">Day</label>
            <select
              id="day"
              value={day}
              onChange={(e) => setDay(e.target.value)}
              className="select-field"
            >
              {dayOptions.map((d) => (
                <option key={d} value={d.toString().padStart(2, '0')}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="year">Year</label>
            <select
              id="year"
              value={year}
              onChange={(e) => setYear(parseInt(e.target.value))}
              className="select-field"
            >
              {yearOptions.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>
        </div>

        {error && <div className="error-message">{error}</div>}

        <button type="submit" className="btn-add-student">
          Add Student
        </button>
      </form>
    </div>
  )
}

export default AddStudent
