function TaskCard({ task, onEdit, onDelete, onDragStart }) {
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

  const getTagColor = (tag) => {
    switch (tag) {
      case 'Frontend':
        return '#4488ff'
      case 'Backend':
        return '#aa44ff'
      case 'Bug':
        return '#ff4466'
      case 'Feature':
        return '#00ff88'
      default:
        return '#999999'
    }
  }

  return (
    <div
      className="taskflow-card"
      draggable
      onDragStart={(e) => onDragStart(e, task)}
    >
      <div className="taskflow-card-header">
        <h3 className="taskflow-card-title">{task.title}</h3>
        <div className="taskflow-card-actions">
          <button
            className="taskflow-icon-btn"
            onClick={() => onEdit(task)}
            title="Edit task"
          >
            ✎
          </button>
          <button
            className="taskflow-icon-btn taskflow-delete-btn"
            onClick={() => onDelete(task.id, task.title)}
            title="Delete task"
          >
            ✕
          </button>
        </div>
      </div>

      <div className="taskflow-card-meta">
        <span
          className="taskflow-tag"
          style={{ backgroundColor: getTagColor(task.tag) }}
        >
          {task.tag}
        </span>
        <div className="taskflow-priority">
          <span
            className="taskflow-priority-dot"
            style={{ backgroundColor: getPriorityColor(task.priority) }}
          ></span>
          <span className="taskflow-priority-label">{task.priority}</span>
        </div>
      </div>

      <p className="taskflow-card-description">
        {task.description.length > 80
          ? task.description.substring(0, 80) + '...'
          : task.description}
      </p>
    </div>
  )
}

export default TaskCard
