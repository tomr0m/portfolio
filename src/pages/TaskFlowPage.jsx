import { useState, useEffect } from 'react'
import TaskCard from '../components/taskflow/TaskCard'
import TaskModal from '../components/taskflow/TaskModal'
import FilterBar from '../components/taskflow/FilterBar'
import TaskCalendar from '../components/taskflow/TaskCalendar'
import DeleteConfirmModal from '../components/taskflow/DeleteConfirmModal'

const INITIAL_TASKS = [
  {
    id: '1',
    title: 'Design new landing page',
    description: 'Create mockups and wireframes for the new company landing page with modern design patterns',
    priority: 'High',
    tag: 'Frontend',
    status: 'todo',
    dueDate: '2025-12-15'
  },
  {
    id: '2',
    title: 'Fix authentication bug',
    description: 'Users are experiencing session timeouts. Need to investigate token refresh logic',
    priority: 'High',
    tag: 'Bug',
    status: 'inprogress',
    dueDate: '2025-12-12'
  },
  {
    id: '3',
    title: 'Implement user dashboard',
    description: 'Build the main user dashboard with charts and statistics',
    priority: 'Medium',
    tag: 'Frontend',
    status: 'inprogress',
    dueDate: '2025-12-20'
  },
  {
    id: '4',
    title: 'API rate limiting',
    description: 'Add rate limiting to prevent API abuse and improve security',
    priority: 'Medium',
    tag: 'Backend',
    status: 'todo',
    dueDate: '2025-12-18'
  },
  {
    id: '5',
    title: 'Database optimization',
    description: 'Optimize slow queries and add proper indexes to improve performance',
    priority: 'Low',
    tag: 'Backend',
    status: 'done',
    dueDate: '2025-12-08'
  },
  {
    id: '6',
    title: 'Add dark mode toggle',
    description: 'Implement dark mode feature with user preference persistence',
    priority: 'Low',
    tag: 'Feature',
    status: 'done',
    dueDate: '2025-12-10'
  }
]

