
import { useState, useEffect } from "react";
import TaskCard from "../assets/Components/Taskcard";
import TaskModal from "../assets/Components/TaskModal";

function KanbanBoard({ searchTerm, activePage, setTotalTaskCount }) {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("taskflow-tasks");

    if (savedTasks) {
      return JSON.parse(savedTasks);
    }

    return [
      {
        id: 1,
        title: "Create Login Page",
        description: "Build responsive login UI",
        priority: "High",
        status: "todo"
      },
      {
        id: 2,
        title: "Design Registration Page",
        description: "Create registration form",
        priority: "Medium",
        status: "todo"
      },
      {
        id: 3,
        title: "Create Forgot Password UI",
        description: "Design password recovery page",
        priority: "Low",
        status: "todo"
      },
      {
        id: 4,
        title: "Develop Dashboard",
        description: "Create dashboard layout",
        priority: "High",
        status: "progress"
      },
      {
        id: 5,
        title: "Integrate REST API",
        description: "Connect frontend with API endpoints",
        priority: "High",
        status: "progress"
      },
      {
        id: 6,
        title: "Build Sidebar Navigation",
        description: "Create responsive sidebar",
        priority: "Medium",
        status: "progress"
      },
      {
        id: 7,
        title: "Create Task Modal",
        description: "Implement add and edit modal",
        priority: "Medium",
        status: "progress"
      },
      {
        id: 8,
        title: "Setup React Project",
        description: "Initialize Vite project",
        priority: "Low",
        status: "completed"
      },
      {
        id: 9,
        title: "Design Header Component",
        description: "Create TaskFlow header",
        priority: "Medium",
        status: "completed"
      },
      {
        id: 10,
        title: "Implement Search Feature",
        description: "Add live task search",
        priority: "High",
        status: "completed"
      },
      {
        id: 11,
        title: "Add Priority Filter",
        description: "Filter tasks by priority",
        priority: "Medium",
        status: "completed"
      },
      {
        id: 12,
        title: "Fix Responsive Layout",
        description: "Optimize layout for mobile devices",
        priority: "High",
        status: "completed"
      }
    ];
  });
 useEffect(() => {
  localStorage.setItem(
    "taskflow-tasks",
    JSON.stringify(tasks)
  );

  setTotalTaskCount(tasks.length);

}, [tasks, setTotalTaskCount]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editTask, setEditTask] = useState(null);
  const [priorityFilter, setPriorityFilter] = useState("All");

  function openAddModal() {
    setEditTask(null);
    setIsModalOpen(true);
  }

  function openEditModal(task) {
    setEditTask(task);
    setIsModalOpen(true);
  }

  function saveTask(taskData) {
    if (editTask) {
      setTasks(prevTasks =>
        prevTasks.map(task =>
          task.id === editTask.id ? taskData : task
        )
      );
    } else {
      setTasks(prevTasks => [...prevTasks, taskData]);
    }

    setIsModalOpen(false);
    setEditTask(null);
  }

  function deleteTask(id) {
    setTasks(prevTasks =>
      prevTasks.filter(task => task.id !== id)
    );
  }
  function clearBoard() {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete all tasks?"
    );

    if (confirmDelete) {
      setTasks([]);
    }
  }
  function updateStatus(id, status) {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === id
          ? { ...task, status: status }
          : task
      )
    );
  }
  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesPriority =
      priorityFilter === "All" ||
      task.priority === priorityFilter;

    return matchesSearch && matchesPriority;
  });
  const totalTasks = tasks.length;

  const todoTasks = tasks.filter(
    task => task.status === "todo"
  ).length;

  const progressTasks = tasks.filter(
    task => task.status === "progress"
  ).length;

  const completedTasks = tasks.filter(
    task => task.status === "completed"
  ).length;

  const highPriorityTasks = tasks.filter(
    task => task.priority === "High"
  ).length;

  const completionPercentage = totalTasks === 0
    ? 0
    : Math.round((completedTasks / totalTasks) * 100);
  return (
    <div>
{activePage === "dashboard" && (
  <div className="dashboard-view">

    <div className="dashboard-summary">

      <div className="summary-card">
        <div className="summary-icon total-icon">▦</div>
        <h3>Total Tasks</h3>
        <h2>{totalTasks}</h2>
        <p>All tasks in your workspace</p>
      </div>

      <div className="summary-card">
        <div className="summary-icon todo-icon">☷</div>
        <h3>To Do</h3>
        <h2>{todoTasks}</h2>
        <p>Tasks waiting to start</p>
      </div>

      <div className="summary-card">
        <div className="summary-icon progress-icon">◷</div>
        <h3>In Progress</h3>
        <h2>{progressTasks}</h2>
        <p>Currently being worked on</p>
      </div>

      <div className="summary-card">
        <div className="summary-icon completed-icon">✓</div>
        <h3>Completed</h3>
        <h2>{completedTasks}</h2>
        <p>Successfully completed</p>
      </div>

      <div className="summary-card">
        <div className="summary-icon high-icon">!</div>
        <h3>High Priority</h3>
        <h2>{highPriorityTasks}</h2>
        <p>Tasks requiring attention</p>
      </div>

      <div className="summary-card">
        <div className="summary-icon completion-icon">%</div>
        <h3>Completion Rate</h3>
        <h2>{completionPercentage}%</h2>
        <p>Overall task completion</p>
      </div>

    </div>

    <div className="progress-section">

      <div className="progress-header">
        <h3>Overall Task Progress</h3>
        <span>{completionPercentage}%</span>
      </div>

      <div className="progress-track">
        <div
          className="progress-fill"
          style={{ width: `${completionPercentage}%` }}
        ></div>
      </div>

      <p>
        {completedTasks} out of {totalTasks} tasks completed
      </p>

    </div>

  </div>
)}
{activePage === "tasks" && (
  <div className="my-tasks-view">
    <h2>My Tasks</h2>
    <p>All your tasks in one place.</p>

    {filteredTasks.length === 0 ? (
      <p>No tasks found.</p>
    ) : (
      filteredTasks.map(task => (
        <TaskCard
          key={task.id}
          task={task}
          onDelete={deleteTask}
          onStatusChange={updateStatus}
          onEdit={openEditModal}
        />
      ))
    )}
  </div>
)}{activePage === "settings" && (
  <div className="settings-view">
    <h2>Settings</h2>
    <p>Manage your TaskFlow workspace.</p>

    <div className="settings-card">
      <h3>Application</h3>
      <p>App Name: TaskFlow</p>
      <p>Project: Personal Task Management</p>
      <p>Total Saved Tasks: {totalTasks}</p>
    </div>

    <div className="settings-card">
      <h3>Data Management</h3>
      <p>Your tasks are saved in browser Local Storage.</p>

      <button
        className="clear-board-btn"
        onClick={clearBoard}
      >
        Clear All Tasks
      </button>
    </div>
  </div>
)}
      {activePage === "kanban" && (
        <>
          <div className="task-input">

            <button onClick={openAddModal}>
              + Add New Task
            </button>

            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
            >
              <option value="All">All Priorities</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
            <button
              className="clear-board-btn"
              onClick={clearBoard}
            >
              Clear Board
            </button>
          </div>

          <div className="kanban-board">

            {[
              { id: "todo", title: "To Do" },
              { id: "progress", title: "In Progress" },
              { id: "completed", title: "Completed" }
            ].map(column => (

              <div className="kanban-column" key={column.id}>

                <h2>
                  {column.title} (
                  {filteredTasks.filter(task => task.status === column.id).length}
                  )
                </h2>

                {filteredTasks
                  .filter(task => task.status === column.id)
                  .map(task => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      onDelete={deleteTask}
                      onStatusChange={updateStatus}
                      onEdit={openEditModal}
                    />
                  ))}

              </div>

            ))}

          </div>
        </>
      )}

      <TaskModal
        key={editTask?.id ?? "new-task"}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={saveTask}
        editTask={editTask}
      />
      

    </div>
  );
}

export default KanbanBoard;
