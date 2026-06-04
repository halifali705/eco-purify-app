import { useState } from 'react'
import { today } from './utils/helpers'
import { INITIAL_CUSTOMERS, INITIAL_SERVICES, INITIAL_PAYMENTS } from './data/initialData'

import Dashboard from './components/Dashboard'
import Services  from './components/Services'
import Customers from './components/Customers'
import Payments  from './components/Payments'
import { ServiceDetailModal, CustomerDetailModal, PaymentDetailModal } from './components/Modals'
import { AddCustomerForm, AddServiceForm, AddPaymentForm } from './components/Forms'

export default function App() {
  const [tab, setTab]           = useState("dashboard")
  const [customers, setCustomers] = useState(INITIAL_CUSTOMERS)
  const [services,  setServices]  = useState(INITIAL_SERVICES)
  const [payments,  setPayments]  = useState(INITIAL_PAYMENTS)
  const [modal, setModal]         = useState(null)
  const [search, setSearch]       = useState("")

  const closeModal = () => setModal(null)

  const saveCustomer = (data) => {
    if (data.id && customers.find(c => c.id === data.id)) {
      setCustomers(cs => cs.map(c => c.id === data.id ? { ...c, ...data } : c))
    } else {
      const newId = "C" + String(customers.length + 1).padStart(3, "0")
      setCustomers(cs => [...cs, { ...data, id: newId }])
    }
    closeModal()
  }

  const saveService = (data) => {
    if (data.id && services.find(s => s.id === data.id)) {
      setServices(ss => ss.map(s => s.id === data.id ? { ...s, ...data } : s))
    } else {
      const newId = "SVC" + String(services.length + 1).padStart(3, "0")
      setServices(ss => [...ss, { ...data, id: newId }])
    }
    closeModal()
  }

  const savePayment = (data) => {
    if (data.id && payments.find(p => p.id === data.id)) {
      setPayments(ps => ps.map(p => p.id === data.id ? { ...p, ...data } : p))
    } else {
      const newId = "INV" + String(payments.length + 1).padStart(3, "0")
      setPayments(ps => [...ps, { ...data, id: newId }])
    }
    closeModal()
  }

  const markComplete = (svcId) => {
    setServices(ss => ss.map(s =>
      s.id === svcId ? { ...s, status: "Completed", completed: today } : s
    ))
    closeModal()
  }

  const markPaid = (p) => {
    savePayment({ ...p, status: "Paid", balance: 0, date: today })
  }

  return (
    <div className="app">
      {/* ── Header ─────────────────────────────────────────── */}
      <div className="header">
        <div className="header-top">
          <div className="header-logo">
            <span className="drop">💧</span>
            <div>
              <h1>ECO PURIFY</h1>
              <p>AMC Management</p>
            </div>
          </div>
          <div className="header-date">
            {new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}
          </div>
        </div>

        {/* Nav */}
        <div className="nav">
          {[
            ["dashboard", "📊", "Home"],
            ["services",  "🔧", "Services"],
            ["customers", "👤", "Customers"],
            ["payments",  "💰", "Payments"],
          ].map(([id, icon, label]) => (
            <button
              key={id}
              className={`nav-btn ${tab === id ? "active" : ""}`}
              onClick={() => { setTab(id); setSearch("") }}
            >
              <span className="icon">{icon}</span>
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Tab Content ─────────────────────────────────────── */}
      {tab === "dashboard" && (
        <Dashboard
          customers={customers}
          services={services}
          payments={payments}
          setModal={setModal}
        />
      )}
      {tab === "services" && (
        <Services
          services={services}
          search={search}
          setSearch={setSearch}
          setModal={setModal}
        />
      )}
      {tab === "customers" && (
        <Customers
          customers={customers}
          search={search}
          setSearch={setSearch}
          setModal={setModal}
        />
      )}
      {tab === "payments" && (
        <Payments
          payments={payments}
          search={search}
          setSearch={setSearch}
          setModal={setModal}
        />
      )}

      {/* ── FAB ─────────────────────────────────────────────── */}
      <button
        className="fab"
        onClick={() => {
          if (tab === "customers") setModal({ type: "addCustomer" })
          else if (tab === "services") setModal({ type: "addService" })
          else if (tab === "payments") setModal({ type: "addPayment" })
          else setModal({ type: "addService" })
        }}
      >
        ➕
      </button>

      {/* ── Modals ──────────────────────────────────────────── */}
      {modal && (
        <div
          className="modal-backdrop"
          onClick={e => { if (e.target === e.currentTarget) closeModal() }}
        >
          <div className="modal">
            <div className="modal-handle" />

            {modal.type === "serviceDetail" && modal.data && (
              <ServiceDetailModal
                services={services}
                data={modal.data}
                onClose={closeModal}
                onMarkComplete={markComplete}
              />
            )}

            {modal.type === "customerDetail" && modal.data && (
              <CustomerDetailModal
                data={modal.data}
                services={services}
                payments={payments}
                onClose={closeModal}
              />
            )}

            {modal.type === "paymentDetail" && modal.data && (
              <PaymentDetailModal
                data={modal.data}
                onClose={closeModal}
                onMarkPaid={markPaid}
              />
            )}

            {modal.type === "addCustomer" && (
              <AddCustomerForm onSave={saveCustomer} onClose={closeModal} />
            )}

            {modal.type === "addService" && (
              <AddServiceForm customers={customers} onSave={saveService} onClose={closeModal} />
            )}

            {modal.type === "addPayment" && (
              <AddPaymentForm customers={customers} onSave={savePayment} onClose={closeModal} />
            )}
          </div>
        </div>
      )}
    </div>
  )
}
