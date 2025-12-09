function FilterBar({ searchTerm, onSearchChange, priorityFilter, onPriorityChange, tagFilter, onTagChange }) {
  return (
    <div className="taskflow-filter-bar">
      <div className="taskflow-search">
        <input
          type="text"
          placeholder="Search tasks..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="taskflow-search-input"
        />
      </div>

      <div className="taskflow-filters">
        <select
          value={priorityFilter}
          onChange={(e) => onPriorityChange(e.target.value)}
          className="taskflow-filter-select"
        >
          <option value="All">All Priorities</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>

        <select
          value={tagFilter}
          onChange={(e) => onTagChange(e.target.value)}
          className="taskflow-filter-select"
        >
          <option value="All">All Tags</option>
          <option value="Frontend">Frontend</option>
          <option value="Backend">Backend</option>
          <option value="Bug">Bug</option>
          <option value="Feature">Feature</option>
        </select>
      </div>
    </div>
  )
}

export default FilterBar
