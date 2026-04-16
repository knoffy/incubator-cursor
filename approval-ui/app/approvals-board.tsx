"use client";

import { useCallback, useEffect, useState } from "react";

type Approval = {
  id: string;
  title: string;
  description: string | null;
  requested_by: string;
  status: string;
  created_at: string;
};

export function ApprovalsBoard() {
  const [items, setItems] = useState<Approval[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const r = await fetch("/api/approvals");
      const data = await r.json();
      if (!r.ok) throw new Error(data.error || r.statusText);
      setItems(data.approvals ?? []);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function resolve(id: string, decision: "approved" | "rejected") {
    setBusy(id);
    setError(null);
    try {
      const r = await fetch("/api/resolve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, decision }),
      });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error || r.statusText);
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Resolve failed");
    } finally {
      setBusy(null);
    }
  }

  if (loading) return <p className="empty">Loading…</p>;
  if (error) return <p className="err">{error}</p>;
  if (items.length === 0)
    return <p className="empty">No pending approvals.</p>;

  return (
    <div>
      {items.map((a) => (
        <div key={a.id} className="card">
          <h2>{a.title}</h2>
          <div className="meta">
            {a.requested_by} · {new Date(a.created_at).toLocaleString()} ·{" "}
            <code>{a.id}</code>
          </div>
          {a.description ? (
            <div className="desc">{a.description}</div>
          ) : null}
          <div className="row">
            <button
              type="button"
              className="btn-ok"
              disabled={busy === a.id}
              onClick={() => void resolve(a.id, "approved")}
            >
              Approve
            </button>
            <button
              type="button"
              className="btn-bad"
              disabled={busy === a.id}
              onClick={() => void resolve(a.id, "rejected")}
            >
              Reject
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
