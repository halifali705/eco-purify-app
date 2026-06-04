export const INITIAL_CUSTOMERS = [
  {
    id: "C001", name: "Rajesh Kumar", phone: "9876543210", area: "North Zone",
    filter: "RO+UV", interval: 6, amcEnd: "2025-12-31", amcAmount: 4800, status: "Active"
  },
  {
    id: "C002", name: "Priya Sharma", phone: "9123456780", area: "South Zone",
    filter: "RO", interval: 6, amcEnd: "2026-06-15", amcAmount: 3600, status: "Active"
  },
  {
    id: "C003", name: "Amit Patel", phone: "9988776655", area: "East Zone",
    filter: "UV Only", interval: 3, amcEnd: "2025-09-01", amcAmount: 2400, status: "Active"
  },
  {
    id: "C004", name: "Sunita Devi", phone: "9001122334", area: "West Zone",
    filter: "RO+UV+UF", interval: 6, amcEnd: "2026-03-20", amcAmount: 6000, status: "Active"
  },
  {
    id: "C005", name: "Mohammed Ali", phone: "9765432100", area: "Central",
    filter: "RO", interval: 6, amcEnd: "2026-08-05", amcAmount: 3600, status: "Active"
  },
  {
    id: "C006", name: "Lakshmi Iyer", phone: "9812345670", area: "North Zone",
    filter: "Alkaline", interval: 4, amcEnd: "2025-11-30", amcAmount: 5200, status: "Active"
  },
  {
    id: "C007", name: "Deepak Gupta", phone: "9900112233", area: "East Zone",
    filter: "RO", interval: 6, amcEnd: "2026-01-15", amcAmount: 3600, status: "Active"
  },
]

export const INITIAL_SERVICES = [
  {
    id: "SVC001", custId: "C001", custName: "Rajesh Kumar", phone: "9876543210",
    area: "North Zone", type: "Cartridge Change", dueDate: "2025-06-04",
    status: "Due Today", tech: "Ramesh T.", notes: "RO membrane check needed", nextDue: "2025-12-04"
  },
  {
    id: "SVC002", custId: "C002", custName: "Priya Sharma", phone: "9123456780",
    area: "South Zone", type: "Annual Inspection", dueDate: "2025-06-10",
    status: "Scheduled", tech: "Suresh M.", notes: "", nextDue: "2026-06-10"
  },
  {
    id: "SVC003", custId: "C003", custName: "Amit Patel", phone: "9988776655",
    area: "East Zone", type: "Cartridge Change", dueDate: "2025-05-25",
    status: "Overdue", tech: "Vikram S.", notes: "UV lamp replacement due", nextDue: "2025-08-25"
  },
  {
    id: "SVC004", custId: "C004", custName: "Sunita Devi", phone: "9001122334",
    area: "West Zone", type: "Cartridge Change", dueDate: "2025-06-20",
    status: "Scheduled", tech: "Arun K.", notes: "", nextDue: "2025-12-20"
  },
  {
    id: "SVC005", custId: "C005", custName: "Mohammed Ali", phone: "9765432100",
    area: "Central", type: "Emergency", dueDate: "2025-05-20",
    status: "Overdue", tech: "Ramesh T.", notes: "Low water pressure reported", nextDue: "2025-11-20"
  },
  {
    id: "SVC006", custId: "C006", custName: "Lakshmi Iyer", phone: "9812345670",
    area: "North Zone", type: "Annual Inspection", dueDate: "2025-07-15",
    status: "Scheduled", tech: "Suresh M.", notes: "", nextDue: "2026-07-15"
  },
  {
    id: "SVC007", custId: "C001", custName: "Rajesh Kumar", phone: "9876543210",
    area: "North Zone", type: "Cartridge Change", dueDate: "2025-01-10",
    status: "Completed", tech: "Ramesh T.", notes: "All filters replaced", nextDue: "2025-07-10"
  },
]

export const INITIAL_PAYMENTS = [
  {
    id: "INV001", custId: "C001", custName: "Rajesh Kumar", date: "2025-01-10",
    amount: 4800, balance: 0, status: "Paid", mode: "UPI", period: "Jan 25–Jan 26"
  },
  {
    id: "INV002", custId: "C002", custName: "Priya Sharma", date: "2025-06-15",
    amount: 3600, balance: 0, status: "Paid", mode: "Bank Transfer", period: "Jun 25–Jun 26"
  },
  {
    id: "INV003", custId: "C003", custName: "Amit Patel", date: "2025-03-01",
    amount: 2400, balance: 1200, status: "Partial", mode: "Cash", period: "Mar 25–Mar 26"
  },
  {
    id: "INV004", custId: "C004", custName: "Sunita Devi", date: "",
    amount: 6000, balance: 6000, status: "Unpaid", mode: "", period: "Mar 25–Mar 26"
  },
  {
    id: "INV005", custId: "C005", custName: "Mohammed Ali", date: "2025-08-05",
    amount: 3600, balance: 0, status: "Paid", mode: "Online", period: "Aug 25–Aug 26"
  },
]

export const TECHNICIANS = ["Ramesh T.", "Suresh M.", "Vikram S.", "Arun K.", "Unassigned"]
export const ZONES = ["North Zone", "South Zone", "East Zone", "West Zone", "Central Zone", "All Zones"]
export const FILTERS = ["RO", "RO+UV", "RO+UV+UF", "UV Only", "Alkaline", "Gravity"]
export const SVC_STATUS = ["Scheduled", "Pending", "Due Today", "Completed", "Overdue", "Cancelled"]
export const PAY_STATUS = ["Paid", "Unpaid", "Partial"]
export const PAY_MODES = ["Cash", "UPI", "Bank Transfer", "Cheque", "Online", "Card"]
