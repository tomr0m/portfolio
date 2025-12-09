import { useState } from 'react'

function TaskCalendar({ tasks, onEditTask }) {
  const [currentDate, setCurrentDate] = useState(new Date())

  // Get the first and last day of the current month
  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()
  const firstDay = new Date(year, month, 1)
  const lastDay = new Date(year, month + 1, 0)

  // Get day of week for first day (0 = Sunday, 1 = Monday, etc.)
  const firstDayOfWeek = firstDay.getDay()
  const daysInMonth = lastDay.getDate()

  // Month names
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ]

  // Navigate months
  const goToPreviousMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1))
  }

  const goToNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1))
  }

  // Get tasks for a specific date
  const getTasksForDate = (day) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    return tasks.filter(task => task.dueDate === dateStr)
  }

  // Generate calendar grid
  const renderCalendar = () => {
    const days = []

    // Empty cells before first day
    for (let i = 0; i < firstDayOfWeek; i++) {
      days.push(
        <div key={`empty-${i}`} className="calendar-day calendar-day-empty"></div>
      )
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const dayTasks = getTasksForDate(day)
      const isToday =
        day === new Date().getDate() &&
        month === new Date().getMonth() &&
        year === new Date().getFullYear()

      days.push(
        <div
          key={day}
          className={`calendar-day ${isToday ? 'calendar-day-today' : ''}`}
        >
          <div className="calendar-day-number">{day}</div>
          <div className="calendar-day-tasks">
            {dayTasks.map(task => (
              <div
                key={task.id}
                className="calendar-task"
                onClick={() => onEditTask(task)}
                title={task.description}
              >
                <span
                  className="calendar-task-dot"
                  style={{ backgroundColor: getPriorityColor(task.priority) }}
                ></span>
                <span className="calendar-task-title">{task.title}</span>
              </div>
            ))}
          </div>
        </div>
      )
    }

    return days
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High':
        return '#ff4466'
      case 'Medium':
        return '#ffa500'
      case 'Low':
        return '#00ff88'
      default:
        return '#999999'
    }
  }

  return (
    <div className="task-calendar">
      <div className="calendar-header">
        <button
          className="calendar-nav-btn"
          onClick={goToPreviousMonth}
        >
          ‹ Previous
        </button>
        <h2 className="calendar-month-year">
          {monthNames[month]} {year}
        </h2>
        <button
          className="calendar-nav-btn"
          onClick={goToNextMonth}
        >
          Next ›
        </button>
      </div>

      <div className="calendar-weekdays">
        <div className="calendar-weekday">Sun</div>
        <div className="calendar-weekday">Mon</div>
        <div className="calendar-weekday">Tue</div>
        <div className="calendar-weekday">Wed</div>
        <div className="calendar-weekday">Thu</div>
        <div className="calendar-weekday">Fri</div>
        <div className="calendar-weekday">Sat</div>
      </div>

      <div className="calendar-grid">
        {renderCalendar()}
      </div>
    </div>
  )
}

export default TaskCalendar
