import React, { useState } from 'react'
import { today } from '../utils/helpers'
import { ZONES, FILTERS, TECHNICIANS, SVC_STATUS, PAY_STATUS, PAY_MODES } from '../data/initialData'

// ── Add Customer Form ─────────────────────────────────────────────────────
export function AddCustomerForm({ onSave, onClose }) {
  const [form, setForm] = useState({
    name: "", phone: "", area: "North Zone", filter: "RO",
    interval: 6, amcEnd: "", amcAmount: 3600, status: "Active"
  })
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  return (
    <>
      <div className="modal-title">➕ Add New Customer</div>

      <div className="form-group">
        <label className="form-label">Customer Name *</label>
        <input className="form-input" placeholder="Full name" value={form.name} onChange={e => set("name", e.target.value)} />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Phone *</label>
          <input className="form-input" placeholder="10-digit" value={form.phone} onChange={e => set("phone", e.target.value)} />
        </div>
        <div className="form-group">
          <label className="form-label">Zone / Area</label>
          <select className="form-select" value={form.area} onChange={e => set("area", e.target.value)}>
            {ZONES.map(z => <option key={z}>{z}</option>)}
          </select>
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Filter Type</label>
          <select className="form-select" value={form.filter} onChange={e => set("filter", e.target.value)}>
            {FILTERS.map(f => <option key={f}>{f}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Interval (months)</label>
          <select className="form-select" value={form.interval} onChange={e => set("interval", Number(e.target.value))}>
            {[3, 4, 6].map(n => <option key={n}>{n}</option>)}
          </select>
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label className="form-label">AMC End Date</label>
          <input className="form-input" type="date" value={form.amcEnd} onChange={e => set("amcEnd", e.target.value)} />
        </div>
        <div className="form-group">
          <label className="form-label">AMC Amount (₹)</label>
          <input className="form-input" type="number" value={form.amcAmount} onChange={e => set("amcAmount", Number(e.target.value))} />
        </div>
      </div>

      <button className="btn btn-primary" onClick={() => { if (form.name && form.phone) onSave(form) }}>
        Save Customer
      </button>
      <button className="btn btn-ghost" style={{ marginTop: 8 }} onClick={onClose}>Cancel</button>
    </>
  )
}

// ── Add Service Form ──────────────────────────────────────────────────────
export function AddServiceForm({ customers, onSave, onClose }) {
  const [form, setForm] = useState({
    custId: "", custName: "", phone: "", area: "",
    dueDate: today, type: "Cartridge Change", tech: "Unassigned",
    status: "Scheduled", notes: "", nextDue: ""
  })
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const pickCust = (id) => {
    const c = customers.find(x => x.id === id)
    if (c) setForm(f => ({ ...f, custId: c.id, custName: c.name, phone: c.phone, area: c.area }))
  }

  return (
    <>
      <div className="modal-title">🔧 Log New Service</div>

      <div className="form-group">
        <label className="form-label">Select Customer</label>
        <select className="form-select" value={form.custId} onChange={e => pickCust(e.target.value)}>
          <option value="">-- Choose Customer --</option>
          {customers.map(c => <option key={c.id} value={c.id}>{c.name} ({c.id})</option>)}
        </select>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Due Date</label>
          <input className="form-input" type="date" value={form.dueDate} onChange={e => set("dueDate", e.target.value)} />
        </div>
        <div className="form-group">
          <label className="form-label">Service Type</label>
          <select className="form-select" value={form.type} onChange={e => set("type", e.target.value)}>
            {["Cartridge Change", "Annual Inspection", "Emergency", "Installation"].map(t => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Assign Technician</label>
          <select className="form-select" value={form.tech} onChange={e => set("tech", e.target.value)}>
            {TECHNICIANS.map(t => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Status</label>
          <select className="form-select" value={form.status} onChange={e => set("status", e.target.value)}>
            {SVC_STATUS.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <div className="form-group">
        <label className="form-label">Notes</label>
        <input className="form-input" placeholder="Optional notes…" value={form.notes} onChange={e => set("notes", e.target.value)} />
      </div>

      <button className="btn btn-primary" onClick={() => { if (form.custId) onSave(form) }}>
        Save Service
      </button>
      <button className="btn btn-ghost" style={{ marginTop: 8 }} onClick={onClose}>Cancel</button>
    </>
  )
}

// ── Add Payment Form ──────────────────────────────────────────────────────
export function AddPaymentForm({ customers, onSave, onClose }) {
  const [form, setForm] = useState({
    custId: "", custName: "", date: today, amount: 3600,
    balance: 0, status: "Paid", mode: "UPI", period: ""
  })
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const pickCust = (id) => {
    const c = customers.find(x => x.id === id)
    if (c) setForm(f => ({ ...f, custId: c.id, custName: c.name, amount: c.amcAmount }))
  }

  return (
    <>
      <div className="modal-title">💰 Record Payment</div>

      <div className="form-group">
        <label className="form-label">Select Customer</label>
        <select className="form-select" value={form.custId} onChange={e => pickCust(e.target.value)}>
          <option value="">-- Choose Customer --</option>
          {customers.map(c => <option key={c.id} value={c.id}>{c.name} ({c.id})</option>)}
        </select>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Amount (₹)</label>
          <input className="form-input" type="number" value={form.amount} onChange={e => set("amount", Number(e.target.value))} />
        </div>
        <div className="form-group">
          <label className="form-label">Balance Due (₹)</label>
          <input className="form-input" type="number" value={form.balance} onChange={e => set("balance", Number(e.target.value))} />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Payment Mode</label>
          <select className="form-select" value={form.mode} onChange={e => set("mode", e.target.value)}>
            {PAY_MODES.map(m => <option key={m}>{m}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Status</label>
          <select className="form-select" value={form.status} onChange={e => set("status", e.target.value)}>
            {PAY_STATUS.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Payment Date</label>
          <input className="form-input" type="date" value={form.date} onChange={e => set("date", e.target.value)} />
        </div>
        <div className="form-group">
          <label className="form-label">AMC Period</label>
          <input className="form-input" placeholder="e.g. Jun 25–Jun 26" value={form.period} onChange={e => set("period", e.target.value)} />
        </div>
      </div>

      <button className="btn btn-primary" onClick={() => { if (form.custId) onSave(form) }}>
        Save Payment
      </button>
      <button className="btn btn-ghost" style={{ marginTop: 8 }} onClick={onClose}>Cancel</button>
    </>
  )
}
