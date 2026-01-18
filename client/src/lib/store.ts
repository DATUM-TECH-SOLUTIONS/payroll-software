import { create } from 'zustand';
import { authService, payrollService } from '../services/api';

interface AppState {
  user: { role: 'admin' | 'employee'; id: string; name: string } | null;
  loading: boolean;
  error: string | null;
  
  login: (role: 'admin' | 'employee', identifier: string, password?: string) => Promise<boolean>;
  logout: () => void;
  
  // Dashboard Data
  summary: any;
  employees: any[];
  fetchDashboardData: () => Promise<void>;
}

export const useAppStore = create<AppState>((set, get) => ({
  user: null,
  loading: false,
  error: null,
  summary: null,
  employees: [],

  login: async (role, identifier, password) => {
    set({ loading: true, error: null });
    try {
      const user = await authService.login(role, identifier, password);
      set({ user, loading: false });
      return true;
    } catch (err: any) {
      set({ error: err.message, loading: false });
      return false;
    }
  },

  logout: () => set({ user: null, summary: null, employees: [] }),

  fetchDashboardData: async () => {
    set({ loading: true });
    try {
      const [summary, employeesList] = await Promise.all([
        payrollService.getDashboardSummary(),
        payrollService.getEmployees()
      ]);
      set({ summary, employees: employeesList, loading: false });
    } catch (err) {
      set({ loading: false });
    }
  }
}));
