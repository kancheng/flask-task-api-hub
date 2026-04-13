import { useCallback, useEffect, useState } from "react";
import { api } from "../api.js";

export default function CategoryList() {
  const [list, setList] = useState([]);
  const [error, setError] = useState("");
  const [msg, setMsg] = useState("");
  const [editing, setEditing] = useState(null);
  const [newName, setNewName] = useState("");
  const [editName, setEditName] = useState("");

  const load = useCallback(async () => {
    setError("");
    try {
      const r = await api.listCategories();
      setList(r.data || []);
    } catch (e) {
      setError(e.message || String(e));
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function add() {
    const name = newName.trim();
    if (!name) return;
    setMsg("");
    setError("");
    try {
      await api.createCategory(name);
      setNewName("");
      setMsg("已新增分類");
      await load();
    } catch (e) {
      setError(e.message || String(e));
    }
  }

  async function saveEdit(id) {
    const name = editName.trim();
    if (!name) return;
    setMsg("");
    setError("");
    try {
      await api.updateCategory(id, name);
      setEditing(null);
      setMsg("已更新");
      await load();
    } catch (e) {
      setError(e.message || String(e));
    }
  }

  async function remove(id) {
    if (!confirm("確定刪除此分類？（關聯任務的 category 會設為空）")) return;
    setMsg("");
    setError("");
    try {
      await api.deleteCategory(id);
      setMsg("已刪除");
      await load();
    } catch (e) {
      setError(e.message || String(e));
    }
  }

  return (
    <div>
      <h1>分類管理</h1>
      {msg ? <div className="msg msg-ok">{msg}</div> : null}
      {error ? <div className="msg msg-err">{error}</div> : null}
      <div className="card">
        <h2 style={{ marginTop: 0, fontSize: "1rem" }}>新增分類</h2>
        <div className="row">
          <label>
            名稱
            <input
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && add()}
            />
          </label>
          <button type="button" className="btn btn-primary" onClick={add}>
            新增
          </button>
        </div>
      </div>
      <div className="card" style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>名稱</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            {list.map((c) => (
              <tr key={c.id}>
                <td>{c.id}</td>
                <td>
                  {editing === c.id ? (
                    <input
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      onKeyDown={(e) =>
                        e.key === "Enter" && saveEdit(c.id)
                      }
                    />
                  ) : (
                    c.name
                  )}
                </td>
                <td>
                  {editing === c.id ? (
                    <>
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => saveEdit(c.id)}
                      >
                        儲存
                      </button>
                      <button
                        type="button"
                        className="btn"
                        style={{ marginLeft: "0.35rem" }}
                        onClick={() => setEditing(null)}
                      >
                        取消
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        className="btn btn-link"
                        onClick={() => {
                          setEditing(c.id);
                          setEditName(c.name);
                        }}
                      >
                        編輯
                      </button>
                      <button
                        type="button"
                        className="btn btn-danger"
                        onClick={() => remove(c.id)}
                      >
                        刪除
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
