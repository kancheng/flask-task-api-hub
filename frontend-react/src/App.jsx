import { NavLink, Route, Routes } from "react-router-dom";
import CategoryList from "./pages/CategoryList.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import TaskForm from "./pages/TaskForm.jsx";
import TaskList from "./pages/TaskList.jsx";

const navClass = ({ isActive }) => (isActive ? "active" : undefined);

export default function App() {
  return (
    <div className="layout">
      <header className="header">
        <strong className="brand">DevTask Hub</strong>
        <nav className="nav">
          <NavLink to="/" end className={navClass}>
            儀表板
          </NavLink>
          <NavLink to="/tasks" className={navClass}>
            任務列表
          </NavLink>
          <NavLink to="/tasks/new" className={navClass}>
            新增任務
          </NavLink>
          <NavLink to="/categories" className={navClass}>
            分類管理
          </NavLink>
        </nav>
      </header>
      <main className="main">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/tasks" element={<TaskList />} />
          <Route path="/tasks/new" element={<TaskForm />} />
          <Route path="/tasks/:id/edit" element={<TaskForm />} />
          <Route path="/categories" element={<CategoryList />} />
        </Routes>
      </main>
    </div>
  );
}
