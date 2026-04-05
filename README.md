# FinSpace – Premium Fintech Dashboard

FinSpace is a modern, fully responsive financial dashboard that helps users track income, expenses, and spending patterns. It features a desktop-class layout with a persistent sidebar, and on mobile devices, it transforms into a native-feeling **bottom tab bar** – no hamburger menu needed. The app showcases advanced frontend architecture, fluid animations, a polished UI with glassmorphism, and complete dark mode support.


---

## 📱 Responsive Design – Bottom Tab Bar for Mobile

Unlike traditional responsive dashboards that rely on a hamburger menu, **FinSpace provides a bottom tab bar on mobile** (similar to native banking apps) while keeping the sidebar on desktop. This makes navigation thumb-friendly and instantaneous.

* **Desktop (≥1024px):** Fixed left sidebar with full menu labels.
* **Mobile (<1024px):** Bottom navigation bar with icons + short labels; main content has extra bottom padding to avoid overlap.
* **No hamburger menu:** Clean, modern, and accessible.

---

## ✨ Complete Feature Set

### 1. Core Dashboard
* **Dynamic Summary Cards:** Real-time total balance, income, and expenses (Indian Rupees formatting). Each card shows a progress bar and a percentage change indicator.
* **Balance Trend Chart:** Area chart showing cumulative balance over the last 7 days. The chart intelligently carries forward the last known balance on days without transactions.
* **Spending by Category:** Donut chart with non-overlapping labels using custom leader lines, ensuring readability even with many categories.

### 2. Transaction Management
* **Full CRUD:** Add, delete, and view transactions (admin role required for write operations).
* **Role-Based Access Control (RBAC):** `admin` (full access: add/delete) vs `viewer` (read-only: view, search, filter, export).
* **Advanced Filtering:** Search by category/description + filter by transaction type (Income/Expense). Filters are applied instantly.
* **CSV Export:** Export the currently filtered transaction list to a downloadable CSV file.
* **Animated Modal:** A beautiful glass-morphism popup for adding new transactions, complete with icon inputs and smooth transitions.

### 3. Analytics & Insights (Rich Visualisations)
* **Key Metrics Cards:** Total income, total expenses, net balance, and monthly savings rate.
* **Monthly Income vs Expenses:** Bar chart for the last 6 months, comparing income and expense bars.
* **Daily Expense Trend:** Area chart showing daily spending over the last 30 days.
* **Top Spending Categories:** Horizontal bar chart highlighting the 5 largest expense categories.
* **Savings Rate Gauge:** Radial bar chart for the current month’s savings percentage.
* **Financial Insights Cards:** Highest spending day, best income month, average daily expense.

### 4. User Experience
* **Dark / Light Mode:** Fully functional theme toggle with persistent preference stored in LocalStorage. Smooth transition between themes.
* **Notification System:** In-app notifications appear when adding or deleting transactions. Users can mark individual notifications as read, mark all as read, or clear the entire list. Unread count is shown on the bell icon.
* **Smooth Animations:** Framer Motion powers page transitions, modal pop-ups, list staggering, hover effects (scale, translate, glow), and the bottom tab indicator.
* **Glassmorphism & Gradients:** Backdrop blur, translucent cards, gradient decorative orbs, and animated gradient borders.
* **Indian Localisation:** All currency values are formatted in Indian Rupees (₹) using the `en-IN` locale.

### 5. Additional Pages
* **Settings Page:** Toggle user role (Admin/Viewer), reset to demo data, and switch theme.
* **Analytics Page:** Full page with all the charts and insights listed above.

---

## 🧱 Tech Stack

| Category | Technology |
| :--- | :--- |
| **Framework** | React 18 (bootstrapped with Vite) |
| **State Management**| Zustand + `persist` middleware (LocalStorage) |
| **Styling** | Tailwind CSS (dark mode, custom `glass-card` utility) |
| **Animations** | Framer Motion |
| **Charts** | Recharts (Area, Bar, Pie, RadialBar, Line) |
| **Icons** | Lucide React |
| **Date Handling** | Native JavaScript Date |
| **Formatting** | `toLocaleString('en-IN')` |

---

## 📁 Project Structure

```text
finspace/
├── public/                      # Static assets
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Sidebar.jsx      # Desktop sidebar (fixed left)
│   │   │   ├── BottomNav.jsx    # Mobile bottom tab bar
│   │   │   └── Header.jsx       # Top bar (theme toggle, role switcher, notifications)
│   │   ├── dashboard/
│   │   │   ├── SummaryCards.jsx # Balance, Income, Expense cards with progress bars
│   │   │   └── Charts.jsx       # Area chart & Donut chart (Dashboard)
│   │   ├── transactions/
│   │   │   └── TransactionList.jsx # Transaction table, search/filter, add modal, CSV export
│   │   ├── analytics/
│   │   │   └── AnalyticsView.jsx   # Full analytics page (monthly, daily, top categories, gauge)
│   │   └── settings/
│   │       └── SettingsView.jsx    # Preferences and data reset
│   ├── store/
│   │   └── financeStore.js      # Zustand store (transactions, filters, role, notifications, persistence)
│   ├── utils/
│   │   └── mockData.js          # Initial demo transaction data
│   ├── App.jsx                  # Main layout (conditionally renders sidebar / bottom nav)
│   ├── main.jsx                 # React entry point
│   └── index.css                # Tailwind directives, glass-card, animations, scrollbar
├── .gitignore
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js