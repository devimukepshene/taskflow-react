
import { useState } from "react";

function TaskModal({ isOpen, onClose, onSave, editTask }) {

  const [title, setTitle] = useState(() => editTask?.title || "");
  const [description, setDescription] = useState(() => editTask?.description || "");
  const [priority, setPriority] = useState(() => editTask?.priority || "Medium");
  const [status, setStatus] = useState(() => editTask?.status || "todo");
  const [dueDate, setDueDate] = useState(() => editTask?.dueDate || "");

  if (!isOpen) return null;

  function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim()) {
      alert("Task title is required");
      return;
    }

    onSave({
      id: editTask ? editTask.id : Date.now(),
      title: title.trim(),
      description: description.trim(),
      priority,
      status,
      dueDate
    });

    onClose();
  }

  return (
    <div className="modal-overlay">
      <div className="task-modal">

        <div className="modal-header">
          <div>
            <h2>{editTask ? "Edit Task" : "Create New Task"}</h2>
            <p>Organize your work and track your progress.</p>
          </div>

          <button type="button" onClick={onClose}>×</button>
        </div>

        <form onSubmit={handleSubmit}>

          <label>Task Title</label>
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Enter task title"
            required
          />

          <label>Description</label>
          <textarea
            value={description}
            onChange={e => setDescription(e.target.value)}
            placeholder="Describe your task..."
          />

          <div className="modal-field-row">

            <div className="modal-field">
              <label>Priority</label>
              <select
                value={priority}
                onChange={e => setPriority(e.target.value)}
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>

            <div className="modal-field">
              <label>Status</label>
              <select
                value={status}
                onChange={e => setStatus(e.target.value)}
              >
                <option value="todo">To Do</option>
                <option value="progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>

          </div>

          <label>Due Date</label>
          <input
            type="date"
            value={dueDate}
            onChange={e => setDueDate(e.target.value)}
          />

          <div className="modal-actions">
            <button
              type="button"
              className="cancel-modal-btn"
              onClick={onClose}
            >
              Cancel
            </button>

            <button type="submit" className="save-modal-btn">
              {editTask ? "Update Task" : "Create Task"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default TaskModal;
