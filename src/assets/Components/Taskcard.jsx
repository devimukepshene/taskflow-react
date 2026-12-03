
function TaskCard({ task, onDelete, onStatusChange, onEdit }) {
  const today = new Date().toISOString().split("T")[0];

  let dueDateStatus = "";

  if (task.dueDate) {
    if (task.dueDate < today) {
      dueDateStatus = "Overdue";
    } else if (task.dueDate === today) {
      dueDateStatus = "Due Today";
    } else {
      dueDateStatus = "Upcoming";
    }
  }

  return (
    <div className="task-card">

      <div className="task-card-header">
        <h3>{task.title}</h3>

        <span className={`priority ${task.priority.toLowerCase()}`}>
          {task.priority}
        </span>
      </div>

      <p className="task-description">
        {task.description || "No description provided."}
      </p>

      {task.dueDate && (
        <div className={`task-due-date ${dueDateStatus.toLowerCase().replace(" ", "-")}`}>
          <span>📅 {task.dueDate}</span>
          <span className="due-status">{dueDateStatus}</span>
        </div>
      )}

      <div className="task-card-footer">

        <select
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value)}
        >
          <option value="todo">To Do</option>
          <option value="progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>

        <div className="task-actions">
          <button
            className="edit-btn"
            onClick={() => onEdit(task)}
          >
            ✎ Edit
          </button>

          <button
            className="delete-btn"
            onClick={() => onDelete(task.id)}
          >
            × Delete
          </button>
        </div>

      </div>

    </div>
  );
}

export default TaskCard;
