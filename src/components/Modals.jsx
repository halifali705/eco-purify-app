import React from 'react'
import { statusColor, statusBg, today, waLink, waMsgServiceDue, waMsgOverdue, waMsgPaymentDue, waMsgAMCRenewal } from '../utils/helpers'
import WhatsAppBtn from './WhatsAppBtn'

// ── Service Detail Modal ──────────────────────────────────────────────────
export function ServiceDetailModal({ services, data, onClose, onMarkComplete }) {
  const s = services.find(x => x.id === data.id) || data

  return (
    <>
      <div className="modal-title">🔧 Service Details</div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 12, color: "#64748b" }}>{s.id}</span>
        <span className="status-pill" style={{ background: statusBg(s.status), color: statusColor(s.status) }}>
          {s.status}
        </span>
      </div>

      {[
        ["Customer",   s.custName],
        ["Phone",      s.phone],
        ["Area",       s.area],
        ["Type",       s.type],
        ["Due Date",   s.dueDate],
        ["Technician", s.tech],
        ["Next Due",   s.nextDue || "—"],
        ["Notes",      s.notes || "—"],
      ].map(([k, v]) => (
        <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #f1f5f9", fontSize: 13 }}>
          <span style={{ color: "#64748b", fontWeight: 600 }}>{k}</span>
          <span style={{ color: "#0f2a4a", fontWeight: 700, textAlign: "right", maxWidth: "60%" }}>{v}</span>
        </div>
      ))}

      {s.status === "Overdue" && (
        <WhatsAppBtn
          href={waLink(s.phone, waMsgOverdue(s.custName, s.dueDate, "filter"))}
          label="Send Overdue Reminder"
          color="#ef4444"
        />
      )}
      {(s.status === "Scheduled" || s.status === "Due Today" || s.status === "Pending") && (
        <WhatsAppBtn
          href={waLink(s.phone, waMsgServiceDue(s.custName, s.dueDate, "filter", s.tech))}
          label="Send Service Reminder"
        />
      )}

      {s.status !== "Completed" && (
        <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={() => onMarkComplete(s.id)}>
          ✅ Mark as Completed
        </button>
      )}
      <button className="btn btn-ghost" style={{ marginTop: 8 }} onClick={onClose}>Close</button>
    </>
  )
}

// ── Customer Detail Modal ─────────────────────────────────────────────────
export function CustomerDetailModal({ data, services, payments, onClose }) {
  const c = data
  const custServices = services.filter(s => s.custId === c.id)
  const custPayments = payments.filter(p => p.custId === c.id)

  return (
    <>
      <div className="modal-title">👤 {c.name}</div>
      <span className="status-pill" style={{ background: statusBg(c.status), color: statusColor(c.status), display: "inline-block", marginBottom: 12 }}>
        {c.status}
      </span>

      {[
        ["Customer ID",  c.id],
        ["Phone",        c.phone],
        ["Area",         c.area],
        ["Filter Type",  c.filter],
        ["Interval",     c.interval + " months"],
        ["AMC Amount",   "₹" + c.amcAmount.toLocaleString("en-IN")],
        ["AMC End Date", c.amcEnd],
      ].map(([k, v]) => (
        <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #f1f5f9", fontSize: 13 }}>
          <span style={{ color: "#64748b", fontWeight: 600 }}>{k}</span>
          <span style={{ color: "#0f2a4a", fontWeight: 700 }}>{v}</span>
        </div>
      ))}

      <WhatsAppBtn
        href={waLink(c.phone, waMsgAMCRenewal(c.name, c.amcEnd, c.filter, c.amcAmount))}
        label="Send AMC Renewal Reminder"
        color="#0d9488"
      />

      <div style={{ marginTop: 14, fontWeight: 800, fontSize: 13, color: "#0f2a4a" }}>
        Service History ({custServices.length})
      </div>
      {custServices.map(s => (
        <div key={s.id} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #f1f5f9", fontSize: 12 }}>
          <span style={{ color: "#475569" }}>{s.dueDate} · {s.type}</span>
          <span className="status-pill" style={{ background: statusBg(s.status), color: statusColor(s.status), fontSize: 10 }}>
            {s.status}
          </span>
        </div>
      ))}

      <div style={{ marginTop: 14, fontWeight: 800, fontSize: 13, color: "#0f2a4a" }}>
        Payment History ({custPayments.length})
      </div>
      {custPayments.map(p => (
        <div key={p.id} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #f1f5f9", fontSize: 12 }}>
          <span style={{ color: "#475569" }}>{p.period}</span>
          <span style={{ fontWeight: 700, color: "#0d9488" }}>₹{p.amount.toLocaleString("en-IN")}</span>
          <span className="status-pill" style={{ background: statusBg(p.status), color: statusColor(p.status), fontSize: 10 }}>
            {p.status}
          </span>
        </div>
      ))}

      <button className="btn btn-ghost" style={{ marginTop: 16 }} onClick={onClose}>Close</button>
    </>
  )
}

// ── Payment Detail Modal ──────────────────────────────────────────────────
export function PaymentDetailModal({ data, onClose, onMarkPaid }) {
  const p = data

  return (
    <>
      <div className="modal-title">💰 Payment Details</div>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
        <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: 12, color: "#64748b" }}>{p.id}</span>
        <span className="status-pill" style={{ background: statusBg(p.status), color: statusColor(p.status) }}>
          {p.status}
        </span>
      </div>

      {[
        ["Customer",      p.custName],
        ["Period",        p.period],
        ["Amount",        "₹" + p.amount.toLocaleString("en-IN")],
        ["Balance Due",   "₹" + p.balance.toLocaleString("en-IN")],
        ["Payment Mode",  p.mode || "—"],
        ["Date",          p.date || "—"],
      ].map(([k, v]) => (
        <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #f1f5f9", fontSize: 13 }}>
          <span style={{ color: "#64748b", fontWeight: 600 }}>{k}</span>
          <span style={{ color: "#0f2a4a", fontWeight: 700 }}>{v}</span>
        </div>
      ))}

      {p.status !== "Paid" && (
        <WhatsAppBtn
          href={waLink(p.custId, waMsgPaymentDue(p.custName, p.balance, p.period))}
          label="Send Payment Reminder"
          color="#f59e0b"
        />
      )}

      {p.status !== "Paid" && (
        <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={() => onMarkPaid(p)}>
          ✅ Mark as Paid
        </button>
      )}
      <button className="btn btn-ghost" style={{ marginTop: 8 }} onClick={onClose}>Close</button>
    </>
  )
}