function TaskFlowPage() {
  const [tasks, setTasks] = useState([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [draggedTask, setDraggedTask] = useState(null)
  const [viewMode, setViewMode] = useState('board') // 'board' or 'calendar'

  // Delete confirmation state
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
  const [deleteTargetTaskId, setDeleteTargetTaskId] = useState(null)
  const [deleteTargetTaskTitle, setDeleteTargetTaskTitle] = useState(null)

  // Filters
  const [searchTerm, setSearchTerm] = useState('')
  const [priorityFilter, setPriorityFilter] = useState('All')
  const [tagFilter, setTagFilter] = useState('All')

  // Load tasks from localStorage or use initial tasks
  useEffect(() => {
    const savedTasks = localStorage.getItem('taskflow_tasks')
    if (savedTasks) {
      const parsed = JSON.parse(savedTasks)
      // Ensure all tasks have dueDate field (handle legacy data)
      const tasksWithDueDate = parsed.map(task => ({
        ...task,
        dueDate: task.dueDate || ''
      }))
      setTasks(tasksWithDueDate)
    } else {
      setTasks(INITIAL_TASKS)
    }
  }, [])

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    if (tasks.length > 0) {
      localStorage.setItem('taskflow_tasks', JSON.stringify(tasks))
    }
  }, [tasks])

  const handleNewTask = () => {
    setEditingTask(null)
    setIsModalOpen(true)
  }

  const handleEditTask = (task) => {
    setEditingTask(task)
    setIsModalOpen(true)
  }

  const handleSaveTask = (formData) => {
    if (editingTask) {
      // Update existing task
      setTasks(prev => prev.map(task =>
        task.id === editingTask.id
          ? { ...task, ...formData }
          : task
      ))
    } else {
      // Create new task
      const newTask = {
        id: Date.now().toString(),
        ...formData,
        status: 'todo'
      }
      setTasks(prev => [...prev, newTask])
    }
  }

  const handleRequestDelete = (taskId, taskTitle) => {
    setDeleteTargetTaskId(taskId)
    setDeleteTargetTaskTitle(taskTitle)
    setIsDeleteModalOpen(true)
  }

  const handleConfirmDelete = () => {
    if (deleteTargetTaskId) {
      setTasks(prev => prev.filter(task => task.id !== deleteTargetTaskId))
    }
    handleCancelDelete()
  }

  const handleCancelDelete = () => {
    setIsDeleteModalOpen(false)
    setDeleteTargetTaskId(null)
    setDeleteTargetTaskTitle(null)
  }

  const handleDragStart = (e, task) => {
    setDraggedTask(task)
    e.dataTransfer.effectAllowed = 'move'
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
  }

  const handleDrop = (e, newStatus) => {
    e.preventDefault()
    if (draggedTask) {
      setTasks(prev => prev.map(task =>
        task.id === draggedTask.id
          ? { ...task, status: newStatus }
          : task
      ))
      setDraggedTask(null)
    }
  }

  // Filter tasks
  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          task.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesPriority = priorityFilter === 'All' || task.priority === priorityFilter
    const matchesTag = tagFilter === 'All' || task.tag === tagFilter
    return matchesSearch && matchesPriority && matchesTag
  })

  const todoTasks = filteredTasks.filter(task => task.status === 'todo')
  const inProgressTasks = filteredTasks.filter(task => task.status === 'inprogress')
  const doneTasks = filteredTasks.filter(task => task.status === 'done')

  return (
    <div className="taskflow-page">
      <div className="taskflow-header">
        <div>
          <h1 className="taskflow-title">TaskFlow</h1>
          <p className="taskflow-subtitle">A business-style task management dashboard built with React</p>
        </div>
        <div className="taskflow-header-actions">
          <div className="taskflow-view-toggle">
            <button
              className={`taskflow-view-btn ${viewMode === 'board' ? 'active' : ''}`}
              onClick={() => setViewMode('board')}
            >
              Board
            </button>
            <button
              className={`taskflow-view-btn ${viewMode === 'calendar' ? 'active' : ''}`}
              onClick={() => setViewMode('calendar')}
            >
              Calendar
            </button>
          </div>
          <button className="taskflow-btn taskflow-btn-primary" onClick={handleNewTask}>
            + New Task
          </button>
        </div>
      </div>

      <FilterBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        priorityFilter={priorityFilter}
        onPriorityChange={setPriorityFilter}
        tagFilter={tagFilter}
        onTagChange={setTagFilter}
      />

{viewMode === 'board' ? (
        <div className="taskflow-board">
          <div
            className="taskflow-column"
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, 'todo')}
          >
            <div className="taskflow-column-header">
              <h2>To Do</h2>
              <span className="taskflow-count">{todoTasks.length}</span>
            </div>
            <div className="taskflow-column-content">
              {todoTasks.map(task => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onEdit={handleEditTask}
                  onDelete={handleRequestDelete}
                  onDragStart={handleDragStart}
                />
              ))}
            </div>
          </div>

          <div
            className="taskflow-column"
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, 'inprogress')}
          >
            <div className="taskflow-column-header">
              <h2>In Progress</h2>
              <span className="taskflow-count">{inProgressTasks.length}</span>
            </div>
            <div className="taskflow-column-content">
              {inProgressTasks.map(task => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onEdit={handleEditTask}
                  onDelete={handleRequestDelete}
                  onDragStart={handleDragStart}
                />
              ))}
            </div>
          </div>

          <div
            className="taskflow-column"
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, 'done')}
          >
            <div className="taskflow-column-header">
              <h2>Done</h2>
              <span className="taskflow-count">{doneTasks.length}</span>
            </div>
            <div className="taskflow-column-content">
              {doneTasks.map(task => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onEdit={handleEditTask}
                  onDelete={handleRequestDelete}
                  onDragStart={handleDragStart}
                />
              ))}
            </div>
          </div>
        </div>
      ) : (
        <TaskCalendar
          tasks={filteredTasks}
          onEditTask={handleEditTask}
        />
      )}

      <TaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveTask}
        task={editingTask}
      />

      <DeleteConfirmModal
        isOpen={isDeleteModalOpen}
        taskTitle={deleteTargetTaskTitle}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
    </div>
  )
}

export default TaskFlowPage
