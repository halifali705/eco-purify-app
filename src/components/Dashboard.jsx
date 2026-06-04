import React from 'react'
import { daysUntil, statusColor, statusBg } from '../utils/helpers'

export default function Dashboard({ customers, services, payments, setModal }) {
  const today = new Date().toISOString().split("T")[0]

  const totalCustomers = customers.length
  const activeAMCs = customers.filter(c => c.status === "Active").length
  const overdueCount = services.filter(s => s.status === "Overdue").length
  const dueSoon = services.filter(s => {
    const d = daysUntil(s.dueDate)
    return d !== null && d >= 0 && d <= 30 && s.status !== "Completed"
  }).length
  const totalRevenue = payments.filter(p => p.status === "Paid").reduce((a, p) => a + p.amount, 0)
  const outstanding = payments.filter(p => p.status !== "Paid").reduce((a, p) => a + p.balance, 0)

  const todayJobs = services.filter(s => s.dueDate === today || s.status === "Overdue")

  return (
    <div className="page">
      {overdueCount > 0 && (
        <div className="overdue-strip">
          <span style={{ fontSize: 22 }}>🚨</span>
          <div>
            <strong>{overdueCount} Overdue Service{overdueCount > 1 ? "s" : ""}</strong>
            <div><span>Immediate attention required</span></div>
          </div>
        </div>
      )}

      {/* KPIs */}
      <div className="kpi-grid">
        {[
          { label: "Total Customers", val: totalCustomers, sub: "Registered", color: "#2563eb" },
          { label: "Active AMCs",     val: activeAMCs,     sub: "Contracts",  color: "#22c55e" },
          { label: "Due This Month",  val: dueSoon,        sub: "Upcoming",   color: "#f59e0b" },
          { label: "Overdue",         val: overdueCount,   sub: "Services",   color: "#ef4444" },
        ].map((k, i) => (
          <div key={i} className="kpi-card" style={{ borderLeft: `4px solid ${k.color}` }}>
            <div className="kpi-label">{k.label}</div>
            <div className="kpi-val" style={{ color: k.color }}>{k.val}</div>
            <div className="kpi-sub">{k.sub}</div>
          </div>
        ))}
      </div>

      {/* Revenue KPIs */}
      <div className="kpi-grid">
        <div className="kpi-card" style={{ borderLeft: "4px solid #0d9488" }}>
          <div className="kpi-label">💰 Revenue</div>
          <div className="kpi-val" style={{ color: "#0d9488", fontSize: 20 }}>
            ₹{totalRevenue.toLocaleString("en-IN")}
          </div>
          <div className="kpi-sub">Collected (Paid)</div>
        </div>
        <div className="kpi-card" style={{ borderLeft: "4px solid #ef4444" }}>
          <div className="kpi-label">⏳ Outstanding</div>
          <div className="kpi-val" style={{ color: "#ef4444", fontSize: 20 }}>
            ₹{outstanding.toLocaleString("en-IN")}
          </div>
          <div className="kpi-sub">Pending balance</div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="section-hdr">
        <div className="section-title">Quick Actions</div>
      </div>
      <div className="quick-actions">
        {[
          { icon: "➕", label: "Add Customer", action: () => setModal({ type: "addCustomer" }) },
          { icon: "🔧", label: "Log Service",  action: () => setModal({ type: "addService" }) },
          { icon: "💳", label: "Add Payment",  action: () => setModal({ type: "addPayment" }) },
        ].map((q, i) => (
          <button key={i} className="quick-btn" onClick={q.action}>
            <span className="qicon">{q.icon}</span>
            <span>{q.label}</span>
          </button>
        ))}
      </div>

      {/* Today's Jobs */}
      <div className="section-hdr">
        <div className="section-title">📅 Today's Jobs</div>
        <span className="badge" style={{ background: "#dbeafe", color: "#1d4ed8" }}>
          {todayJobs.length}
        </span>
      </div>

      {todayJobs.slice(0, 5).map(s => (
        <div
          key={s.id}
          className="card"
          style={{ borderLeftColor: statusColor(s.status) }}
          onClick={() => setModal({ type: "serviceDetail", data: s })}
        >
          <div className="card-top">
            <div>
              <div className="card-name">{s.custName}</div>
              <div className="card-sub">📍 {s.area} · {s.type}</div>
            </div>
            <span className="status-pill" style={{ background: statusBg(s.status), color: statusColor(s.status) }}>
              {s.status}
            </span>
          </div>
          <div className="card-meta">
            <span className="tech-tag">👷 {s.tech}</span>
            <span className="chip" style={{ background: "#f1f5f9", color: "#475569" }}>📅 {s.dueDate}</span>
          </div>
        </div>
      ))}

      {todayJobs.length === 0 && (
        <div className="empty">
          <div className="eicon">🎉</div>
          <p>No jobs for today!</p>
        </div>
      )}
    </div>
  )
}
