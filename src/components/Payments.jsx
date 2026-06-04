import React from 'react'
import { statusColor, statusBg } from '../utils/helpers'

export default function Payments({ payments, search, setSearch, setModal }) {
  const filtered = payments.filter(p =>
    !search ||
    p.custName.toLowerCase().includes(search.toLowerCase()) ||
    p.id.toLowerCase().includes(search.toLowerCase())
  )

  const collected = payments.filter(p => p.status === "Paid").reduce((a, p) => a + p.amount, 0)
  const pending = payments.filter(p => p.status !== "Paid").reduce((a, p) => a + p.balance, 0)

  return (
    <div className="page">
      {/* Summary */}
      <div className="kpi-grid" style={{ marginBottom: 14 }}>
        <div className="kpi-card" style={{ borderLeft: "4px solid #22c55e" }}>
          <div className="kpi-label">✅ Collected</div>
          <div className="kpi-val" style={{ color: "#22c55e", fontSize: 20 }}>
            ₹{collected.toLocaleString("en-IN")}
          </div>
          <div className="kpi-sub">{payments.filter(p => p.status === "Paid").length} invoices</div>
        </div>
        <div className="kpi-card" style={{ borderLeft: "4px solid #ef4444" }}>
          <div className="kpi-label">⏳ Pending</div>
          <div className="kpi-val" style={{ color: "#ef4444", fontSize: 20 }}>
            ₹{pending.toLocaleString("en-IN")}
          </div>
          <div className="kpi-sub">{payments.filter(p => p.status !== "Paid").length} unpaid</div>
        </div>
      </div>

      <div className="search-wrap">
        <span className="search-icon">🔍</span>
        <input
          className="search-input"
          placeholder="Search customer or invoice…"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <div className="section-hdr">
        <div className="section-title">Invoices</div>
        <span className="badge" style={{ background: "#dbeafe", color: "#1d4ed8" }}>
          {payments.length}
        </span>
      </div>

      {filtered.map(p => (
        <div
          key={p.id}
          className="card"
          style={{ borderLeftColor: statusColor(p.status) }}
          onClick={() => setModal({ type: "paymentDetail", data: p })}
        >
          <div className="card-top">
            <div>
              <div className="card-name">{p.custName}</div>
              <div className="card-sub">{p.id} · {p.period}</div>
            </div>
            <span className="status-pill" style={{ background: statusBg(p.status), color: statusColor(p.status) }}>
              {p.status}
            </span>
          </div>
          <div className="card-meta">
            <span className="chip" style={{ background: "#f0fdf4", color: "#166534", fontSize: 12 }}>
              ₹{p.amount.toLocaleString("en-IN")}
            </span>
            {p.balance > 0 && (
              <span className="chip" style={{ background: "#fee2e2", color: "#dc2626" }}>
                Due: ₹{p.balance.toLocaleString("en-IN")}
              </span>
            )}
            {p.mode && (
              <span className="chip" style={{ background: "#eff6ff", color: "#1d4ed8" }}>
                💳 {p.mode}
              </span>
            )}
          </div>
        </div>
      ))}

      {filtered.length === 0 && (
        <div className="empty">
          <div className="eicon">💸</div>
          <p>No invoices found</p>
        </div>
      )}
    </div>
  )
}
