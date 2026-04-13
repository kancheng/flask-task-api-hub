const BASE = import.meta.env.VITE_API_BASE || "http://127.0.0.1:5000/api";

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options,
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json.success === false) {
    throw new Error(json.message || res.statusText || "Request failed");
  }
  return json;
}

export const api = {
  stats: () => request("/tasks/stats"),
  listTasks: (params = {}) => {
    const q = new URLSearchParams();
    if (params.status) q.set("status", params.status);
    if (params.priority) q.set("priority", params.priority);
    if (params.category_id != null && params.category_id !== "")
      q.set("category_id", String(params.category_id));
    const s = q.toString();
    return request(`/tasks${s ? `?${s}` : ""}`);
  },
  getTask: (id) => request(`/tasks/${id}`),
  createTask: (body) =>
    request("/tasks", { method: "POST", body: JSON.stringify(body) }),
  updateTask: (id, body) =>
    request(`/tasks/${id}`, { method: "PUT", body: JSON.stringify(body) }),
  deleteTask: (id) => request(`/tasks/${id}`, { method: "DELETE" }),

  listCategories: () => request("/categories"),
  createCategory: (name) =>
    request("/categories", { method: "POST", body: JSON.stringify({ name }) }),
  updateCategory: (id, name) =>
    request(`/categories/${id}`, {
      method: "PUT",
      body: JSON.stringify({ name }),
    }),
  deleteCategory: (id) =>
    request(`/categories/${id}`, { method: "DELETE" }),
};
