import { create } from 'zustand';

export type SalaryBasis = 'Hourly' | 'Daily' | 'Monthly';

export interface Employee {
  id: string;
  name: string;
  email: string;
  department: string;
  position: string;
  joiningDate: string;
  salaryBasis: SalaryBasis;
  rate: number; // Rate based on salaryBasis (hourly rate, daily rate, or monthly basic)
  location: string;
  password: string;
}

export interface AttendanceRecord {
  employeeId: string;
  month: string;
  year: number;
  daysPresent: number;
  hoursWorked?: number; // For hourly employees
  daysAbsent: number;
  daysLeave: number;
  totalWorkingDays: number;
}

export interface Payslip {
  id: string;
  employeeId: string;
  month: string;
  year: number;
  generatedDate: string;
  basis: SalaryBasis;
  rate: number;
  daysPresent: number;
  hoursWorked?: number;
  grossSalary: number;
  deductions: number;
  netSalary: number;
  status: 'generated' | 'downloaded';
}

export interface AuthState {
  isAuthenticated: boolean;
  role: 'admin' | 'employee' | null;
  userId: string | null;
}

interface AppState {
  auth: AuthState;
  employees: Employee[];
  attendance: AttendanceRecord[];
  payslips: Payslip[];
  
  login: (role: 'admin' | 'employee', userId: string, password: string) => boolean;
  logout: () => void;
  addEmployee: (employee: Omit<Employee, 'id' | 'password'>) => void;
  uploadAttendance: (records: AttendanceRecord[]) => void;
  generatePayslips: (month: string, year: number) => number;
  getEmployeePayslips: (employeeId: string) => Payslip[];
  getEmployeeById: (id: string) => Employee | undefined;
  markPayslipDownloaded: (payslipId: string) => void;
}

const sampleEmployees: Employee[] = [
  {
    id: 'EMP101',
    name: 'Rajesh Kumar',
    email: 'rajesh.k@factory.com',
    department: 'Production',
    position: 'Floor Supervisor',
    joiningDate: '2022-03-15',
    salaryBasis: 'Monthly',
    rate: 25000,
    location: 'Unit A - Mumbai',
    password: 'rajesh123',
  },
  {
    id: 'EMP102',
    name: 'Suresh Patil',
    email: 'suresh.p@factory.com',
    department: 'Maintenance',
    position: 'Lead Technician',
    joiningDate: '2021-08-20',
    salaryBasis: 'Daily',
    rate: 800,
    location: 'Unit B - Pune',
    password: 'suresh123',
  },
  {
    id: 'EMP103',
    name: 'Amit Sharma',
    email: 'amit.s@factory.com',
    department: 'Logistics',
    position: 'Forklift Operator',
    joiningDate: '2023-01-10',
    salaryBasis: 'Hourly',
    rate: 150,
    location: 'Unit A - Mumbai',
    password: 'amit123',
  },
];

export const useAppStore = create<AppState>((set, get) => ({
  auth: { isAuthenticated: false, role: null, userId: null },
  employees: sampleEmployees,
  attendance: [],
  payslips: [],

  login: (role, userId, password) => {
    if (role === 'admin') {
      if (userId === 'admin' && password === 'admin123') {
        set({ auth: { isAuthenticated: true, role: 'admin', userId: 'admin' } });
        return true;
      }
      return false;
    } else {
      const employee = get().employees.find(e => e.id === userId && e.password === password);
      if (employee) {
        set({ auth: { isAuthenticated: true, role: 'employee', userId: employee.id } });
        return true;
      }
      return false;
    }
  },

  logout: () => set({ auth: { isAuthenticated: false, role: null, userId: null } }),

  addEmployee: (data) => {
    const newId = `EMP${100 + get().employees.length + 1}`;
    set({ employees: [...get().employees, { ...data, id: newId, password: 'pass' + newId }] });
  },

  uploadAttendance: (records) => {
    set({ attendance: [...get().attendance, ...records] });
  },

  generatePayslips: (month, year) => {
    const employees = get().employees;
    const atts = get().attendance.filter(a => a.month === month && a.year === year);
    let generated = 0;
    const newSlips: Payslip[] = [];

    atts.forEach(att => {
      const emp = employees.find(e => e.id === att.employeeId);
      if (!emp) return;

      let gross = 0;
      if (emp.salaryBasis === 'Monthly') {
        gross = emp.rate;
      } else if (emp.salaryBasis === 'Daily') {
        gross = emp.rate * att.daysPresent;
      } else if (emp.salaryBasis === 'Hourly') {
        gross = emp.rate * (att.hoursWorked || 0);
      }

      const slip: Payslip = {
        id: `PS${Date.now()}${att.employeeId}`,
        employeeId: att.employeeId,
        month, year,
        generatedDate: new Date().toISOString().split('T')[0],
        basis: emp.salaryBasis,
        rate: emp.rate,
        daysPresent: att.daysPresent,
        hoursWorked: att.hoursWorked,
        grossSalary: gross,
        deductions: emp.salaryBasis === 'Monthly' ? (att.daysAbsent * (emp.rate / 22)) : 0,
        netSalary: gross - (emp.salaryBasis === 'Monthly' ? (att.daysAbsent * (emp.rate / 22)) : 0),
        status: 'generated',
      };
      newSlips.push(slip);
      generated++;
    });

    set({ payslips: [...get().payslips, ...newSlips] });
    return generated;
  },

  getEmployeePayslips: (id) => get().payslips.filter(p => p.employeeId === id),
  getEmployeeById: (id) => get().employees.find(e => e.id === id),
  markPayslipDownloaded: (id) => set({
    payslips: get().payslips.map(p => p.id === id ? { ...p, status: 'downloaded' } : p)
  }),
}));
