import { useState, useEffect } from 'react'
import Toast from './Toast'
import { getStudentsWithBirthdayToday, calculateAge } from '../utils/birthdayUtils'
import './BirthdayReminder.css'

function BirthdayReminder({ students = [] }) {
  const [toasts, setToasts] = useState([])
  const [birthdaysChecked, setBirthdaysChecked] = useState(false)

  // Request notification permission on component mount
  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission()
    }
  }, [])

  useEffect(() => {
    if (!birthdaysChecked && students.length > 0) {
      const todaysBirthdays = getStudentsWithBirthdayToday(students)

      if (todaysBirthdays.length > 0) {
        // Create toast notifications for each birthday
        const newToasts = todaysBirthdays.map((student, index) => ({
          id: `birthday-${Date.now()}-${index}`,
          student: student.name,
          age: calculateAge(student.dateOfBirth),
          duration: 5000,
        }))

        setToasts(newToasts)

        // Send browser notifications
        todaysBirthdays.forEach((student, index) => {
          const age = calculateAge(student.dateOfBirth)
          setTimeout(() => {
            if ('Notification' in window && Notification.permission === 'granted') {
              new Notification('🎉 Birthday Reminder!', {
                body: `Happy Birthday, ${student.name}! They're turning ${age} today!`,
                icon: '🎂',
                badge: '🎉',
                tag: `birthday-${student.name}`,
                requireInteraction: true,
              })
            }
          }, index * 500) // Stagger notifications
        })
      }

      setBirthdaysChecked(true)
    }
  }, [students, birthdaysChecked])

  const removeToast = (id) => {
    setToasts(toasts.filter(toast => toast.id !== id))
  }

  return (
    <div className="birthday-reminder">
      {toasts.map(toast => (
        <Toast
          key={toast.id}
          type="birthday"
          duration={toast.duration}
          message={`🎉 Happy Birthday, ${toast.student}! You're turning ${toast.age} today!`}
          onClose={() => removeToast(toast.id)}
        />
      ))}
    </div>
  )
}

export default BirthdayReminder
