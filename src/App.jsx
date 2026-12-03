
import { useState } from "react";
import Header from "./assets/Components/SHeader.jsx";
import Sidebar from "./assets/Components/SSidebar.jsx";
import KanbanBoard from "./pages/Kanbanboard.jsx";
import "../src/assets/styles/global.css";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activePage, setActivePage] = useState("dashboard");
const [totalTaskCount, setTotalTaskCount] = useState(0);
  return (
    <div>
      <Header
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <div className="layout">
        <Sidebar
  activePage={activePage}
  onNavigate={setActivePage}
  totalTaskCount={totalTaskCount}
/>
        <main className="main-content">
<h1>
  {activePage === "dashboard" && "Dashboard"}
  {activePage === "tasks" && "My Tasks"}
  {activePage === "kanban" && "Kanban Board"}
  {activePage === "settings" && "Settings"}
</h1>   
<p className="page-subtitle">
  {activePage === "dashboard" && "Track your productivity and project progress."}
  {activePage === "tasks" && "View and manage all your tasks."}
  {activePage === "kanban" && "Organize your work across different stages."}
  {activePage === "settings" && "Manage your TaskFlow workspace."}
</p>      
<KanbanBoard
  searchTerm={searchTerm}
  activePage={activePage}
  setTotalTaskCount={setTotalTaskCount}
/>
        </main>
      </div>
    </div>
  );
}

export default App;
