import { useState, useEffect } from 'react'

function TaskModal({ isOpen, onClose, onSave, task }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'Medium',
    tag: 'Feature',
    dueDate: ''
  })

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title,
        description: task.description,
        priority: task.priority,
        tag: task.tag,
        dueDate: task.dueDate || ''
      })
    } else {
      setFormData({
        title: '',
        description: '',
        priority: 'Medium',
        tag: 'Feature',
        dueDate: ''
      })
    }
  }, [task, isOpen])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.title.trim()) {
      alert('Title is required')
      return
    }
    onSave(formData)
    onClose()
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  if (!isOpen) return null

  return (
    <div className="taskflow-modal-backdrop" onClick={onClose}>
      <div className="taskflow-modal" onClick={(e) => e.stopPropagation()}>
        <div className="taskflow-modal-header">
          <h2>{task ? 'Edit Task' : 'New Task'}</h2>
          <button className="taskflow-modal-close" onClick={onClose}>
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="taskflow-form-group">
            <label htmlFor="title">Title</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter task title"
              className="taskflow-input"
              required
            />
          </div>

          <div className="taskflow-form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter task description"
              className="taskflow-textarea"
              rows="4"
            />
          </div>

          <div className="taskflow-form-row">
            <div className="taskflow-form-group">
              <label htmlFor="priority">Priority</label>
              <select
                id="priority"
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className="taskflow-select"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>

            <div className="taskflow-form-group">
              <label htmlFor="tag">Tag</label>
              <select
                id="tag"
                name="tag"
                value={formData.tag}
                onChange={handleChange}
                className="taskflow-select"
              >
                <option value="Frontend">Frontend</option>
                <option value="Backend">Backend</option>
                <option value="Bug">Bug</option>
                <option value="Feature">Feature</option>
              </select>
            </div>
          </div>

          <div className="taskflow-form-group">
            <label htmlFor="dueDate">Due Date</label>
            <input
              type="date"
              id="dueDate"
              name="dueDate"
              value={formData.dueDate}
              onChange={handleChange}
              className="taskflow-input"
            />
          </div>

          <div className="taskflow-modal-actions">
            <button type="button" onClick={onClose} className="taskflow-btn taskflow-btn-secondary">
              Cancel
            </button>
            <button type="submit" className="taskflow-btn taskflow-btn-primary">
              {task ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default TaskModal
