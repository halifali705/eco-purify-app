import React from 'react'
import { daysUntil, statusColor, statusBg } from '../utils/helpers'

export default function Customers({ customers, search, setSearch, setModal }) {
  const filtered = customers.filter(c =>
    !search ||
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.phone.includes(search) ||
    c.area.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="page">
      <div className="search-wrap">
        <span className="search-icon">🔍</span>
        <input
          className="search-input"
          placeholder="Search name, phone or area…"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <div className="section-hdr">
        <div className="section-title">Customer List</div>
        <span className="badge" style={{ background: "#dbeafe", color: "#1d4ed8" }}>
          {customers.length}
        </span>
      </div>

      {filtered.map(c => {
        const amcDays = daysUntil(c.amcEnd)
        return (
          <div
            key={c.id}
            className="card"
            style={{ borderLeftColor: statusColor(c.status) }}
            onClick={() => setModal({ type: "customerDetail", data: c })}
          >
            <div className="card-top">
              <div>
                <div className="card-name">{c.name}</div>
                <div className="card-sub">{c.id} · {c.area}</div>
              </div>
              <span className="status-pill" style={{ background: statusBg(c.status), color: statusColor(c.status) }}>
                {c.status}
              </span>
            </div>
            <div className="card-meta">
              <span className="chip" style={{ background: "#f0fdf4", color: "#166534" }}>
                🚰 {c.filter}
              </span>
              <span className="chip" style={{ background: "#eff6ff", color: "#1d4ed8" }}>
                ⏱ {c.interval}mo
              </span>
              <span className="chip" style={{ background: "#f1f5f9", color: "#475569" }}>
                📞 {c.phone}
              </span>
            </div>
            <div className="divider" />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 11, color: "#64748b" }}>
                AMC ends: <b>{c.amcEnd}</b>
              </span>
              {amcDays !== null && amcDays <= 30 && amcDays >= 0 && (
                <span className="chip" style={{ background: "#fff7ed", color: "#c2410c", fontSize: 10 }}>
                  ⚠️ Expires in {amcDays}d
                </span>
              )}
              {amcDays !== null && amcDays < 0 && (
                <span className="chip" style={{ background: "#fee2e2", color: "#dc2626", fontSize: 10 }}>
                  ❌ Expired
                </span>
              )}
              <span style={{ fontSize: 12, fontWeight: 700, color: "#0d9488" }}>
                ₹{c.amcAmount.toLocaleString("en-IN")}
              </span>
            </div>
          </div>
        )
      })}

      {filtered.length === 0 && (
        <div className="empty">
          <div className="eicon">👤</div>
          <p>No customers found</p>
        </div>
      )}
    </div>
  )
}
