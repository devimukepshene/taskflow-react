
function SSidebar({ activePage, onNavigate, totalTaskCount }) {
  return (
    <aside className="sidebar">

      <h3 className="sidebar-title">WORKSPACE</h3>

      <nav>
        <ul>
          <li className={activePage === "dashboard" ? "active" : ""}>
            <button onClick={() => onNavigate("dashboard")}>
              <span>▦</span>
              Dashboard
            </button>
          </li>

          <li className={activePage === "tasks" ? "active" : ""}>
            <button onClick={() => onNavigate("tasks")}>
              <span>☷</span>
              My Tasks
              <span className="task-count">{totalTaskCount}</span>
            </button>
          </li>

          <li className={activePage === "kanban" ? "active" : ""}>
            <button onClick={() => onNavigate("kanban")}>
              <span>▤</span>
              Kanban Board
            </button>
          </li>

          <li className={activePage === "settings" ? "active" : ""}>
            <button onClick={() => onNavigate("settings")}>
              <span>⚙</span>
              Settings
            </button>
          </li>
        </ul>
      </nav>

      <div className="sidebar-bottom">
        <h3>PROJECT</h3>
        <p>My Kanban Board</p>
      </div>

    </aside>
  );
}

export default SSidebar;
