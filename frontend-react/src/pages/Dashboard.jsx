import { useEffect, useState } from "react";
import { api } from "../api.js";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const r = await api.stats();
        if (!cancelled) setStats(r.data);
      } catch (e) {
        if (!cancelled) setError(e.message || String(e));
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div>
      <h1>儀表板</h1>
      <p className="hint">任務統計（串接 GET /api/tasks/stats）</p>
      {error ? <div className="msg msg-err">{error}</div> : null}
      {!error && !stats ? <div className="msg">載入中…</div> : null}
      {stats ? (
        <div className="stats">
          <div className="stat">
            <strong>{stats.total}</strong>
            <span>任務總數</span>
          </div>
          <div className="stat">
            <strong>{stats.pending}</strong>
            <span>待處理</span>
          </div>
          <div className="stat">
            <strong>{stats.in_progress}</strong>
            <span>進行中</span>
          </div>
          <div className="stat">
            <strong>{stats.completed}</strong>
            <span>已完成</span>
          </div>
        </div>
      ) : null}
    </div>
  );
}
