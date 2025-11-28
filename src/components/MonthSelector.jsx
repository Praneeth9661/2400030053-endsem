import './MonthSelector.css'

function MonthSelector({ selectedMonth, onMonthChange }) {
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

  return (
    <div className="month-selector-container">
      <h2>Select Month to View Birthdays</h2>
      <div className="month-grid">
        {months.map((month) => (
          <button
            key={month.value}
            className={`month-btn ${selectedMonth === month.value ? 'active' : ''}`}
            onClick={() => onMonthChange(month.value)}
          >
            {month.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export default MonthSelector
