function DeleteConfirmModal({ isOpen, taskTitle, onConfirm, onCancel }) {
  if (!isOpen) return null

  return (
    <div className="delete-modal-backdrop" onClick={onCancel}>
      <div className="delete-modal" onClick={(e) => e.stopPropagation()}>
        <div className="delete-modal-header">
          <h2>Delete Task</h2>
        </div>

        <div className="delete-modal-body">
          <p className="delete-modal-text">
            Are you sure you want to delete{' '}
            {taskTitle ? (
              <>
                the task <strong className="delete-modal-task-name">"{taskTitle}"</strong>
              </>
            ) : (
              'this task'
            )}
            ? This action cannot be undone.
          </p>
        </div>

        <div className="delete-modal-actions">
          <button
            onClick={onCancel}
            className="taskflow-btn taskflow-btn-secondary"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="taskflow-btn delete-modal-btn-danger"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}

export default DeleteConfirmModal
