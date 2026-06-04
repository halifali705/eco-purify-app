# 💧 EcoPurify – AMC Management App

A mobile-first React app for managing water filter Annual Maintenance Contracts (AMCs), built with Vite.

## Project Structure

```
ecopurify/
├── index.html                  # HTML entry point
├── vite.config.js              # Vite configuration
├── package.json
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx                # React root mount
    ├── App.jsx                 # Main app (state, routing, modals)
    ├── index.css               # Global styles
    ├── data/
    │   └── initialData.js      # Seed data + constants
    ├── utils/
    │   └── helpers.js          # Date helpers, status colors, WhatsApp utils
    └── components/
        ├── Dashboard.jsx       # Home tab – KPIs, quick actions, today's jobs
        ├── Services.jsx        # Services tab – list + filter pills
        ├── Customers.jsx       # Customers tab – list + search
        ├── Payments.jsx        # Payments tab – invoices + summary
        ├── Modals.jsx          # Detail modals (service, customer, payment)
        ├── Forms.jsx           # Add/edit forms (customer, service, payment)
        └── WhatsAppBtn.jsx     # Reusable WhatsApp CTA button
```

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Start development server
```bash
npm run dev
```
Opens at http://localhost:3000

### 3. Build for production
```bash
npm run build
```

### 4. Preview production build
```bash
npm run preview
```

## Features

- **Dashboard** – KPI cards (customers, AMCs, overdue, revenue), quick actions, today's jobs
- **Services** – Full service list with status filter pills, overdue indicators
- **Customers** – Customer list with AMC expiry warnings, service & payment history
- **Payments** – Invoice list with collected/pending summary
- **Modals** – Detail views with WhatsApp reminder links (one-tap messaging)
- **Forms** – Add customer, log service, record payment
- **WhatsApp Integration** – Pre-filled message links for service reminders, overdue alerts, AMC renewal, and payment reminders

## Tech Stack

- **React 18** with hooks (useState)
- **Vite 5** for fast dev & build
- **CSS** via index.css (no CSS-in-JS, no Tailwind)
- **Google Fonts** – Plus Jakarta Sans + JetBrains Mono
