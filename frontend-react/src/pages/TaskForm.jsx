import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { api } from "../api.js";

export default function TaskForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = useMemo(() => !!id, [id]);

  const [categories, setCategories] = useState([]);
  const [error, setError] = useState("");
  const [msg, setMsg] = useState("");
  const [form, setForm] = useState({
    title: "",
    description: "",
    category_id: "",
    priority: "medium",
    status: "pending",
    due_date: "",
  });

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const c = await api.listCategories();
        if (cancelled) return;
        setCategories(c.data || []);
        if (isEdit) {
          const r = await api.getTask(id);
          const t = r.data;
          setForm({
            title: t.title || "",
            description: t.description || "",
            category_id: t.category_id != null ? String(t.category_id) : "",
            priority: t.priority || "medium",
            status: t.status || "pending",
            due_date: t.due_date || "",
          });
        }
      } catch (e) {
        if (!cancelled) setError(e.message || String(e));
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [id, isEdit]);

  function bodyFromForm() {
    return {
      title: form.title.trim(),
      description: form.description.trim() || null,
      category_id: form.category_id ? Number(form.category_id) : null,
      priority: form.priority,
      status: form.status,
      due_date: form.due_date || null,
    };
  }

  async function submit(e) {
    e.preventDefault();
    setError("");
    setMsg("");
    try {
      if (isEdit) {
        await api.updateTask(id, bodyFromForm());
        setMsg("已更新");
      } else {
        await api.createTask(bodyFromForm());
        setMsg("已建立");
      }
      setTimeout(() => navigate("/tasks"), 600);
    } catch (err) {
      setError(err.message || String(err));
    }
  }

  return (
    <div>
      <h1>{isEdit ? "編輯任務" : "新增任務"}</h1>
      {msg ? <div className="msg msg-ok">{msg}</div> : null}
      {error ? <div className="msg msg-err">{error}</div> : null}
      <form className="card" onSubmit={submit}>
        <div
          className="row"
          style={{ flexDirection: "column", alignItems: "stretch" }}
        >
          <label>
            任務名稱
            <input
              required
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
            />
          </label>
          <label>
            描述
            <textarea
              value={form.description}
              onChange={(e) =>
                setForm((f) => ({ ...f, description: e.target.value }))
              }
            />
          </label>
          <label>
            分類
            <select
              value={form.category_id}
              onChange={(e) =>
                setForm((f) => ({ ...f, category_id: e.target.value }))
              }
            >
              <option value="">（無）</option>
              {categories.map((c) => (
                <option key={c.id} value={String(c.id)}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            優先級
            <select
              value={form.priority}
              onChange={(e) =>
                setForm((f) => ({ ...f, priority: e.target.value }))
              }
            >
              <option value="low">低</option>
              <option value="medium">中</option>
              <option value="high">高</option>
            </select>
          </label>
          <label>
            狀態
            <select
              value={form.status}
              onChange={(e) =>
                setForm((f) => ({ ...f, status: e.target.value }))
              }
            >
              <option value="pending">待處理</option>
              <option value="in_progress">進行中</option>
              <option value="completed">已完成</option>
            </select>
          </label>
          <label>
            截止日期
            <input
              type="date"
              value={form.due_date}
              onChange={(e) =>
                setForm((f) => ({ ...f, due_date: e.target.value }))
              }
            />
          </label>
        </div>
        <button type="submit" className="btn btn-primary">
          儲存
        </button>
        <Link className="btn" to="/tasks" style={{ marginLeft: "0.5rem" }}>
          返回列表
        </Link>
      </form>
    </div>
  );
}
