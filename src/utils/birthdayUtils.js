/**
 * Check if today is a student's birthday
 * @param {string} dateOfBirth - Date of birth in YYYY-MM-DD format
 * @param {Date} today - Today's date (default: new Date())
 * @returns {boolean} True if today is the birthday
 */
export function isBirthdayToday(dateOfBirth, today = new Date()) {
  try {
    const dob = new Date(dateOfBirth)
    const dobMonth = dob.getMonth()
    const dobDate = dob.getDate()

    const todayMonth = today.getMonth()
    const todayDate = today.getDate()

    return dobMonth === todayMonth && dobDate === todayDate
  } catch (error) {
    console.error('Invalid date format:', dateOfBirth, error)
    return false
  }
}

/**
 * Get all students with birthdays today
 * @param {Array} students - Array of student objects with dateOfBirth property
 * @param {Date} today - Today's date (default: new Date())
 * @returns {Array} Array of students with birthdays today
 */
export function getStudentsWithBirthdayToday(students, today = new Date()) {
  return students.filter(student => isBirthdayToday(student.dateOfBirth, today))
}

/**
 * Calculate age from date of birth
 * @param {string} dateOfBirth - Date of birth in YYYY-MM-DD format
 * @param {Date} today - Today's date (default: new Date())
 * @returns {number} Age in years
 */
export function calculateAge(dateOfBirth, today = new Date()) {
  const dob = new Date(dateOfBirth)
  let age = today.getFullYear() - dob.getFullYear()
  const monthDiff = today.getMonth() - dob.getMonth()

  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
    age--
  }

  return age
}

/**
 * Format a date of birth for display
 * @param {string} dateOfBirth - Date of birth in YYYY-MM-DD format
 * @returns {string} Formatted date string (e.g., "January 15")
 */
export function formatBirthday(dateOfBirth) {
  try {
    const date = new Date(dateOfBirth)
    return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })
  } catch (error) {
    console.error('Invalid date format:', dateOfBirth, error)
    return dateOfBirth
  }
}
