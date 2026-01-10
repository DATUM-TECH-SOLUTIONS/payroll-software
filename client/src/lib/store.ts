import { create } from 'zustand';

export interface Employee {
  id: string;
  name: string;
  email: string;
  department: string;
  position: string;
  joiningDate: string;
  salary: number;
  password: string;
}

export interface AttendanceRecord {
  employeeId: string;
  month: string;
  year: number;
  daysPresent: number;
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
  basicSalary: number;
  daysPresent: number;
  daysAbsent: number;
  totalWorkingDays: number;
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
    id: 'EMP001',
    name: 'John Smith',
    email: 'john.smith@company.com',
    department: 'Engineering',
    position: 'Senior Developer',
    joiningDate: '2022-03-15',
    salary: 85000,
    password: 'john123',
  },
  {
    id: 'EMP002',
    name: 'Sarah Johnson',
    email: 'sarah.j@company.com',
    department: 'Marketing',
    position: 'Marketing Manager',
    joiningDate: '2021-08-20',
    salary: 75000,
    password: 'sarah123',
  },
  {
    id: 'EMP003',
    name: 'Michael Chen',
    email: 'm.chen@company.com',
    department: 'Engineering',
    position: 'Full Stack Developer',
    joiningDate: '2023-01-10',
    salary: 70000,
    password: 'michael123',
  },
  {
    id: 'EMP004',
    name: 'Emily Davis',
    email: 'emily.d@company.com',
    department: 'Human Resources',
    position: 'HR Specialist',
    joiningDate: '2022-06-01',
    salary: 55000,
    password: 'emily123',
  },
  {
    id: 'EMP005',
    name: 'Robert Wilson',
    email: 'r.wilson@company.com',
    department: 'Finance',
    position: 'Financial Analyst',
    joiningDate: '2021-11-15',
    salary: 65000,
    password: 'robert123',
  },
];

const sampleAttendance: AttendanceRecord[] = [
  { employeeId: 'EMP001', month: 'December', year: 2025, daysPresent: 20, daysAbsent: 2, daysLeave: 0, totalWorkingDays: 22 },
  { employeeId: 'EMP002', month: 'December', year: 2025, daysPresent: 21, daysAbsent: 0, daysLeave: 1, totalWorkingDays: 22 },
  { employeeId: 'EMP003', month: 'December', year: 2025, daysPresent: 18, daysAbsent: 3, daysLeave: 1, totalWorkingDays: 22 },
  { employeeId: 'EMP004', month: 'December', year: 2025, daysPresent: 22, daysAbsent: 0, daysLeave: 0, totalWorkingDays: 22 },
  { employeeId: 'EMP005', month: 'December', year: 2025, daysPresent: 19, daysAbsent: 1, daysLeave: 2, totalWorkingDays: 22 },
];

const samplePayslips: Payslip[] = [
  {
    id: 'PS001',
    employeeId: 'EMP001',
    month: 'November',
    year: 2025,
    generatedDate: '2025-12-01',
    basicSalary: 85000,
    daysPresent: 21,
    daysAbsent: 1,
    totalWorkingDays: 22,
    grossSalary: 7083.33,
    deductions: 354.17,
    netSalary: 6729.16,
    status: 'downloaded',
  },
  {
    id: 'PS002',
    employeeId: 'EMP002',
    month: 'November',
    year: 2025,
    generatedDate: '2025-12-01',
    basicSalary: 75000,
    daysPresent: 20,
    daysAbsent: 2,
    totalWorkingDays: 22,
    grossSalary: 6250,
    deductions: 568.18,
    netSalary: 5681.82,
    status: 'generated',
  },
];

export const useAppStore = create<AppState>((set, get) => ({
  auth: {
    isAuthenticated: false,
    role: null,
    userId: null,
  },
  employees: sampleEmployees,
  attendance: sampleAttendance,
  payslips: samplePayslips,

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

  logout: () => {
    set({ auth: { isAuthenticated: false, role: null, userId: null } });
  },

  addEmployee: (employeeData) => {
    const newId = `EMP${String(get().employees.length + 1).padStart(3, '0')}`;
    const newEmployee: Employee = {
      ...employeeData,
      id: newId,
      password: employeeData.name.split(' ')[0].toLowerCase() + '123',
    };
    set({ employees: [...get().employees, newEmployee] });
  },

  uploadAttendance: (records) => {
    const existing = get().attendance;
    const newRecords = records.filter(r => 
      !existing.some(e => e.employeeId === r.employeeId && e.month === r.month && e.year === r.year)
    );
    const updatedRecords = existing.map(e => {
      const update = records.find(r => r.employeeId === e.employeeId && r.month === e.month && r.year === e.year);
      return update || e;
    });
    set({ attendance: [...updatedRecords, ...newRecords] });
  },

  generatePayslips: (month, year) => {
    const employees = get().employees;
    const attendance = get().attendance.filter(a => a.month === month && a.year === year);
    const existingPayslips = get().payslips;
    
    let generated = 0;
    const newPayslips: Payslip[] = [];

    attendance.forEach(att => {
      const employee = employees.find(e => e.id === att.employeeId);
      if (!employee) return;

      const exists = existingPayslips.some(p => 
        p.employeeId === att.employeeId && p.month === month && p.year === year
      );
      if (exists) return;

      const monthlySalary = employee.salary / 12;
      const dailyRate = monthlySalary / att.totalWorkingDays;
      const deductions = att.daysAbsent * dailyRate;
      const grossSalary = monthlySalary;
      const netSalary = grossSalary - deductions;

      const payslip: Payslip = {
        id: `PS${String(existingPayslips.length + newPayslips.length + 1).padStart(3, '0')}`,
        employeeId: att.employeeId,
        month,
        year,
        generatedDate: new Date().toISOString().split('T')[0],
        basicSalary: employee.salary,
        daysPresent: att.daysPresent,
        daysAbsent: att.daysAbsent,
        totalWorkingDays: att.totalWorkingDays,
        grossSalary: Math.round(grossSalary * 100) / 100,
        deductions: Math.round(deductions * 100) / 100,
        netSalary: Math.round(netSalary * 100) / 100,
        status: 'generated',
      };

      newPayslips.push(payslip);
      generated++;
    });

    set({ payslips: [...existingPayslips, ...newPayslips] });
    return generated;
  },

  getEmployeePayslips: (employeeId) => {
    return get().payslips.filter(p => p.employeeId === employeeId);
  },

  getEmployeeById: (id) => {
    return get().employees.find(e => e.id === id);
  },

  markPayslipDownloaded: (payslipId) => {
    set({
      payslips: get().payslips.map(p =>
        p.id === payslipId ? { ...p, status: 'downloaded' } : p
      ),
    });
  },
}));

export const sampleCSV = `Employee ID,Days Present,Days Absent,Days Leave,Total Working Days
EMP001,20,2,0,22
EMP002,21,0,1,22
EMP003,18,3,1,22
EMP004,22,0,0,22
EMP005,19,1,2,22`;
