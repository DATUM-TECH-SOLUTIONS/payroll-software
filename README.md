# FactoryPro Payroll Demo

This is a **Frontend-Only Demo** built specifically for a factory owner presentation. It uses a robust mock architecture that simulates a real backend environment.

## 🔑 Demo Credentials

### 1. Admin Console
- **Email**: `admin@factory.com`
- **Password**: `admin123`
- **Features**: Visual dashboard, worker registry, biometric sync UI, payroll generation.

### 2. Employee Portal
- **Worker ID**: `EMP001`
- **Password**: `password123` (default for all demo staff)
- **Features**: Personal profile, factory deployment details, monthly salary statements.

## 🏗 System Architecture

The project is built using a **Service-Based Architecture** to ensure it's "Future-Ready":

1.  **`client/src/mock/data.ts`**: Centralized source of truth for the demo.
2.  **`client/src/services/api.ts`**: Fake API services that return Promises. 
    - *To connect to a real backend, simply replace the logic in this file with `axios` or `fetch` calls. No UI changes required.*
3.  **`client/src/lib/store.ts`**: Global state management using Zustand, decoupled from the data source.

## 🛠 Tech Stack
- **React + Vite**
- **Tailwind CSS** (v4)
- **Framer Motion** (Micro-interactions)
- **Recharts** (Data Visualization)
- **Lucide React** (Icons)
- **Zustand** (State Management)
