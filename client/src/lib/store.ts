import { create } from 'zustand';

export type SalaryBasis = 'HOURLY' | 'DAILY' | 'MONTHLY';

export interface Employee {
  id: string;
  employee_code: string;
  name: string;
  email: string;
  department: string;
  position: string;
  location: string;
  salary_type: SalaryBasis;
  hourly_rate?: number;
  daily_rate?: number;
  monthly_salary?: number;
  joiningDate: string;
}

export interface AttendanceRecord {
  id: string;
  employee_id: string;
  date: string;
  check_in_time: string;
  check_out_time: string;
  hours_worked: number;
  source: 'FACE_RECOGNITION' | 'CSV' | 'MANUAL';
}

export interface PayrollRecord {
  id: string;
  employee_id: string;
  month: string;
  year: number;
  total_hours: number;
  total_days: number;
  gross_salary: number;
  generated_at: string;
  status: 'generated' | 'paid';
}

interface AppState {
  user: { role: 'admin' | 'employee'; id: string } | null;
  employees: Employee[];
  attendance: AttendanceRecord[];
  payroll: PayrollRecord[];
  outlets: { id: string, name: string, location: string }[];
  departments: { id: string, name: string }[];
  positions: { id: string, title: string, department_id: string }[];
  
  login: (role: 'admin' | 'employee', code: string) => boolean;
  logout: () => void;
  addEmployee: (emp: Omit<Employee, 'id'>) => void;
  generatePayroll: (month: string, year: number) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  user: null,
  outlets: [
    { id: 'O1', name: 'Main Factory', location: 'Industrial Area A' },
    { id: 'O2', name: 'West Outlet', location: 'District B' }
  ],
  departments: [
    { id: 'D1', name: 'Production' },
    { id: 'D2', name: 'Maintenance' },
    { id: 'D3', name: 'Logistics' }
  ],
  positions: [
    { id: 'P1', title: 'Line Operator', department_id: 'D1' },
    { id: 'P2', title: 'Technician', department_id: 'D2' },
    { id: 'P3', title: 'Supervisor', department_id: 'D1' }
  ],
  employees: [
    { id: 'E1', employee_code: 'EMP001', name: 'Rajesh Kumar', email: 'rajesh@factory.com', department: 'Production', position: 'Line Operator', location: 'Main Factory', salary_type: 'MONTHLY', monthly_salary: 25000, joiningDate: '2023-01-15' },
    { id: 'E2', employee_code: 'EMP002', name: 'Amit Singh', email: 'amit@factory.com', department: 'Maintenance', position: 'Technician', location: 'West Outlet', salary_type: 'DAILY', daily_rate: 800, joiningDate: '2023-05-20' },
    { id: 'E3', employee_code: 'EMP003', name: 'Sunita Devi', email: 'sunita@factory.com', department: 'Production', position: 'Supervisor', location: 'Main Factory', salary_type: 'HOURLY', hourly_rate: 150, joiningDate: '2023-03-10' }
  ],
  attendance: [],
  payroll: [
    { id: 'PAY1', employee_id: 'E1', month: 'December', year: 2025, total_hours: 176, total_days: 22, gross_salary: 25000, generated_at: '2025-12-31', status: 'paid' }
  ],

  login: (role, code) => {
    if (role === 'admin' && code === 'admin') {
      set({ user: { role: 'admin', id: 'admin' } });
      return true;
    }
    const emp = get().employees.find(e => e.employee_code === code);
    if (emp && role === 'employee') {
      set({ user: { role: 'employee', id: emp.id } });
      return true;
    }
    return false;
  },
  logout: () => set({ user: null }),
  addEmployee: (emp) => set(state => ({
    employees: [...state.employees, { ...emp, id: `E${state.employees.length + 1}` }]
  })),
  generatePayroll: (month, year) => {
    // Mock generation logic
    const newRecords = get().employees.map(emp => {
      let salary = 0;
      if (emp.salary_type === 'MONTHLY') salary = emp.monthly_salary || 0;
      else if (emp.salary_type === 'DAILY') salary = (emp.daily_rate || 0) * 22;
      else salary = (emp.hourly_rate || 0) * 176;

      return {
        id: `PAY-${Date.now()}-${emp.id}`,
        employee_id: emp.id,
        month,
        year,
        total_hours: 176,
        total_days: 22,
        gross_salary: salary,
        generated_at: new Date().toISOString(),
        status: 'generated' as const
      };
    });
    set(state => ({ payroll: [...state.payroll, ...newRecords] }));
  }
}));
