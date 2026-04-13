import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api.js";

const labels = {
  low: "低",
  medium: "中",
  high: "高",
  pending: "待處理",
  in_progress: "進行中",
  completed: "已完成",
};

export default function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filters, setFilters] = useState({
    status: "",
    priority: "",
    category_id: "",
  });
  const [error, setError] = useState("");
  const [msg, setMsg] = useState("");

  const load = useCallback(async () => {
    setError("");
    try {
      const [tc, cc] = await Promise.all([
        api.listTasks({
          status: filters.status || undefined,
          priority: filters.priority || undefined,
          category_id: filters.category_id || undefined,
        }),
        api.listCategories(),
      ]);
      setTasks(tc.data || []);
      setCategories(cc.data || []);
    } catch (e) {
      setError(e.message || String(e));
    }
  }, [filters.status, filters.priority, filters.category_id]);

  useEffect(() => {
    load();
  }, [load]);

  async function remove(id) {
    if (!confirm("確定刪除此任務？")) return;
    setMsg("");
    setError("");
    try {
      await api.deleteTask(id);
      setMsg("已刪除");
      await load();
    } catch (e) {
      setError(e.message || String(e));
    }
  }

  return (
    <div>
      <h1>任務列表</h1>
      {msg ? <div className="msg msg-ok">{msg}</div> : null}
      {error ? <div className="msg msg-err">{error}</div> : null}
      <div className="card">
        <h2 style={{ marginTop: 0, fontSize: "1rem" }}>篩選</h2>
        <div className="row">
          <label>
            狀態
            <select
              value={filters.status}
              onChange={(e) =>
                setFilters((f) => ({ ...f, status: e.target.value }))
              }
            >
              <option value="">全部</option>
              <option value="pending">待處理</option>
              <option value="in_progress">進行中</option>
              <option value="completed">已完成</option>
            </select>
          </label>
          <label>
            優先級
            <select
              value={filters.priority}
              onChange={(e) =>
                setFilters((f) => ({ ...f, priority: e.target.value }))
              }
            >
              <option value="">全部</option>
              <option value="low">低</option>
              <option value="medium">中</option>
              <option value="high">高</option>
            </select>
          </label>
          <label>
            分類
            <select
              value={filters.category_id}
              onChange={(e) =>
                setFilters((f) => ({ ...f, category_id: e.target.value }))
              }
            >
              <option value="">全部</option>
              {categories.map((c) => (
                <option key={c.id} value={String(c.id)}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
          <Link className="btn btn-primary" to="/tasks/new">
            新增任務
          </Link>
        </div>
      </div>
      <div className="card" style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>標題</th>
              <th>分類</th>
              <th>優先級</th>
              <th>狀態</th>
              <th>截止日</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((t) => (
              <tr key={t.id}>
                <td>{t.id}</td>
                <td>{t.title}</td>
                <td>{t.category_name || "—"}</td>
                <td>{labels[t.priority] || t.priority}</td>
                <td>{labels[t.status] || t.status}</td>
                <td>{t.due_date || "—"}</td>
                <td>
                  <Link className="btn btn-link" to={`/tasks/${t.id}/edit`}>
                    編輯
                  </Link>
                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={() => remove(t.id)}
                  >
                    刪除
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!tasks.length ? (
          <p style={{ color: "#8b949e", margin: "0.5rem 0 0" }}>尚無任務</p>
        ) : null}
      </div>
    </div>
  );
}
