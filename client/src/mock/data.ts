export const outlets = [
  { id: 'O1', name: 'Factory Unit A', location: 'Mumbai Industrial Zone' },
  { id: 'O2', name: 'Factory Unit B', location: 'Pune Tech Park' }
];

export const departments = [
  { id: 'D1', name: 'Production' },
  { id: 'D2', name: 'Maintenance' },
  { id: 'D3', name: 'Logistics' }
];

export const positions = [
  { id: 'P1', title: 'Line Operator', department_id: 'D1' },
  { id: 'P2', title: 'Technician', department_id: 'D2' },
  { id: 'P3', title: 'Supervisor', department_id: 'D1' },
  { id: 'P4', title: 'Quality Inspector', department_id: 'D1' },
  { id: 'P5', title: 'Warehouse Clerk', department_id: 'D3' }
];

export const employees = [
  { 
    id: 'E1', 
    employee_code: 'EMP001', 
    name: 'Rajesh Kumar', 
    email: 'rajesh@factory.com', 
    department_id: 'D1', 
    position_id: 'P3', 
    outlet_id: 'O1', 
    salary_type: 'MONTHLY', 
    monthly_salary: 35000, 
    joining_date: '2023-01-15',
    password: 'password123'
  },
  { 
    id: 'E2', 
    employee_code: 'EMP002', 
    name: 'Amit Singh', 
    email: 'amit@factory.com', 
    department_id: 'D2', 
    position_id: 'P2', 
    outlet_id: 'O2', 
    salary_type: 'DAILY', 
    daily_rate: 1200, 
    joining_date: '2023-05-20',
    password: 'password123'
  },
  { 
    id: 'E3', 
    employee_code: 'EMP003', 
    name: 'Sunita Devi', 
    email: 'sunita@factory.com', 
    department_id: 'D1', 
    position_id: 'P1', 
    outlet_id: 'O1', 
    salary_type: 'HOURLY', 
    hourly_rate: 180, 
    joining_date: '2023-03-10',
    password: 'password123'
  },
  { id: 'E4', employee_code: 'EMP004', name: 'Vijay Varma', email: 'vijay@factory.com', department_id: 'D1', position_id: 'P1', outlet_id: 'O1', salary_type: 'MONTHLY', monthly_salary: 28000, joining_date: '2023-06-12', password: 'password123' },
  { id: 'E5', employee_code: 'EMP005', name: 'Sanjay Dutt', email: 'sanjay@factory.com', department_id: 'D3', position_id: 'P5', outlet_id: 'O2', salary_type: 'DAILY', daily_rate: 900, joining_date: '2023-08-01', password: 'password123' },
  { id: 'E6', employee_code: 'EMP006', name: 'Priya Sharma', email: 'priya@factory.com', department_id: 'D1', position_id: 'P4', outlet_id: 'O1', salary_type: 'MONTHLY', monthly_salary: 32000, joining_date: '2023-02-15', password: 'password123' },
  { id: 'E7', employee_code: 'EMP007', name: 'Karan Johar', email: 'karan@factory.com', department_id: 'D2', position_id: 'P2', outlet_id: 'O2', salary_type: 'HOURLY', hourly_rate: 200, joining_date: '2023-09-10', password: 'password123' },
  { id: 'E8', employee_code: 'EMP008', name: 'Deepika P', email: 'deepika@factory.com', department_id: 'D1', position_id: 'P1', outlet_id: 'O1', salary_type: 'DAILY', daily_rate: 1100, joining_date: '2023-04-20', password: 'password123' },
  { id: 'E9', employee_code: 'EMP009', name: 'Ranbir K', email: 'ranbir@factory.com', department_id: 'D3', position_id: 'P5', outlet_id: 'O1', salary_type: 'MONTHLY', monthly_salary: 30000, joining_date: '2023-11-05', password: 'password123' },
  { id: 'E10', employee_code: 'EMP010', name: 'Alia Bhatt', email: 'alia@factory.com', department_id: 'D1', position_id: 'P4', outlet_id: 'O2', salary_type: 'DAILY', daily_rate: 1300, joining_date: '2023-12-12', password: 'password123' }
];

export const attendance = [
  // Sample for E1 (Monthly) - 22 days present
  ...Array.from({ length: 22 }, (_, i) => ({
    id: `A1-${i}`,
    employee_id: 'E1',
    date: `2025-12-${String(i + 1).padStart(2, '0')}`,
    check_in_time: '09:00:00',
    check_out_time: '18:00:00',
    hours_worked: 9,
    source: 'FACE_RECOGNITION'
  })),
  // Sample for E3 (Hourly) - 176 hours
  ...Array.from({ length: 22 }, (_, i) => ({
    id: `A3-${i}`,
    employee_id: 'E3',
    date: `2025-12-${String(i + 1).padStart(2, '0')}`,
    check_in_time: '09:00:00',
    check_out_time: '17:00:00',
    hours_worked: 8,
    source: 'FACE_RECOGNITION'
  }))
];

export const payroll = [
  { id: 'PAY1', employee_id: 'E1', month: 'December', year: 2025, total_hours: 180, total_days: 22, gross_salary: 35000, generated_at: '2025-12-31T10:00:00Z', status: 'paid' },
  { id: 'PAY2', employee_id: 'E1', month: 'November', year: 2025, total_hours: 180, total_days: 20, gross_salary: 35000, generated_at: '2025-11-30T10:00:00Z', status: 'paid' },
  { id: 'PAY3', employee_id: 'E1', month: 'October', year: 2025, total_hours: 180, total_days: 21, gross_salary: 35000, generated_at: '2025-10-31T10:00:00Z', status: 'paid' },
  { id: 'PAY4', employee_id: 'E2', month: 'December', year: 2025, total_hours: 160, total_days: 20, gross_salary: 24000, generated_at: '2025-12-31T10:05:00Z', status: 'paid' },
  { id: 'PAY5', employee_id: 'E3', month: 'December', year: 2025, total_hours: 176, total_days: 22, gross_salary: 31680, generated_at: '2025-12-31T10:10:00Z', status: 'paid' }
];
