import React from 'react'
import { daysUntil, statusColor, statusBg } from '../utils/helpers'

export default function Services({ services, search, setSearch, setModal }) {
  const filtered = services.filter(s =>
    !search ||
    s.custName.toLowerCase().includes(search.toLowerCase()) ||
    s.area.toLowerCase().includes(search.toLowerCase()) ||
    s.status.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="page">
      <div className="search-wrap">
        <span className="search-icon">🔍</span>
        <input
          className="search-input"
          placeholder="Search customer or area…"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {/* Filter pills */}
      <div style={{ display: "flex", gap: 6, marginBottom: 12, overflowX: "auto", paddingBottom: 4 }}>
        {["All", "Overdue", "Due Today", "Scheduled", "Completed"].map(f => (
          <button
            key={f}
            onClick={() => setSearch(f === "All" ? "" : f)}
            style={{
              background: search === f ? "#1a4a7a" : "#fff",
              color: search === f ? "#fff" : "#475569",
              border: "none",
              borderRadius: 20,
              padding: "6px 14px",
              fontSize: 12,
              fontWeight: 700,
              whiteSpace: "nowrap",
              cursor: "pointer",
              boxShadow: "0 2px 6px rgba(0,0,0,.08)",
              fontFamily: "inherit",
            }}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="section-hdr">
        <div className="section-title">All Services</div>
        <span className="badge" style={{ background: "#dbeafe", color: "#1d4ed8" }}>
          {services.length}
        </span>
      </div>

      {filtered.map(s => {
        const days = daysUntil(s.dueDate)
        return (
          <div
            key={s.id}
            className="card"
            style={{ borderLeftColor: statusColor(s.status) }}
            onClick={() => setModal({ type: "serviceDetail", data: s })}
          >
            <div className="card-top">
              <div>
                <div className="card-name">{s.custName}</div>
                <div className="card-sub">{s.type} · {s.area}</div>
              </div>
              <span className="status-pill" style={{ background: statusBg(s.status), color: statusColor(s.status) }}>
                {s.status}
              </span>
            </div>
            <div className="card-meta">
              <span className="chip" style={{ background: "#f1f5f9", color: "#475569" }}>
                📅 {s.dueDate || "—"}
              </span>
              <span className="tech-tag">👷 {s.tech}</span>
              {days !== null && days < 0 && (
                <span className="chip" style={{ background: "#fee2e2", color: "#ef4444" }}>
                  {Math.abs(days)}d overdue
                </span>
              )}
              {days !== null && days >= 0 && days <= 7 && s.status !== "Completed" && (
                <span className="chip" style={{ background: "#fed7aa", color: "#ea580c" }}>
                  in {days}d
                </span>
              )}
            </div>
            {s.notes && (
              <div style={{ marginTop: 8, fontSize: 12, color: "#64748b" }}>📝 {s.notes}</div>
            )}
          </div>
        )
      })}

      {filtered.length === 0 && (
        <div className="empty">
          <div className="eicon">🔧</div>
          <p>No services found</p>
        </div>
      )}
    </div>
  )
}
