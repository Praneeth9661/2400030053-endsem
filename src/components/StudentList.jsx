import { formatBirthday, calculateAge } from '../utils/birthdayUtils'
import './StudentList.css'

function StudentList({ students = [], selectedMonth, onDeleteStudent }) {
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ]
  
  const monthName = monthNames[parseInt(selectedMonth) - 1]

  // Sort students by day of birth
  const sortedStudents = [...students].sort((a, b) => {
    const dayA = new Date(a.dateOfBirth).getDate()
    const dayB = new Date(b.dateOfBirth).getDate()
    return dayA - dayB
  })

  if (students.length === 0) {
    return (
      <div className="student-list">
        <p className="no-students">No birthdays in {monthName}.</p>
      </div>
    )
  }

  return (
    <div className="student-list">
      <h2>Birthdays in {monthName}</h2>
      <table className="students-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Date of Birth</th>
            <th>Current Age</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {sortedStudents.map((student, index) => (
            <tr key={index}>
              <td>{student.name}</td>
              <td>{formatBirthday(student.dateOfBirth)}</td>
              <td>{calculateAge(student.dateOfBirth)}</td>
              <td>
                <button
                  className="btn-delete"
                  onClick={() => onDeleteStudent(students.indexOf(student))}
                  title="Delete student"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default StudentList
