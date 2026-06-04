export const today = new Date().toISOString().split("T")[0]

export function daysUntil(dateStr) {
  if (!dateStr) return null
  const diff = Math.ceil((new Date(dateStr) - new Date(today)) / 86400000)
  return diff
}

export function statusColor(s) {
  const map = {
    Completed: "#22c55e", Paid: "#22c55e", Active: "#22c55e",
    Scheduled: "#3b82f6", Pending: "#f59e0b",
    "Due Today": "#f97316", Partial: "#f97316",
    Overdue: "#ef4444", Unpaid: "#ef4444", Expired: "#ef4444",
    Cancelled: "#6b7280", Unassigned: "#6b7280",
  }
  return map[s] || "#6b7280"
}

export function statusBg(s) {
  const map = {
    Completed: "#dcfce7", Paid: "#dcfce7", Active: "#dcfce7",
    Scheduled: "#dbeafe", Pending: "#fef3c7",
    "Due Today": "#fed7aa", Partial: "#fed7aa",
    Overdue: "#fee2e2", Unpaid: "#fee2e2", Expired: "#fee2e2",
    Cancelled: "#f3f4f6", Unassigned: "#f3f4f6",
  }
  return map[s] || "#f3f4f6"
}

export function waLink(phone, msg) {
  const clean = phone.replace(/\D/g, "")
  const num = clean.startsWith("91") ? clean : "91" + clean
  return `https://wa.me/${num}?text=${encodeURIComponent(msg)}`
}

export function waMsgServiceDue(custName, dueDate, filterType, techName) {
  return `Hello ${custName} 🙏\n\nThis is a reminder from *ECO PURIFY* 💧\n\nYour water filter (${filterType}) service is due on *${dueDate}*.\n\nTechnician: *${techName}*\n\nPlease be available at the scheduled time.\n\nThank you! 🌿`
}

export function waMsgOverdue(custName, dueDate, filterType) {
  return `Hello ${custName} 🙏\n\n*URGENT REMINDER* from *ECO PURIFY* 💧\n\nYour water filter (${filterType}) service was due on *${dueDate}* and is now OVERDUE.\n\nPlease contact us immediately to schedule your service.\n\nCall: 9876543210\n\nThank you! 🌿`
}

export function waMsgPaymentDue(custName, amount, period) {
  return `Hello ${custName} 🙏\n\nPayment reminder from *ECO PURIFY* 💧\n\nYour AMC payment of *₹${amount.toLocaleString("en-IN")}* for period *${period}* is pending.\n\nPlease make the payment at your earliest convenience.\n\nThank you! 🌿`
}

export function waMsgAMCRenewal(custName, amcEnd, filterType, amount) {
  return `Hello ${custName} 🙏\n\n*AMC Renewal Reminder* from *ECO PURIFY* 💧\n\nYour Annual Maintenance Contract for *${filterType}* expires on *${amcEnd}*.\n\nRenewal amount: *₹${amount.toLocaleString("en-IN")}*\n\nContact us to renew and continue uninterrupted service.\n\nCall: 9876543210\n\nThank you! 🌿`
}
